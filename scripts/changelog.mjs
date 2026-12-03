#!/usr/bin/env node
/**
 * Changelog generator for guitarist.tools
 *
 * Builds release notes from git history. A release is delimited by its
 * `chore(release): vX.Y.Z` commit (created by scripts/release.mjs), so this works
 * without git tags. Commits are grouped by Conventional Commit type
 * (feat → Features, fix → Bug Fixes, perf → Performance, anything else → Other Changes).
 *
 * Usage:
 *   node scripts/changelog.mjs preview            Print notes for commits not yet released
 *   node scripts/changelog.mjs notes <vX.Y.Z>     Print the notes for one release (CHANGELOG.md, else git history)
 *   node scripts/changelog.mjs rebuild            Regenerate CHANGELOG.md from every release in git history
 *                                                 (overwrites manual edits)
 */

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CHANGELOG_PATH = resolve(ROOT_DIR, 'CHANGELOG.md');

export const CHANGELOG_HEADER = `# Changelog

All notable changes to Guitarist Tools are documented here. Entries are generated from
commit messages by \`scripts/changelog.mjs\` when a release is cut with \`npm run release\`.
`;

// RELEASE_SUBJECT_RE must match what releaseCommitSubject() produces.
const RELEASE_SUBJECT_RE = /^chore\(release\): v(\d+\.\d+\.\d+)$/;
const CONVENTIONAL_RE = /^(\w+)(?:\(([^)]*)\))?(!)?:\s*(.+)$/;
const BREAKING_BODY_RE = /^BREAKING[ -]CHANGE:/m;
const TYPED_SECTIONS = ['feat', 'fix', 'perf'];

const SECTIONS = [
  { key: 'breaking', title: '⚠ Breaking Changes' },
  { key: 'feat', title: 'Features' },
  { key: 'fix', title: 'Bug Fixes' },
  { key: 'perf', title: 'Performance' },
  { key: 'other', title: 'Other Changes' },
];

const FIELD = '\x1f';
const RECORD = '\x1e';

