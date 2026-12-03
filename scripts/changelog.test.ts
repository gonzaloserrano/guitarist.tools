import { describe, expect, it } from 'vitest';
// @ts-expect-error -- plain ESM Node script without type declarations
import {
  CHANGELOG_HEADER,
  extractEntry,
  isReleaseCommit,
  parseCommit,
  parseGitHubRepo,
  prependEntry,
  releaseCommitSubject,
  renderEntry,
} from './changelog.mjs';

describe('parseCommit', () => {
  it('groups conventional commits by type and keeps the scope', () => {
    expect(parseCommit('feat(exercises): add rhythm trainer')).toEqual({
      section: 'feat',
      scope: 'exercises',
      description: 'add rhythm trainer',
    });
    expect(parseCommit('fix: guard empty env').section).toBe('fix');
    expect(parseCommit('perf(web): static landing').section).toBe('perf');
    expect(parseCommit('style(exercises): shorten label').section).toBe('other');
  });

  it('puts non-conventional subjects under other changes', () => {
    expect(parseCommit('Advanced tab editing')).toEqual({
      section: 'other',
      scope: null,
      description: 'Advanced tab editing',
    });
  });

  it('detects breaking changes from "!" or a BREAKING CHANGE footer', () => {
    expect(parseCommit('feat(api)!: drop v1 routes').section).toBe('breaking');
    expect(parseCommit('refactor: rework storage', 'BREAKING CHANGE: old saves are ignored').section).toBe('breaking');
  });
});

describe('isReleaseCommit', () => {
  it('matches only version bump commits', () => {
    expect(isReleaseCommit('chore(release): v2.7.0')).toBe(true);
    expect(isReleaseCommit(releaseCommitSubject('v2.8.0'))).toBe(true);
    expect(isReleaseCommit('chore(release): clean distribution sidecars')).toBe(false);
  });
});

describe('renderEntry', () => {
  const commits = [
    { hash: 'aaaaaaa1111', subject: 'feat(tabs): add click-to-seek' },
    { hash: 'bbbbbbb2222', subject: 'fix: hammer-on pitch' },
    { hash: 'ccccccc3333', subject: 'Improve layout' },
    { hash: 'ddddddd4444', subject: 'chore(release): v2.6.0' },
  ];

  it('renders grouped sections with commit links and skips release commits', () => {
    const entry = renderEntry({ version: 'v2.7.0', date: '2026-12-02', commits, repoUrl: 'https://github.com/o/r' });
    expect(entry).toBe(
      [
        '## [2.7.0] - 2026-12-02',
        '',
        '### Features',
        '',
        '- **tabs:** Add click-to-seek ([aaaaaaa](https://github.com/o/r/commit/aaaaaaa1111))',
        '',
        '### Bug Fixes',
        '',
        '- Hammer-on pitch ([bbbbbbb](https://github.com/o/r/commit/bbbbbbb2222))',
        '',
        '### Other Changes',
        '',
        '- Improve layout ([ccccccc](https://github.com/o/r/commit/ccccccc3333))',
        '',
      ].join('\n'),
    );
  });

  it('notes when there is nothing to report', () => {
    const entry = renderEntry({ version: '1.0.1', date: '2026-01-01', commits: [] });
    expect(extractEntry(entry, '1.0.1')).toBe('_No notable changes._');
  });
});

describe('parseGitHubRepo', () => {
  it('parses HTTPS and SSH remotes, including dotted repo names', () => {
    const expected = { owner: 'Guitarist-Tools', repo: 'guitarist.tools', url: 'https://github.com/Guitarist-Tools/guitarist.tools' };
    expect(parseGitHubRepo('https://github.com/Guitarist-Tools/guitarist.tools')).toEqual(expected);
    expect(parseGitHubRepo('git@github.com:Guitarist-Tools/guitarist.tools.git\n')).toEqual(expected);
    expect(parseGitHubRepo('https://gitlab.com/o/r')).toBeNull();
  });
});

describe('prependEntry / extractEntry', () => {
  it('creates the file, keeps newest first, and extracts a single section', () => {
    const first = prependEntry('', renderEntry({ version: '1.0.0', date: '2026-01-01', commits: [{ hash: 'a'.repeat(40), subject: 'feat: one' }] }));
    const both = prependEntry(first, renderEntry({ version: '1.1.0', date: '2026-02-01', commits: [{ hash: 'b'.repeat(40), subject: 'fix: two' }] }));

    expect(both.startsWith(CHANGELOG_HEADER)).toBe(true);
    expect(both.indexOf('## [1.1.0]')).toBeLessThan(both.indexOf('## [1.0.0]'));
    expect(extractEntry(both, 'v1.1.0')).toBe('### Bug Fixes\n\n- Two (bbbbbbb)');
    expect(extractEntry(both, '1.0.0')).toBe('### Features\n\n- One (aaaaaaa)');
    expect(extractEntry(both, '1.0')).toBeNull();
    expect(extractEntry(both, '9.9.9')).toBeNull();
  });
});
