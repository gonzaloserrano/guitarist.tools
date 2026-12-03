# Changelog

All notable changes to Guitarist Tools are documented here. Entries are generated from
commit messages by `scripts/changelog.mjs` when a release is cut with `npm run release`.

## [2.7.0] - 2026-12-02

### Features

- **exercises:** Add Call-and-Response Rhythm Trainer exercise ([3db2905](https://github.com/Guitarist-Tools/guitarist.tools/commit/3db290506532c5c1a424a516ca2d1cf7c9123572))
- **practice:** Add configurable Auto-Speed Ramp skill ladder to Tab Editor, Songs Studio, and Galloping ([b1e4a9d](https://github.com/Guitarist-Tools/guitarist.tools/commit/b1e4a9d18ec8547e0b34f904a083cc80f7bc1c84))
- **exercises:** Add continuous bend-curve tracking to Bend Intonation drill ([6882920](https://github.com/Guitarist-Tools/guitarist.tools/commit/6882920d35b69a27487404f5c4451be39130f295))
- **audio:** Upgrade note detection with decimated YIN, harmonic-comb chord scoring, and spectral-flux onsets ([ca2b9da](https://github.com/Guitarist-Tools/guitarist.tools/commit/ca2b9da6bbad7dcb8bd5bc3ea63f31aa5e4f5637))

### Bug Fixes

- **tracks:** Update release repo URLs to Guitarist-Tools and guard python-multipart spec ([e96de8c](https://github.com/Guitarist-Tools/guitarist.tools/commit/e96de8cfe6748dd55d0057633d056f5c59e66c56))

### Other Changes

- Advanced tab editing ([1ac736b](https://github.com/Guitarist-Tools/guitarist.tools/commit/1ac736bd83cb822ab13ba1c86881ad99fc51dde4))
- **exercises:** Shorten Bend Curve eyebrow label to avoid truncation ([ed01569](https://github.com/Guitarist-Tools/guitarist.tools/commit/ed015693bef1383a89acabc1276c5758a49d7ef4))

## [2.6.0] - 2026-12-02

### Features

- **tabs,legato:** Add tab click-to-seek, speed slider, hammer-on pitch fix, and note selection contrast ([45be81a](https://github.com/Guitarist-Tools/guitarist.tools/commit/45be81afe935398aeb3ac3cf373f0be914b75273))

### Other Changes

- Improve timeline and alignment ([644098c](https://github.com/Guitarist-Tools/guitarist.tools/commit/644098cba58ced0d906aa527bd7b9dd09d97790e))
- Improve persistence and fix distribution issues ([0cdc1d2](https://github.com/Guitarist-Tools/guitarist.tools/commit/0cdc1d2c70dfbf088d6f5a050c662309ebc15f46))

## [2.5.2] - 2026-12-02

### Bug Fixes

- **tab-editor:** Tighten bar trailing space, remove layout-shifting banners, add movable playhead ([1e408df](https://github.com/Guitarist-Tools/guitarist.tools/commit/1e408dfab31f91ee7ac0df1d912d7d75eb6a8100))
- **release:** Relocatable standalone runtime packs, macOS Intel pack, pure-Rust uv bootstrap, and arch-verified sidecars ([16f2299](https://github.com/Guitarist-Tools/guitarist.tools/commit/16f2299dbfc3e4cfc20158e93062825c4b7881c8))

### Performance

- **web:** Serve landing page as pure static HTML with separate app.html entry ([4b96137](https://github.com/Guitarist-Tools/guitarist.tools/commit/4b961371f1cbe604ad4075845872274aad981749))

### Other Changes

- Improve channel selection and monitoring ([aae9bac](https://github.com/Guitarist-Tools/guitarist.tools/commit/aae9bacb6655929713e5774f694cca893dbd7635))
- Update contribution guidelines ([b252052](https://github.com/Guitarist-Tools/guitarist.tools/commit/b25205233f92f5381aa5bbb8e26763cac51bba22))
- Add MIT license ([f41b01f](https://github.com/Guitarist-Tools/guitarist.tools/commit/f41b01f2c0da6eff0604ff0ce5e07a136ca164be))
- Add missing files ([5e64a4c](https://github.com/Guitarist-Tools/guitarist.tools/commit/5e64a4c54920d2688d301d50075348eef117bfb5))
- Improve tab import ([f2aa012](https://github.com/Guitarist-Tools/guitarist.tools/commit/f2aa012965b3fbce4c16c68e66e14a3f12f85513))
- Update gitignore ([140b9fa](https://github.com/Guitarist-Tools/guitarist.tools/commit/140b9fadb2287c8fd7a06d3ba88e0136f9b0b291))

## [2.5.1] - 2026-12-02

### Features

- **web:** Add light/dark landing page with app screenshots and demo video ([8b08301](https://github.com/Guitarist-Tools/guitarist.tools/commit/8b083015b91f2bb203afa9d10c0d2f30100d2b66))

## [2.5.0] - 2026-12-02

### Features

- **tab-editor:** Organize toolbar into labeled studio bands and eliminate resize frame drops ([99ac35f](https://github.com/Guitarist-Tools/guitarist.tools/commit/99ac35fd0644d182b9086b8d86277967474019da))
- **ux:** Improve WCAG AA contrast, SPA titles, landmarks, headings, tap targets, and Cmd+K palette ([85f3078](https://github.com/Guitarist-Tools/guitarist.tools/commit/85f3078dac4d0ea1e151c52844af8fb3592d45dd))
- **tab-editor:** Upgrade Tab Editor to Guitar Pro feature and UX parity ([6f09e9a](https://github.com/Guitarist-Tools/guitarist.tools/commit/6f09e9a9034630e529c93447648c606a46d1b66a))

### Bug Fixes

- **tracks:** Prevent song audio interruption and UI jank when opening video recorder ([abc5ee3](https://github.com/Guitarist-Tools/guitarist.tools/commit/abc5ee3904253be88da19b29fae21a72befc6625))
- **app:** Resolve 8 functional bugs across Tab Editor, Rig Builder, Routine Builder, Session, Today, and Settings ([d2a579e](https://github.com/Guitarist-Tools/guitarist.tools/commit/d2a579eef43e0776d0839e69eedbc1626fdd4aa4))
- **ui:** Audit and unify design tokens, form controls, heading hierarchy, and layout consistency ([088ac9e](https://github.com/Guitarist-Tools/guitarist.tools/commit/088ac9e22f197ead750febf7b00dfa48ab6412b1))

### Performance

- **app:** Eliminate Tab Editor typing lag, idle RAF loops, and hidden modal DOM bloat ([a40394a](https://github.com/Guitarist-Tools/guitarist.tools/commit/a40394a68a7ad0c9a016e672184d3fd29db5e7c4))
- **tracks:** Eliminate video, recording, tab tracking, and metronome jank ([c3dac95](https://github.com/Guitarist-Tools/guitarist.tools/commit/c3dac95dfe0ab7675c279a42105f28756c7c4632))

### Other Changes

- **shell:** Remove static audio engine badge from sidebar footer ([5a85481](https://github.com/Guitarist-Tools/guitarist.tools/commit/5a854810120169dd4e96f4163482a54ae5c0a6d7))
- **shell:** Simplify sidebar brand header with two-tone guitarist.tools wordmark ([4a45af3](https://github.com/Guitarist-Tools/guitarist.tools/commit/4a45af321c84a1d612217b743b4e7ee6bb6dc16a))
- **tracks:** Deduplicate song extraction progress UI into one place ([e5b7d3f](https://github.com/Guitarist-Tools/guitarist.tools/commit/e5b7d3f376dae585c325dac2338d8dce48d455d6))

## [2.4.1] - 2026-12-01

### Bug Fixes

- **release:** Avoid passing empty APPLE_* env vars to Tauri macOS bundler ([048bbff](https://github.com/Guitarist-Tools/guitarist.tools/commit/048bbff6ddd41a3445968cce2e0d075f3cfcbe46))

## [2.4.0] - 2026-12-01

### Other Changes

- **release:** Clean distribution sidecars, remove whisper/llama packaging, fix lint ([58afe02](https://github.com/Guitarist-Tools/guitarist.tools/commit/58afe0298b32cf8e600d3430363f2e95697c2f64))
- Update the tab recognition ([bb4ba74](https://github.com/Guitarist-Tools/guitarist.tools/commit/bb4ba74da04dd28676596171fb0462f87cda3df9))
- Improve the bpm input ([8149f7f](https://github.com/Guitarist-Tools/guitarist.tools/commit/8149f7f64feff986ba1334b3205d3a993981d760))
- Change architecture ([dab0ec0](https://github.com/Guitarist-Tools/guitarist.tools/commit/dab0ec08a02fb2f2de9ab47b5b515cd5ec909e0c))
- Improve tab authoring ([54d3cf3](https://github.com/Guitarist-Tools/guitarist.tools/commit/54d3cf303da72ca2b235c13defdf507fe63e032d))
- Improve song upload ([47709f0](https://github.com/Guitarist-Tools/guitarist.tools/commit/47709f012127f144a459acdb53cfe530106179ea))
- Improve tab controls ([f54cd65](https://github.com/Guitarist-Tools/guitarist.tools/commit/f54cd657e38a706afd2d066b9522d3e7c2490de9))
- Improve tabs styles ([8336ac8](https://github.com/Guitarist-Tools/guitarist.tools/commit/8336ac87f36ae592ada37882eea6218f925165e9))
- Improve tab importer ([0609d12](https://github.com/Guitarist-Tools/guitarist.tools/commit/0609d1206c06fc5273309988d683836ab4abe5cb))
- Implement local-first importer that is more reliable ([56616a0](https://github.com/Guitarist-Tools/guitarist.tools/commit/56616a05fda8237828bc17506b21bd82a15dcd62))
- Update the installer ([347b510](https://github.com/Guitarist-Tools/guitarist.tools/commit/347b5102b2ff08dd3365a2257dc0d0ed88d5dc72))
- Improve building and quality of life improvements ([802fc80](https://github.com/Guitarist-Tools/guitarist.tools/commit/802fc80a6d9490a92041d6d4e2fe219aff5d32bd))
- Improve rendering ([d9c72a9](https://github.com/Guitarist-Tools/guitarist.tools/commit/d9c72a94f9401064af56cc3329003e087fe20d69))
- Add whisper and qwen for audio exercise builder ([327e3ef](https://github.com/Guitarist-Tools/guitarist.tools/commit/327e3efe8f444ff692e36a2256ee7751536b9b46))

## [2.3.0] - 2026-11-30

### Features

- **builder:** Add live Gemini Talk to Build/Edit widgets, Statistics tab, Settings cleanup, and UI audit fixes ([24a34b7](https://github.com/Guitarist-Tools/guitarist.tools/commit/24a34b7d8825c00888c83dfb717edebbdbca4dd6))

### Other Changes

- Add install script ([91ca62c](https://github.com/Guitarist-Tools/guitarist.tools/commit/91ca62cd1431828d1a09f7ffe56414397bb00dd6))

## [2.2.1] - 2026-11-30

### Bug Fixes

- **songs:** Standardize speed, song, metronome, and track sliders with 1% steps ([92cef45](https://github.com/Guitarist-Tools/guitarist.tools/commit/92cef452e7536b2ced7f099af47db638f9a10f4f))

## [2.2.0] - 2026-11-30

### Features

- **songs:** Add pitch-preserving speed, loudness auto-balance, persisted settings, and split video panel ([379ced9](https://github.com/Guitarist-Tools/guitarist.tools/commit/379ced96a03dfc283b85ef2e69d148d2286ffb05))

## [2.1.0] - 2026-11-30

### Other Changes

- Improve UI ([00b5487](https://github.com/Guitarist-Tools/guitarist.tools/commit/00b548715ac57c1b15665e6d02c818e7e2de3bb3))
- Video recording, tab sync ([fff243a](https://github.com/Guitarist-Tools/guitarist.tools/commit/fff243aad1c3302ea3ab049ca59fb26692eece4a))
- Add YourMT3+ head-to-head benchmark script ([36978ff](https://github.com/Guitarist-Tools/guitarist.tools/commit/36978ff1d07c84d84e00cb9d947547aaf89bc36b))
- Implement and validate audio-to-tab extraction pipeline (H1-H4 + Viterbi DP) ([76b2da2](https://github.com/Guitarist-Tools/guitarist.tools/commit/76b2da25e1e719b80d730064064aee97b8a0d532))

## [2.0.3] - 2026-11-30

### Bug Fixes

- Prevent double metronome on multi-ch USB interfaces, fix CAGED & heatmap drills, fix card overflow ([d606f02](https://github.com/Guitarist-Tools/guitarist.tools/commit/d606f02c6592ecab9b78075764e00263a67e4ced))

## [2.0.2] - 2026-11-30

### Other Changes

- Add missing tauri npm script for release CI and update README ([2b2b8d3](https://github.com/Guitarist-Tools/guitarist.tools/commit/2b2b8d3d2d2b286395cb24bb4e8cd1317eb837eb))

## [2.0.1] - 2026-11-30

### Other Changes

- Fix NAM AudioWorklet registration in production builds ([876bd82](https://github.com/Guitarist-Tools/guitarist.tools/commit/876bd82919f5dd0278ef8222956e246779de8001))
- Polish macOS app icon, fix UX layout shifts, and prepare v2.0.0 release ([c187010](https://github.com/Guitarist-Tools/guitarist.tools/commit/c187010a4abeae10cefeb9efb1d2106fadf3567a))
- Improve the app ux ([360f354](https://github.com/Guitarist-Tools/guitarist.tools/commit/360f354ac1fa38603f288576c2404ec6dfd89edf))
- Improve the shell ([1aa269a](https://github.com/Guitarist-Tools/guitarist.tools/commit/1aa269a954f862540cfda5fbb08ab3ae33862c35))
- Add support for 7 and 8 string ([3eb8762](https://github.com/Guitarist-Tools/guitarist.tools/commit/3eb8762c65d51d78ae11dce4fdbf66fa94eb9993))
- Improve the app with metronome and more ([aeabcc8](https://github.com/Guitarist-Tools/guitarist.tools/commit/aeabcc8dc1a642c8fc267d2c2e2d0710623a23cd))
- Improve the rig visualization ([7e16b91](https://github.com/Guitarist-Tools/guitarist.tools/commit/7e16b91c0314e54054615f4fa52402fb8d264fd3))
- Add fx block chains ([8f134df](https://github.com/Guitarist-Tools/guitarist.tools/commit/8f134df3c26ea9a6e521d5a18d97252a6b1a724a))
- Add track extraction ([5d43cd0](https://github.com/Guitarist-Tools/guitarist.tools/commit/5d43cd025b4f8f2695edb721a824e8179aa4ddf2))
- Add release hooks ([b3fdbd9](https://github.com/Guitarist-Tools/guitarist.tools/commit/b3fdbd9ea9de8cd1985c6676d910037d96866847))
- Add lots of features ([eb18e87](https://github.com/Guitarist-Tools/guitarist.tools/commit/eb18e876c8a5e4a65a8b7e469aa8dce8576afe29))
- Add legato and bending, improve app ([3eea793](https://github.com/Guitarist-Tools/guitarist.tools/commit/3eea793f54d6445dbd24cc5bc167d2339c7eef13))
- Advanced initial version ([9c337fd](https://github.com/Guitarist-Tools/guitarist.tools/commit/9c337fd066af8c97fc53ad1d7729bb156f96f338))
- Add more tools ([b6e467b](https://github.com/Guitarist-Tools/guitarist.tools/commit/b6e467bfeebd3d479e0f152937771e54a9bec238))
- Improve font loading ([0537aa2](https://github.com/Guitarist-Tools/guitarist.tools/commit/0537aa258091f3330ea1dc5f73887dbd53c99bd4))
- Adjust styles ([554e125](https://github.com/Guitarist-Tools/guitarist.tools/commit/554e1255d0503cb26a59961cce2f979063d14d5c))
- Add sw and icons ([664cffa](https://github.com/Guitarist-Tools/guitarist.tools/commit/664cffa3a902d95cba4f6efeac0566f69ed1bb6e))
- Make the app a PWA ([a326ee4](https://github.com/Guitarist-Tools/guitarist.tools/commit/a326ee4866ac1cbdabe871ddf365aa06ba6afcc6))
- Improve blues styles ([84f8e76](https://github.com/Guitarist-Tools/guitarist.tools/commit/84f8e7694e0964678d621d9b1f04c6e49213d987))
- Improve blues coach styles ([30160b3](https://github.com/Guitarist-Tools/guitarist.tools/commit/30160b3858f93072bd08166d9ac6749132c1c7dc))
- Improve layout ([7cfba2c](https://github.com/Guitarist-Tools/guitarist.tools/commit/7cfba2ccb2d511c37a1b0ff9140700befa2e9904))
- Improve scolling ([8b5ca0b](https://github.com/Guitarist-Tools/guitarist.tools/commit/8b5ca0bd6ed098ba3cf16fb54e0581ea0ad69c9c))
- Improve mic access ([9289eb8](https://github.com/Guitarist-Tools/guitarist.tools/commit/9289eb8fad2bfe22b428223ebfbc6fa00e12999d))
- Improve scrolling on mobile ([c8f1cd5](https://github.com/Guitarist-Tools/guitarist.tools/commit/c8f1cd50b8760f3c06be8e1641611aab53cca224))
- Add blues coach ([8cb93cf](https://github.com/Guitarist-Tools/guitarist.tools/commit/8cb93cf34916079b8f2eae911b28f5b360a5c349))
- Add more legato ([d30646b](https://github.com/Guitarist-Tools/guitarist.tools/commit/d30646b979c2d45c6bb18ead17bec41e00243840))
- Add legato and improve audio capture ([46027ff](https://github.com/Guitarist-Tools/guitarist.tools/commit/46027ff5d06bfaa381a0390e37dcde22b0201bc2))
- Update visualization ([a29eeb1](https://github.com/Guitarist-Tools/guitarist.tools/commit/a29eeb144b2d4cede41b9967ea4fd7f598e46599))
- Imorovements with gemini 3.5 flash ([15fb9f9](https://github.com/Guitarist-Tools/guitarist.tools/commit/15fb9f9e6293e6842bc0fe5f8ad4adc02da7a15a))
- Improve metronome in rhythm ([e9c62a7](https://github.com/Guitarist-Tools/guitarist.tools/commit/e9c62a7ecbd0fd59207a71b9fb7441167b77aafc))
- Fix rhythm mode ([cc008ae](https://github.com/Guitarist-Tools/guitarist.tools/commit/cc008aed37e65b1a20f0a21e5ab4013782e76557))
- Improve layout ([bec19aa](https://github.com/Guitarist-Tools/guitarist.tools/commit/bec19aaa4a2de31eac6bd60bcc599e9a929d2696))
- Fix styles ([9774ace](https://github.com/Guitarist-Tools/guitarist.tools/commit/9774ace6686d0ee828ef5bc45a0b99117c0aa88f))
- Improve styles ([eb62db1](https://github.com/Guitarist-Tools/guitarist.tools/commit/eb62db15c20aff12283c829a7b5ef959b13940b7))
- Fix iOS issues ([e898de1](https://github.com/Guitarist-Tools/guitarist.tools/commit/e898de1f12927e1c4f561abe8a70358d4d95b48b))
- Update visualization ([c4728eb](https://github.com/Guitarist-Tools/guitarist.tools/commit/c4728ebc2966f09f52dd6b26b23c66f8c7f2982f))
- Add down picking and gallop ([38922a8](https://github.com/Guitarist-Tools/guitarist.tools/commit/38922a8c7390206a8010965984ebd6d4397a1ed7))
- Add rhythm and visualization ([424c317](https://github.com/Guitarist-Tools/guitarist.tools/commit/424c3177e0298efb3df1d86c8f3f734554c5db1b))
- Improve layout ([0cb0194](https://github.com/Guitarist-Tools/guitarist.tools/commit/0cb0194fb0a079ad4baf2ff204a5fba23131b0fc))
- Switch to CSS modules ([a835d98](https://github.com/Guitarist-Tools/guitarist.tools/commit/a835d9863c93fbc9ecc299af6e7a21f70779f45e))
- Fix the styles ([511ad82](https://github.com/Guitarist-Tools/guitarist.tools/commit/511ad82f733bbf8311537c8928dbd22170bd83ec))
- Fix the layout ([d00dd27](https://github.com/Guitarist-Tools/guitarist.tools/commit/d00dd274d64c9f52fdc1bd0496d4f68019b56d5c))
- Improve layout ([9f64b58](https://github.com/Guitarist-Tools/guitarist.tools/commit/9f64b589d683d4fc8f6a7ca7f42fa6efa5b800ce))
- Improve routing ([69ea4d7](https://github.com/Guitarist-Tools/guitarist.tools/commit/69ea4d74ddfeb8ce6973f0f600b1566d0ed15aca))
- Add note reading from am4 ([b15709e](https://github.com/Guitarist-Tools/guitarist.tools/commit/b15709e86de34794341ab4f324b468da7496837b))
- Update the scale shapes ([b5811ba](https://github.com/Guitarist-Tools/guitarist.tools/commit/b5811ba3f4d69a7c2de62d76312e5b394d34b848))
- Improve contrast ([09c097e](https://github.com/Guitarist-Tools/guitarist.tools/commit/09c097e878299b1630c57b3daa18470406441a87))
- Improve layout ([704b6ad](https://github.com/Guitarist-Tools/guitarist.tools/commit/704b6add3090bbfffb71fa990def11828c5476f7))
- Update the design ([cce7b8f](https://github.com/Guitarist-Tools/guitarist.tools/commit/cce7b8f8318caf35ae210408a88e7f006131da27))
- Fix deployment ([66a12e1](https://github.com/Guitarist-Tools/guitarist.tools/commit/66a12e16257bba66870a270b460a945d50988691))
- Extract components to shared directory ([f7e6db8](https://github.com/Guitarist-Tools/guitarist.tools/commit/f7e6db894c16829c4b4c2c517c59c4d20a4d4766))
- Improve the theme ([e90f5ca](https://github.com/Guitarist-Tools/guitarist.tools/commit/e90f5ca072c0e6d411f51bb3e413c2315831bad1))
- Configure github pages ([ee27eb7](https://github.com/Guitarist-Tools/guitarist.tools/commit/ee27eb759008bd4ddd97fc6dac544ff9b2708a86))
- Add a metronome ([5672719](https://github.com/Guitarist-Tools/guitarist.tools/commit/5672719bdce37ad71661650dd67e5263ed8da536))
- Add a sidenav ([85ea79a](https://github.com/Guitarist-Tools/guitarist.tools/commit/85ea79a09ce1075a219c96316a5f3d1593aa7674))
- Add note highlight ([372c54e](https://github.com/Guitarist-Tools/guitarist.tools/commit/372c54e13acd05f98155e7ad60264ab08ade9228))
- Initial commit ([58baecd](https://github.com/Guitarist-Tools/guitarist.tools/commit/58baecd191a5d6b4818d620d83c75c3ec744cb2f))