function git(args) {
  return execFileSync('git', args, { cwd: ROOT_DIR, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
}

/** Normalizes "v2.7.0" / "2.7.0" to "2.7.0". */
function normalizeVersion(input) {
  return input.trim().replace(/^v/, '');
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

/** The subject of the commit release.mjs creates for a version; it also marks release boundaries. */
export function releaseCommitSubject(version) {
  return `chore(release): v${normalizeVersion(version)}`;
}

export function isReleaseCommit(subject) {
  return RELEASE_SUBJECT_RE.test(subject.trim());
}

/** Parses a GitHub remote (HTTPS or SSH) into { owner, repo, url }, or null for non-GitHub remotes. */
export function parseGitHubRepo(remoteUrl) {
  const match = /github\.com[:/]([^/]+)\/(.+?)(?:\.git)?\/?$/i.exec(remoteUrl.trim());
  if (!match) return null;
  const [, owner, repo] = match;
  return { owner, repo, url: `https://github.com/${owner}/${repo}` };
}

/** Parses a commit subject/body into { section, scope, description }. */
export function parseCommit(subject, body = '') {
  const match = CONVENTIONAL_RE.exec(subject.trim());
  const type = match?.[1].toLowerCase();
  const breaking = Boolean(match?.[3]) || BREAKING_BODY_RE.test(body);
  return {
    section: breaking ? 'breaking' : TYPED_SECTIONS.includes(type) ? type : 'other',
    scope: match?.[2]?.trim() || null,
    description: match ? match[4].trim() : subject.trim(),
  };
}

function capitalize(text) {
  return text ? text[0].toUpperCase() + text.slice(1) : text;
}

/**
 * Renders a changelog entry in Markdown.
 * @param {{ version: string, date: string, commits: { hash: string, subject: string, body?: string }[], repoUrl?: string | null }} opts
 */
export function renderEntry({ version, date, commits, repoUrl = null }) {
  const grouped = new Map(SECTIONS.map((s) => [s.key, []]));
  for (const commit of commits) {
    if (isReleaseCommit(commit.subject)) continue;
    const parsed = parseCommit(commit.subject, commit.body);
    const short = commit.hash.slice(0, 7);
    const ref = repoUrl ? `[${short}](${repoUrl}/commit/${commit.hash})` : short;
    const scope = parsed.scope ? `**${parsed.scope}:** ` : '';
    grouped.get(parsed.section).push(`- ${scope}${capitalize(parsed.description)} (${ref})`);
  }

  const lines = [`## [${normalizeVersion(version)}] - ${date}`, ''];
  const nonEmpty = SECTIONS.filter((s) => grouped.get(s.key).length > 0);
  if (nonEmpty.length === 0) {
    lines.push('_No notable changes._', '');
  }
  for (const section of nonEmpty) {
    lines.push(`### ${section.title}`, '', ...grouped.get(section.key), '');
  }
  return lines.join('\n');
}

/** Returns the body of the "## [x.y.z]" section in a changelog, or null when absent. */
export function extractEntry(changelog, version) {
  const v = normalizeVersion(version).replace(/\./g, '\\.');
  const headingRe = new RegExp(`^## \\[?v?${v}\\]?(?:\\s.*)?$`, 'm');
  const start = headingRe.exec(changelog);
  if (!start) return null;
  const afterHeading = changelog.slice(start.index + start[0].length);
  const next = /^## /m.exec(afterHeading);
  return (next ? afterHeading.slice(0, next.index) : afterHeading).trim();
}

/** Inserts an entry above the newest existing release (or creates the file content). */
export function prependEntry(changelog, entry) {
  const existing = changelog.trim() ? changelog : CHANGELOG_HEADER;
  const firstRelease = /^## /m.exec(existing);
  if (!firstRelease) return `${existing.trimEnd()}\n\n${entry.trimEnd()}\n`;
  return `${existing.slice(0, firstRelease.index)}${entry.trimEnd()}\n\n${existing.slice(firstRelease.index)}`;
}

function resolveRepoUrl() {
  if (process.env.GITHUB_REPOSITORY) {
    return `${process.env.GITHUB_SERVER_URL || 'https://github.com'}/${process.env.GITHUB_REPOSITORY}`;
  }
  try {
    return parseGitHubRepo(git(['remote', 'get-url', 'origin']))?.url ?? null;
  } catch {
    return null;
  }
}

function readCommits(range) {
  const raw = git(['log', '--no-merges', `--format=%H${FIELD}%s${FIELD}%b${RECORD}`, range]);
  return raw
    .split(RECORD)
    .map((rec) => rec.trim())
    .filter(Boolean)
    .map((rec) => {
      const [hash, subject, body = ''] = rec.split(FIELD);
      return { hash, subject, body };
    });
}

/** Release commits on the first-parent line of HEAD, newest first. */
function listReleases() {
  const raw = git(['log', '--first-parent', `--format=%H${FIELD}%s${FIELD}%cs`, 'HEAD']);
  return raw
    .split('\n')
    .filter(Boolean)
    .map((line) => {
      const [hash, subject, date] = line.split(FIELD);
      const match = RELEASE_SUBJECT_RE.exec(subject.trim());
      return match ? { hash, version: match[1], date } : null;
    })
    .filter(Boolean);
}

/** Renders releases[i] from the commits between it and the previous (older) release. */
function renderRelease(releases, i, repoUrl) {
  const { hash, version, date } = releases[i];
  const previous = releases[i + 1];
  const commits = readCommits(previous ? `${previous.hash}..${hash}` : hash);
  return renderEntry({ version, date, commits, repoUrl });
}

function readChangelog() {
  return existsSync(CHANGELOG_PATH) ? readFileSync(CHANGELOG_PATH, 'utf8') : '';
}

/** Notes for one release body: CHANGELOG.md section first, git history as a fallback. */
function releaseNotes(version) {
  const fromFile = extractEntry(readChangelog(), version);
  if (fromFile !== null) return fromFile;
  const releases = listReleases();
  const index = releases.findIndex((r) => r.version === normalizeVersion(version));
  return index === -1 ? '' : extractEntry(renderRelease(releases, index, resolveRepoUrl()), version);
}

/** Renders the entry for `version` from the commits made since the latest release commit. */
export function buildReleaseEntry(version, repoUrl = resolveRepoUrl()) {
  const [latest] = listReleases();
  const commits = readCommits(latest ? `${latest.hash}..HEAD` : 'HEAD');
  return renderEntry({ version, date: today(), commits, repoUrl });
}

export function changelogHasEntry(version) {
  return extractEntry(readChangelog(), version) !== null;
}

export function writeChangelogEntry(entry) {
  writeFileSync(CHANGELOG_PATH, prependEntry(readChangelog(), entry), 'utf8');
}

function rebuild() {
  const releases = listReleases();
  const repoUrl = resolveRepoUrl();
  const content = releases
    .map((_, i) => renderRelease(releases, i, repoUrl))
    .reduceRight((file, entry) => prependEntry(file, entry), '');
  writeFileSync(CHANGELOG_PATH, content, 'utf8');
  console.log(`Wrote ${releases.length} releases to CHANGELOG.md`);
}

function main(argv) {
  const [command, arg] = argv;
  if (command === 'preview') {
    process.stdout.write(buildReleaseEntry('Unreleased'));
  } else if (command === 'notes') {
    if (!arg) throw new Error('Usage: node scripts/changelog.mjs notes <vX.Y.Z>');
    process.stdout.write(`${releaseNotes(arg)}\n`);
  } else if (command === 'rebuild') {
    rebuild();
  } else {
    console.log('Usage: node scripts/changelog.mjs <preview | notes <vX.Y.Z> | rebuild>');
    process.exit(command ? 1 : 0);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    main(process.argv.slice(2));
  } catch (err) {
    console.error(`changelog: ${err instanceof Error ? err.message : String(err)}`);
    process.exit(1);
  }
}
