# Changelog

## 8.6.0

### New Features ✨

- Update JavaScript SDKs to v11.28.0 by @timfish in [#1513](https://github.com/getsentry/sentry-electron/pull/1513)
- Update JavaScript SDKs to v11.23.0 by @timfish with @sentry-junior in [#1506](https://github.com/getsentry/sentry-electron/pull/1506)
- Update JavaScript SDKs to v11.21.0 by @sentry-junior in [#1504](https://github.com/getsentry/sentry-electron/pull/1504)

### Bug Fixes 🐛

- (deps) Bump vite to 8.4.3 for GHSA-p4f5-76q4-ffq7 by @oioki and @claude in [#1510](https://github.com/getsentry/sentry-electron/pull/1510)

### Internal Changes 🔧

- (deps) Bump cross-spawn from 7.0.6 to 7.1.2 by @dependabot in [#1507](https://github.com/getsentry/sentry-electron/pull/1507)
- New Electron versions by @timfish with @github-actions in [#1509](https://github.com/getsentry/sentry-electron/pull/1509)
- New Electron versions by @timfish with @github-actions in [#1505](https://github.com/getsentry/sentry-electron/pull/1505)
- New Electron versions by @timfish with @github-actions in [#1501](https://github.com/getsentry/sentry-electron/pull/1501)

## 8.5.0

### New Features ✨

- Update JavaScript SDKs to v11.16.0 by @sentry-junior in [#1498](https://github.com/getsentry/sentry-electron/pull/1498)
- Update JavaScript SDKs to v11.14.0 by @sentry-junior in [#1495](https://github.com/getsentry/sentry-electron/pull/1495)
- Update JavaScript SDKs to v11.13.0 by @sentry-junior in [#1493](https://github.com/getsentry/sentry-electron/pull/1493)
- Update JavaScript SDKs to v11.12.0 by @sentry-junior in [#1492](https://github.com/getsentry/sentry-electron/pull/1492)
- Update JavaScript SDKs to v11.11.0 by @sentry-junior in [#1490](https://github.com/getsentry/sentry-electron/pull/1490)

### Bug Fixes 🐛

- Persist release and environment with the main process session by @timfish in [#1503](https://github.com/getsentry/sentry-electron/pull/1503)
- Apply `dataCollection.urlQueryParams` to renderer navigation and `net` URLs by @timfish in [#1496](https://github.com/getsentry/sentry-electron/pull/1496)
- End sessions on Windows shutdown and `app.exit()` by @timfish in [#1486](https://github.com/getsentry/sentry-electron/pull/1486)

### Documentation 📚

- Point Sentry Conventions links to conventions.sentry.dev by @cleptric in [#1489](https://github.com/getsentry/sentry-electron/pull/1489)

### Internal Changes 🔧

- (release) Bump craft to 3.9.0 and update config by @sentry-junior in [#1487](https://github.com/getsentry/sentry-electron/pull/1487)
- New Electron versions by @timfish with @github-actions in [#1497](https://github.com/getsentry/sentry-electron/pull/1497)
- New Electron versions by @timfish with @github-actions in [#1494](https://github.com/getsentry/sentry-electron/pull/1494)
- New Electron versions by @timfish with @github-actions in [#1491](https://github.com/getsentry/sentry-electron/pull/1491)
- New Electron versions by @timfish with @github-actions in [#1488](https://github.com/getsentry/sentry-electron/pull/1488)
- New Electron versions by @timfish with @github-actions in [#1484](https://github.com/getsentry/sentry-electron/pull/1484)

## 8.4.0

### New Features ✨

- Update JavaScript SDKs to v11.10.0 by @sentry-junior in [#1485](https://github.com/getsentry/sentry-electron/pull/1485)
- Update JavaScript SDKs to v11.9.0 by @sentry-junior in [#1480](https://github.com/getsentry/sentry-electron/pull/1480)

### Documentation 📚

- Use dark-mode-aware Sentry logo in READMEs by @szokeasaurusrex with @sentry-junior in [#1483](https://github.com/getsentry/sentry-electron/pull/1483)

### Internal Changes 🔧

#### Deps

- Bump qs from 6.15.2 to 6.17.0 by @dependabot in [#1482](https://github.com/getsentry/sentry-electron/pull/1482)
- Bump vite from 8.3.0 to 8.3.4 by @dependabot in [#1476](https://github.com/getsentry/sentry-electron/pull/1476)

#### Other

- (node) Bump Node to 22.23.4 by @geoffg-sentry with @sentry-junior in [#1481](https://github.com/getsentry/sentry-electron/pull/1481)
- Update electron-react-boilerplate example to React 19 by @timfish in [#1479](https://github.com/getsentry/sentry-electron/pull/1479)
- New Electron versions by @timfish with @github-actions in [#1460](https://github.com/getsentry/sentry-electron/pull/1460)
- Update examples to Forge 8 and @sentry/bundler-plugins by @timfish in [#1478](https://github.com/getsentry/sentry-electron/pull/1478)

## 8.3.0

### New Features ✨

- Update JavaScript SDKs to v11.8.0 by @sentry-junior in [#1471](https://github.com/getsentry/sentry-electron/pull/1471)

### Bug Fixes 🐛

- Stop renderer ANR watchdogs leaking and re-map protocol renderers after reload by @timfish in [#1473](https://github.com/getsentry/sentry-electron/pull/1473)
- Stop re-running event processors on every main process scope change by @timfish in [#1468](https://github.com/getsentry/sentry-electron/pull/1468)
- Allow removal of `message` listeners on utility processes by @timfish in [#1472](https://github.com/getsentry/sentry-electron/pull/1472)
- Only add main process context lines to renderer frames in the app directory by @timfish in [#1469](https://github.com/getsentry/sentry-electron/pull/1469)

### Internal Changes 🔧

- Remove previous auto SDK updates by @timfish in [#1465](https://github.com/getsentry/sentry-electron/pull/1465)

## 8.2.0

### New Features ✨

- Update JavaScript SDKs to v11.7.0 by @sentry-junior in [#1464](https://github.com/getsentry/sentry-electron/pull/1464)
- Update JavaScript SDKs to v11.6.0 by @sentry-junior in [#1462](https://github.com/getsentry/sentry-electron/pull/1462)
- Update JavaScript SDKs to v11.5.0 by @sentry-junior in [#1457](https://github.com/getsentry/sentry-electron/pull/1457)

### Internal Changes 🔧

#### Deps

- Bump shell-quote from 1.10.0 to 1.12.0 by @dependabot in [#1458](https://github.com/getsentry/sentry-electron/pull/1458)
- Bump source-map-js from 1.2.1 to 1.2.2 by @dependabot in [#1459](https://github.com/getsentry/sentry-electron/pull/1459)

#### Other

- New Electron versions by @github-actions in [#1456](https://github.com/getsentry/sentry-electron/pull/1456)

## 8.1.0

### New Features ✨

- Update Sentry SDKs to v11.4.0 by @github-actions in [#1446](https://github.com/getsentry/sentry-electron/pull/1446)

### Bug Fixes 🐛

- Handle v1 standalone span envelopes from renderers by @timfish in [#1450](https://github.com/getsentry/sentry-electron/pull/1450)
- Keep framework SDK default integrations in renderer init by @timfish in [#1452](https://github.com/getsentry/sentry-electron/pull/1452)

### Documentation 📚

- Rename CLAUDE.md to AGENTS.md and update e2e guidance by @timfish in [#1453](https://github.com/getsentry/sentry-electron/pull/1453)

### Internal Changes 🔧

- Upgrade ubuntu 20.04/22.04 runners to 24.04 by @joshuarli in [#1449](https://github.com/getsentry/sentry-electron/pull/1449)
- New Electron versions by @github-actions in [#1444](https://github.com/getsentry/sentry-electron/pull/1444)

## 8.0.0

### Breaking Changes 🛠

- Emit OTel-aligned http.client attributes from the net integration by @timfish in [#1421](https://github.com/getsentry/sentry-electron/pull/1421)
- VNext by @timfish in [#1415](https://github.com/getsentry/sentry-electron/pull/1415)

### Bug Fixes 🐛

- Add missing main process context to data from other processes by @timfish in [#1445](https://github.com/getsentry/sentry-electron/pull/1445)
- Support `enableOpenTelemetrySetup` in main and utility processes by @timfish in [#1442](https://github.com/getsentry/sentry-electron/pull/1442)

### Documentation 📚

- Add 7.x to 8.x migration notes by @timfish in [#1438](https://github.com/getsentry/sentry-electron/pull/1438)

### Internal Changes 🔧

- (deps) Bump brace-expansion from 5.0.7 to 5.0.12 by @dependabot in [#1443](https://github.com/getsentry/sentry-electron/pull/1443)
- Kill lingering vctip.exe before e2e native rebuilds on Windows by @timfish in [#1441](https://github.com/getsentry/sentry-electron/pull/1441)
- Add e2e test for v11 orchestrion instrumentation by @timfish in [#1437](https://github.com/getsentry/sentry-electron/pull/1437)
- New Electron versions by @github-actions in [#1436](https://github.com/getsentry/sentry-electron/pull/1436)
- New Electron versions by @github-actions in [#1434](https://github.com/getsentry/sentry-electron/pull/1434)

## 7.20.0

### New Features ✨

- Return the real send result for renderer `sendFeedback` by @timfish in [#1433](https://github.com/getsentry/sentry-electron/pull/1433)
- Update Sentry SDKs to v10.75.0 by @github-actions in [#1431](https://github.com/getsentry/sentry-electron/pull/1431)

### Bug Fixes 🐛

- Honour `enabled: false` for envelopes forwarded from renderers and utility processes by @timfish in [#1432](https://github.com/getsentry/sentry-electron/pull/1432)

### Internal Changes 🔧

- New Electron versions by @github-actions in [#1430](https://github.com/getsentry/sentry-electron/pull/1430)

## 7.19.0

### New Features ✨

- Update Sentry SDKs to v10.74.0 by @github-actions in [#1426](https://github.com/getsentry/sentry-electron/pull/1426)

### Internal Changes 🔧

- (deps-dev) Bump vitest from 4.1.0 to 4.1.11 by @dependabot in [#1427](https://github.com/getsentry/sentry-electron/pull/1427)
- New Electron versions by @github-actions in [#1425](https://github.com/getsentry/sentry-electron/pull/1425)
- Stabilize flaky window-good session test on Windows by @timfish in [#1419](https://github.com/getsentry/sentry-electron/pull/1419)
- New Electron versions by @github-actions in [#1424](https://github.com/getsentry/sentry-electron/pull/1424)

## 7.18.0

### Breaking Changes

- The integrations that can automatically capture Sentry logs for Electron events (`electronBreadcrumbs`), `net`
  requests (`electronNet`) and child process events (`childProcess`) no longer emit logs by default. Each integration
  now has a `logs` option which defaults to `false`. To restore the previous behaviour, pass `logs: true` to the
  relevant integration, e.g. `electronBreadcrumbsIntegration({ logs: true })`.

## 7.17.0

### New Features ✨

- Update Sentry SDKs to v10.70.0 by @github-actions in [#1407](https://github.com/getsentry/sentry-electron/pull/1407)
- Span Streaming by @timfish in [#1400](https://github.com/getsentry/sentry-electron/pull/1400)

### Bug Fixes 🐛

- Drop `DumpWithoutCrashing` minidumps by @timfish in [#1412](https://github.com/getsentry/sentry-electron/pull/1412)

### Internal Changes 🔧

- (deps) Bump postcss from 8.5.15 to 8.5.25 by @dependabot in [#1410](https://github.com/getsentry/sentry-electron/pull/1410)
- New Electron versions by @github-actions in [#1414](https://github.com/getsentry/sentry-electron/pull/1414)
- New Electron versions by @github-actions in [#1413](https://github.com/getsentry/sentry-electron/pull/1413)
- New Electron versions by @github-actions in [#1409](https://github.com/getsentry/sentry-electron/pull/1409)
- New Electron versions by @github-actions in [#1398](https://github.com/getsentry/sentry-electron/pull/1398)

## 7.16.0

### New Features ✨

- Update JavaScript SDKs to v10.67.0 by @timfish in [#1405](https://github.com/getsentry/sentry-electron/pull/1405)
- Update Sentry SDKs to v10.63.0 by @github-actions in [#1399](https://github.com/getsentry/sentry-electron/pull/1399)

### Internal Changes 🔧

#### Deps

- Bump shell-quote from 1.8.4 to 1.10.0 by @dependabot in [#1404](https://github.com/getsentry/sentry-electron/pull/1404)
- Bump brace-expansion from 5.0.6 to 5.0.7 by @dependabot in [#1403](https://github.com/getsentry/sentry-electron/pull/1403)

#### Other

- Tell Claude how to run e2e tests by @timfish in [#1406](https://github.com/getsentry/sentry-electron/pull/1406)

## 7.15.0

### New Features ✨

- Parse JavaScript stack frames from renderer OOM minidump by @timfish in [#1382](https://github.com/getsentry/sentry-electron/pull/1382)
- Update Sentry SDKs to v10.62.0 by @github-actions in [#1392](https://github.com/getsentry/sentry-electron/pull/1392)

### Bug Fixes 🐛

- Fix macOS keychain prompt in latest Electron by @timfish in [#1396](https://github.com/getsentry/sentry-electron/pull/1396)
- Scope IPC breadcrumb pop by @timfish in [#1395](https://github.com/getsentry/sentry-electron/pull/1395)
- Preserve electron net request arguments by @dogodo-cc in [#1393](https://github.com/getsentry/sentry-electron/pull/1393)

### Internal Changes 🔧

- Fix Windows test flakes by @timfish in [#1397](https://github.com/getsentry/sentry-electron/pull/1397)
- New Electron versions by @github-actions in [#1385](https://github.com/getsentry/sentry-electron/pull/1385)

## 7.14.0

### New Features ✨

- Update Sentry SDKs to v10.60.0 by @github-actions in [#1391](https://github.com/getsentry/sentry-electron/pull/1391)
- Update JavaScript SDKs to v10.59.0 by @timfish in [#1390](https://github.com/getsentry/sentry-electron/pull/1390)
- Update SDKs and migrate to `dataCollection` by @timfish in [#1388](https://github.com/getsentry/sentry-electron/pull/1388)
- Update Sentry SDKs to v10.56.0 by @github-actions in [#1381](https://github.com/getsentry/sentry-electron/pull/1381)
- Update Sentry SDKs to v10.55.0 by @github-actions in [#1375](https://github.com/getsentry/sentry-electron/pull/1375)
- Update Sentry SDKs to v10.53.1 by @github-actions in [#1369](https://github.com/getsentry/sentry-electron/pull/1369)
- Update Sentry SDKs to v10.51.0 by @github-actions in [#1363](https://github.com/getsentry/sentry-electron/pull/1363)

### Bug Fixes 🐛

- (net) Propagate correct distributed tracing IDs by @lcian in [#1389](https://github.com/getsentry/sentry-electron/pull/1389)

### Internal Changes 🔧

#### Deps

- Bump shell-quote from 1.8.3 to 1.8.4 by @dependabot in [#1386](https://github.com/getsentry/sentry-electron/pull/1386)
- Bump qs from 6.14.2 to 6.15.2 by @dependabot in [#1374](https://github.com/getsentry/sentry-electron/pull/1374)
- Bump brace-expansion from 5.0.5 to 5.0.6 by @dependabot in [#1371](https://github.com/getsentry/sentry-electron/pull/1371)

#### Deps Dev

- Bump tmp from 0.2.6 to 0.2.7 by @dependabot in [#1387](https://github.com/getsentry/sentry-electron/pull/1387)
- Bump vitest from 4.0.18 to 4.1.0 by @dependabot in [#1378](https://github.com/getsentry/sentry-electron/pull/1378)
- Bump tmp from 0.2.4 to 0.2.6 by @dependabot in [#1376](https://github.com/getsentry/sentry-electron/pull/1376)

#### Other

- New Electron versions by @github-actions in [#1383](https://github.com/getsentry/sentry-electron/pull/1383)
- New Electron versions by @github-actions in [#1380](https://github.com/getsentry/sentry-electron/pull/1380)
- New Electron versions by @github-actions in [#1368](https://github.com/getsentry/sentry-electron/pull/1368)
- Enable type-aware linting by @timfish in [#1373](https://github.com/getsentry/sentry-electron/pull/1373)
- Modernize TypeScript configuration by @timfish in [#1372](https://github.com/getsentry/sentry-electron/pull/1372)
- Lint - Re-enable `typescript/no-explicit-any` by @timfish in [#1367](https://github.com/getsentry/sentry-electron/pull/1367)
- Lint - Re-enable `typescript/consistent-type-imports` by @timfish in [#1366](https://github.com/getsentry/sentry-electron/pull/1366)
- New Electron versions by @github-actions in [#1364](https://github.com/getsentry/sentry-electron/pull/1364)

## 7.13.0

### New Features ✨

- Update Sentry SDKs to v10.50.0 by @github-actions in [#1358](https://github.com/getsentry/sentry-electron/pull/1358)

### Bug Fixes 🐛

- Protect against malformed minidumps by @timfish in [#1359](https://github.com/getsentry/sentry-electron/pull/1359)
- Catch invalid JSON from renderers by @timfish in [#1360](https://github.com/getsentry/sentry-electron/pull/1360)
- Truncate minidump extra parameters when updating by @timfish in [#1361](https://github.com/getsentry/sentry-electron/pull/1361)

### Internal Changes 🔧

- (deps) Bump postcss from 8.5.6 to 8.5.10 by @dependabot in [#1362](https://github.com/getsentry/sentry-electron/pull/1362)
- New Electron versions by @github-actions in [#1357](https://github.com/getsentry/sentry-electron/pull/1357)
- Remove changelog preview by @chargome in [#1356](https://github.com/getsentry/sentry-electron/pull/1356)

## 7.12.0

### New Features ✨

- Update JavaScript SDKs to v10.49.0 by @timfish in [#1355](https://github.com/getsentry/sentry-electron/pull/1355)

### Internal Changes 🔧

- New Electron versions by @github-actions in [#1351](https://github.com/getsentry/sentry-electron/pull/1351)

## 7.11.0

### New Features ✨

- Update Sentry SDKs to v10.47.0 by @github-actions in [#1342](https://github.com/getsentry/sentry-electron/pull/1342)
- Update Sentry SDKs to v10.46.0 by @github-actions in [#1330](https://github.com/getsentry/sentry-electron/pull/1330)
- Update Sentry SDKs to v10.45.0 by @github-actions in [#1325](https://github.com/getsentry/sentry-electron/pull/1325)
- Update Sentry SDKs to v10.43.0 by @github-actions in [#1321](https://github.com/getsentry/sentry-electron/pull/1321)

### Bug Fixes 🐛

- Update validate-pr.yml to use new Sentry action version by @stephanie-anderson in [#1344](https://github.com/getsentry/sentry-electron/pull/1344)

### Internal Changes 🔧

- (deps) Bump vite from 7.3.1 to 7.3.2 by @dependabot in [#1349](https://github.com/getsentry/sentry-electron/pull/1349)
- New Electron versions by @github-actions in [#1343](https://github.com/getsentry/sentry-electron/pull/1343)
- Use older Ubuntu to fix tests by @timfish in [#1332](https://github.com/getsentry/sentry-electron/pull/1332)
- New Electron versions by @github-actions in [#1326](https://github.com/getsentry/sentry-electron/pull/1326)
- New Electron versions by @github-actions in [#1324](https://github.com/getsentry/sentry-electron/pull/1324)
- Migrate to oxlint by @timfish in [#1323](https://github.com/getsentry/sentry-electron/pull/1323)
- New Electron versions by @github-actions in [#1322](https://github.com/getsentry/sentry-electron/pull/1322)

## 7.10.0

### New Features ✨

- Update Sentry SDKs to v10.42.0 by @github-actions in [#1319](https://github.com/getsentry/sentry-electron/pull/1319)
- Update Sentry SDKs to v10.41.0 by @github-actions in [#1318](https://github.com/getsentry/sentry-electron/pull/1318)

### Internal Changes 🔧

#### Deps Dev

- Bump koa from 3.0.3 to 3.1.2 by @dependabot in [#1317](https://github.com/getsentry/sentry-electron/pull/1317)
- Bump rollup from 4.46.2 to 4.59.0 by @dependabot in [#1316](https://github.com/getsentry/sentry-electron/pull/1316)

#### Other

- (deps) Bump @isaacs/brace-expansion from 5.0.0 to 5.0.1 by @dependabot in [#1315](https://github.com/getsentry/sentry-electron/pull/1315)
- New Electron versions by @github-actions in [#1313](https://github.com/getsentry/sentry-electron/pull/1313)

## 7.9.0

### New Features ✨

- Update Sentry SDKs to v10.40.0 by @github-actions in [#1314](https://github.com/getsentry/sentry-electron/pull/1314)

## 7.8.0

### New Features ✨

- Update Sentry SDKs to v10.39.0 by @github-actions in [#1312](https://github.com/getsentry/sentry-electron/pull/1312)
- Update JavaScript SDKs to v10.38.0 by @timfish in [#1306](https://github.com/getsentry/sentry-electron/pull/1306)

### Internal Changes 🔧

- (deps) Bump qs from 6.14.1 to 6.14.2 by @dependabot in [#1308](https://github.com/getsentry/sentry-electron/pull/1308)
- (deps-dev) Bump tmp from 0.2.3 to 0.2.4 by @dependabot in [#1310](https://github.com/getsentry/sentry-electron/pull/1310)
- Update Vitest to v4 by @timfish in [#1311](https://github.com/getsentry/sentry-electron/pull/1311)
- Migrate to oxfmt by @timfish in [#1309](https://github.com/getsentry/sentry-electron/pull/1309)

### Other

- test: New Electron versions by @github-actions in [#1305](https://github.com/getsentry/sentry-electron/pull/1305)

## 7.7.1

### Bug Fixes 🐛

- Handle getGPUInfo error on Linux with Electron v40+ by @AbhiPrasad in [#1302](https://github.com/getsentry/sentry-electron/pull/1302)
- Replace deprecated url.parse with parseStringToURLObject by @AbhiPrasad in [#1303](https://github.com/getsentry/sentry-electron/pull/1303)

## 7.7.0

### New Features ✨

- Update Sentry SDKs to v10.36.0 by @github-actions in [#1299](https://github.com/getsentry/sentry-electron/pull/1299)
- Update Sentry SDKs to v10.35.0 by @timfish in [#1297](https://github.com/getsentry/sentry-electron/pull/1297)

### Internal Changes 🔧

- (release) Fix changelog-preview permissions by @BYK in [#1300](https://github.com/getsentry/sentry-electron/pull/1300)
- Use pull_request_target for changelog preview by @BYK in [#1294](https://github.com/getsentry/sentry-electron/pull/1294)

## 7.6.0

### New Features ✨

- Update Sentry SDKs to v10.34.0 by @github-actions in [#1290](https://github.com/getsentry/sentry-electron/pull/1290)
- Add `startupTracingIntegration` by @timfish in [#1282](https://github.com/getsentry/sentry-electron/pull/1282)
- Update JavaScript SDKs to v10.33.0 by @timfish in [#1287](https://github.com/getsentry/sentry-electron/pull/1287)
- Add support for `propagateTraceparent` by @timfish in [#1277](https://github.com/getsentry/sentry-electron/pull/1277)

### Bug Fixes 🐛

- TypeScript warning by @timfish in [#1281](https://github.com/getsentry/sentry-electron/pull/1281)

### Build / dependencies / internal 🔧

#### Release

- Bump Craft version to fix issues by @BYK in [#1286](https://github.com/getsentry/sentry-electron/pull/1286)
- Switch from action-prepare-release to Craft by @BYK in [#1283](https://github.com/getsentry/sentry-electron/pull/1283)

#### Other

- (deps) Bump qs from 6.13.0 to 6.14.1 by @dependabot in [#1279](https://github.com/getsentry/sentry-electron/pull/1279)
- Add 'unlabeled' event to changelog preview workflow by @BYK in [#1292](https://github.com/getsentry/sentry-electron/pull/1292)
- Set craft to auto changelog by @timfish in [#1291](https://github.com/getsentry/sentry-electron/pull/1291)
- Auto SDK update PRs now include SDK version in name for release notes by @timfish in [#1288](https://github.com/getsentry/sentry-electron/pull/1288)
- Simpler Electron version lookup by @timfish in [#1280](https://github.com/getsentry/sentry-electron/pull/1280)

### Other

- test: Fix another flakey test by @timfish in [#1284](https://github.com/getsentry/sentry-electron/pull/1284)
- test: New Sentry SDK version by @github-actions in [#1278](https://github.com/getsentry/sentry-electron/pull/1278)
- test: More Electron versions by @timfish in [#1273](https://github.com/getsentry/sentry-electron/pull/1273)

## 7.5.0

This release adds support for Sentry Metrics to the Electron SDK. To get started, see the docs
[here](https://docs.sentry.io/platforms/javascript/guides/electron/metrics/).

- feat: Add support for Sentry Metrics (#1260)
- Update JavaScript SDKs from [v10.27.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.27.0) to [v10.29.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.29.0)

## 7.4.0

This release adds support for UI profiling to the Electron SDK. To get started, see the docs
[here](https://docs.sentry.io/platforms/javascript/guides/electron/profiling).

- feat: Add support for UI profiling (#1267)
- Update JavaScript SDKs from [v10.26.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.26.0) to [v10.27.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.27.0)

## 7.3.0

- feat: Update JavaScript SDKs from [v10.17.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.17.0) to [v10.26.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.26.0)

## 7.2.0

- feat: Update JavaScript SDKs from [v10.11.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.11.0) to [v10.17.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.17.0)
- feat: Log os and device attributes (#1246)

## 7.1.1

- fix: Preload injection path (#1243)
- fix: Preload `contextIsolation` issues (#1244)
- fix: Include `sentry.origin` with auto-generated logs (#1241)

## 7.1.0

- feat: Update JavaScript SDKs from [v10.7.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.7.0) to [v10.11.0](https://github.com/getsentry/sentry-javascript/releases/tag/10.11.0) (#1236)
- feat: Optional Namespaced IPC (#1234)
- fix: Export `ErrorEvent` type (#1229)
- fix: Only capture logs if `enableLogs` is true (#1235)

## 7.0.0

This release updates the underlying Sentry JavaScript SDKs to v10 which includes
some breaking changes. Check out the the [migration guide](./MIGRATION.md) for
more details.

- feat: Update JavaScript SDKs to v10.8.0 (#1205)

## 6.11.0

- feat: Update JavaScript SDKs from [v9.45.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.45.0) to [v9.46.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.46.0)
- fix: Ensure native directory ends up in package (#1216)

## 6.10.0

- feat: Update JavaScript SDKs from [v9.43.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.43.0) to [v9.45.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.45.0)
- fix: Don't use `deepmerge` to merge events to remove circular ref. issues (#1210)
- fix: Support `node16` for TypeScript `moduleResolution` (#1203)

## 6.9.0

- feat: Update JavaScript SDKs from
  [v9.26.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.26.0)
  to
  [v9.43.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.43.0)
- feat: Add `eventLoopBlockIntegration` (#1188)
- feat: Move renderer event loop block detection to an integration (#1196)

## 6.8.0

- feat: Update JavaScript SDKs from [v9.25.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.25.0) to [v9.26.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.26.0)
- fix: Don't capture stack traces from destroyed renderers (#1165)

## 6.7.0

- feat: Update JavaScript SDKs from [v9.18.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.18.0) to [v9.25.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.25.0)
- feat: Add structured logging support (#1159)

## 6.6.0

- feat: Update JavaScript SDKs from [v9.11.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.11.0) to [v9.18.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.18.0)

## 6.5.0

- feat: Update JavaScript SDKs from [v9.10.1](https://github.com/getsentry/sentry-javascript/releases/tag/9.10.1) to [v9.11.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.11.0)
- fix: GPU context should use id rather than device_id (#1126)
- feat: Optionally capture manufacturer and model device context (#1125)

## 6.4.0

- feat: Update JavaScript SDKs from [v9.8.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.8.0) to [v9.10.1](https://github.com/getsentry/sentry-javascript/releases/tag/9.10.1)
- fix: Missing Dynamic Sampling Context in envelope header for renderer tracing (#1117)
- feat: Use `frame.collectJavaScriptCallStack()` for renderer ANR in Electron >= v34 (#1105)

## 6.3.0

- feat: Update JavaScript SDKs from [v9.6.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.6.0) to [v9.8.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.8.0)
- fix: Electron app.getPath('crashDumps') API can throw (#1106)

## 6.2.0

- feat: Update JavaScript SDKs from [v9.1.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.1.0) to [v9.6.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.6.0)
- feat: Use new `registerPreloadScript` API in Electron >= v35 (#1098)
- feat: Add `gpuContextIntegration` (#1097)
- feat: Parse crashpad metadata from minidumps and include in electron context
  (#1095)

## 6.1.0

- feat: Update JavaScript SDKs from [v9.0.1](https://github.com/getsentry/sentry-javascript/releases/tag/9.0.1) to [v9.1.0](https://github.com/getsentry/sentry-javascript/releases/tag/9.1.0) (#1080)
- feat: Support `@sentry/profiling-node` (#1084)
- fix: Renderer ANR detection (#1083)

## 6.0.0

This release updates the underlying Sentry JavaScript SDKs to v9 which includes
some breaking changes. Check out the the [migration guide](./MIGRATION.md) for
more details.

- feat: Update JavaScript SDKs to v9.0.0 (#1072)

### Supported Electron Versions

The Sentry Node SDK now requires Node >= 18.0.0 which means the Sentry Electron
SDK now supports Electron >= 23.0.0.

### The `autoSessionTracking` option has been removed

Whereas in v5, session tracking was disabled by setting `autoSessionTracking` to
`false`, in v6 session tracking can be disabled by removing the `MainProcessSession` integration

```javascript
import * as Sentry from "@sentry/electron/main";

Sentry.init({
  dsn: "__DSN__",
  // autoSessionTracking: false,
  integrations: (defaults) => defaults.filter((i) => i.name !== "MainProcessSession"),
});
```

## 5.11.0

- feat: Update from
  [v8.48.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.48.0)
  to
  [v8.51.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.51.0)
  (#1066)
- fix: Returing `null` in `beforeSend` for native crashes should not impact
  release health (#1066)
- feat: Set log level for `net` breadcrumbs based on status code (#1070)
- test: Test more child process types (#1063)

## 5.10.0

- fix: Deprecate renderer init options which should only be used in main process
  (#1044)
- feat: Update from
  [v8.46.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.46.0)
  to
  [v8.48.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.48.0)
  of JavaScript SDKs (#1046)
- feat: Determine Electron process from minidump metadata (#1049)
- fix: Guard against invalid queue entries (#1053)

## 5.9.0

- feat: Update from
  [v8.42.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.42.0)
  to
  [v8.46.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.46.0)
  of JavaScript SDKs
- fix: Disable ANR when screen locked (#1036)
- fix: Disable ANR when debugger is in use

## 5.8.0

- feat: Update from
  [v8.35.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.35.0)
  to
  [v8.42.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.42.0)
  of JavaScript SDKs
- fix: Sync global scope to main process (#1024)
- fix: contextLinesIntegration should come before path normalization (#1008)

## 5.7.0

- feat: Update from
  [v8.33.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.33.0)
  to
  [v8.35.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.35.0)
  of JavaScript SDKs

## 5.6.0

- feat: Update from [v8.31.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.31.0) to
  [v8.33.1](https://github.com/getsentry/sentry-javascript/releases/tag/8.33.1) of JavaScript SDKs (#994)
- feat: Support Electron utility process (#991)

## 5.5.0

- feat: Update from [v8.26.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.26.0) to
  [v8.31.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.31.0) of JavaScript SDKs

## 5.4.0

- feat: Update from [v8.20.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.20.0) to
  [v8.26.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.26.0) of JavaScript SDKs
- fix: No sub-module imports in type definitions (#958)
- fix: Duplicate crashed sessions (#961)

## 5.3.0

- feat: Update from [v8.16.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.16.0) to
  [v8.20.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.20.0) of JavaScript SDKs

## 5.2.0

- feat: Update from [v8.9.2](https://github.com/getsentry/sentry-javascript/releases/tag/8.9.2) to
  [v8.16.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.16.0) of JavaScript SDKs
- fix: Pass through status code in transport response (#943)

## 5.1.0

- feat: Update from [v8.0.0](https://github.com/getsentry/sentry-javascript/releases/tag/8.0.0) to
  [v8.9.2](https://github.com/getsentry/sentry-javascript/releases/tag/8.9.2) of JavaScript SDKs
- feat: Include trace origin in auto spans (#915)

## 5.0.0

This release updates the underlying Sentry JavaScript SDKs to v8 which includes a number of breaking changes, including
removal of APIs deprecated in the previous major version. The aim of these changes is to improve our performance
monitoring APIs, integrations API, and ESM support.

For the full list of changes, see the [migration guide](./MIGRATION.md).

## 4.24.0

- feat: Update from [v7.110.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.110.0) to
  [v7.112.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.112.0) of JavaScript SDKs (#888)
- fix: Missing Replay scope (#887)

## 4.23.0

- feat: Update from [v7.109.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.109.0) to
  [v7.110.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.110.0) of JavaScript SDKs (#878)

## 4.22.0

- feat: Update from [v7.107.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.107.0) to
  [v7.109.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.109.0) of JavaScript SDKs (#856, #867)
- fix: Stop Anr worker when app suspends (#858)

## 4.21.0

- feat: Update from [v7.105.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.105.0) to
  [v7.107.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.107.0) of JavaScript SDKs (#844)
- feat: Limit minidumps sent per app session (#846)
- fix: Duplicate event hookup (#849)

## 4.20.0

- feat: Update from [v7.102.1](https://github.com/getsentry/sentry-javascript/releases/tag/7.102.1) to
  [v7.105.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.105.0) of JavaScript SDKs (#837, #841)
- feat: Deprecate `Anr` class based integration in favor of new functional style (#822)
- feat: Support and test `Sentry.sendFeedback` (#839)

## 4.19.0

- feat: Update from [v7.101.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.101.0) to
  [v7.102.1](https://github.com/getsentry/sentry-javascript/releases/tag/7.102.1) of JavaScript SDKs (#823)
- feat: Deprecate class based integrations in favor of new functional style (#822)

## 4.18.0

- feat: Update from [v7.92.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.92.0) to
  [v7.101.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.101.0) of JavaScript SDKs (#815, #821, #826)

## 4.17.0

- feat: Update from [v7.90.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.90.0) to
  [v7.92.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.92.0) of JavaScript SDKs (#810)
- feat: Re-work ANR detection to use worker thread (#810)
- feat: Add support for performance metrics (#811)
- test: Ensure correct scope for main process native crashes (#812)

## 4.16.0

- feat: Update from [v7.84.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.84.0) to
  [v7.90.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.90.0) of JavaScript SDKs (#800)
- feat: Browser profiling (#799)

## 4.15.1

- fix: Don't call `app.getPath('userData')` before SDK `init` (#797)

## 4.15.0

- feat: Update from [v7.74.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.74.0) to
  [v7.84.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.84.0) of JavaScript SDKs (#779, #786, #788)
- fix: Patch registerSchemesAsPrivileged so sentry scheme isn't overwritten (#787)
- fix: Add missing exports (#790)

## 4.14.0

- feat: Renderer process ANR detection with stack traces (#770)
  - Update from [v7.73.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.73.0) to
  [v7.74.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.74.0) of JavaScript SDKs
- fix: Hide ANR child process from dock (#777)
- test: Electron v28 main process ESM (#773)

## 4.13.0

- feat: Add App Not Responding detection for main process (#753)
- feat: Update from [v7.68.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.68.0) to
  [v7.73.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.73.0) of JavaScript SDKs (#766)

## 4.12.0

- feat: Identify `webContents` of renderers via custom protocol (#762)
- fix: Re-work Sentry minidump loader (#761)
- feat: Node compatible ESM build for main process (#756)

**Note:** Node ESM support is in beta until Electron v28 has a beta release and can be tested with the full test suite.

## 4.11.1

fix: Don't send minidumps that are too small to be valid (#748)

## 4.11.0

- feat: Add optional `BrowserWindowSession` to track sessions as window in foreground (#725)
- feat: Update from [v7.63.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.63.0) to
  [v7.68.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.68.0) of JavaScript SDKs (#738)
- **feat: Mark errors caught by the SDK as unhandled**

As per the changes in the JavaScript SDKs [for
v7.67.0](https://github.com/getsentry/sentry-javascript/blob/develop/CHANGELOG.md#7670), this release fixes inconsistent
behaviour of when our SDKs classify captured errors as unhandled. Previously, some of our instrumentations correctly set
unhandled, while others set handled.

Going forward, all errors caught automatically from our SDKs will be marked as unhandled.
If you manually capture errors (e.g. by calling `Sentry.captureException`), your errors will continue to be reported as handled.

This change might lead to a decrease in reported crash-free sessions and consequently in your release health score.
If you have concerns about this, feel free to open an issue.

## 4.10.0

- feat: Optionally send sessions when they're created (#715)
- feat: Update from [v7.61.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.61.0) to [v7.63.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.63.0) of JavaScript SDKs (#719)

## 4.9.0

- fix: Ensure context from previous run is used for native main crashes (#683)
- feat: Tracing without performance (#710)
- feat: Deprecate `tracingOrigins` for `tracePropagationTargets` (#703)
- feat: Use `protocol.handle` on Electron >= v25 (#704)
- test: Update from [v7.58.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.58.0) to [v7.61.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.61.0) of JavaScript SDKs (#709)

## 4.8.0

- feat: Update to [v7.58.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.58.0) of JavaScript SDKs
  (#699)
- fix: Normalize filename before parsing into module name (#699)

## 4.7.0

- feat: Update to [v7.57.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.57.0) of JavaScript SDKs
  (#690)

## 4.6.0

- feat: Update to [v7.50.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.50.0) of JavaScript SDKs
  (#671)
- fix: Fix debug ID matching by normalizing `debug_meta` paths (#676)

## 4.5.0

- feat: Update to [v7.48.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.48.0) of JavaScript SDKs
  (#662)
- fix: IPC protocol should be registered as secure (#664)

## 4.4.0

- feat: Update to [v7.46.0](https://github.com/getsentry/sentry-javascript/releases/tag/7.46.0) of JavaScript SDKs
  (#657)

## 4.3.0

- fix: Add 2 second timeout to session flushing (#644)
- feat: Update dependencies (#640)
- feat: Update Sentry SDKs to 7.37.1 (#636)
- fix: Replay should be re-exported (#633)

## 4.2.0

- feat: Update JavaScript SDKs to 7.30.0 and add support for Replay in renderers (#618)
- feat: Use a transport to send events to main process rather than via integration (#610)
- test: Add test to ensure window titles don't end up in breadcrumbs when disabled (#594)
- fix: Use POST for main process ping so it does not result in fetch breadcrumb (#612)
- CI: Use volta-cli/action to use the correct node version (#609)
- CI: Auto-generate PRs for JavaScript SDK updates (#608)

## 4.1.2

- fix: Ensure the scope writes do not beat the initial async scope read (#593)
- fix: Also check crashpad pending directory on macOS when renderer process exits (#592)

## 4.1.1

- feat: Add additional options and queue status callback to offline transport (#580)
- fix: Change parameter name to give more useful TypeScript error on SDK version mismatch (#584)
- fix: Attempt to send minidumps for all process gone reasons (#586)

## 4.1.0

- feat: Support passing JavaScript framework specific SDK init as second init parameter (#575)
- feat: Update JavaScript SDKs to 7.15.0 (#572)
- fix: Include `sentry_key` in IPC Ping URL so it does not create breadcrumbs (#576)

## 4.0.3

- fix: `ElectronMainOptions` type should be a union with `NodeOptions`

## 4.0.2

This patch contains no changes. It has been made to make sure the `4.x` set of versions have the `latest` tag on npm.

## 4.0.1

- fix: Page titles in breadcrumbs should not change (#551)
- feat: Update to v7.12.1 of JavaScript SDKs (#548)
- fix: Pass attachments from renderer to main (#536)

## 4.0.0

Updating the underlying Sentry JavaScript SDK's to v7 forces a major version bump due to minor breaking changes in user
facing APIs. Be sure to check out the [migration doc](./MIGRATION.md).

Upgrading to v7.8.1 of the Sentry JavaScript SDKs (#471 and #527):

- Minor internal changes due to API changes and deprecations
- Rewrite transports to use new functional API
- Simplify minidump submission since the underlying SDK now supports attachments

Other additions and fixes:

- feat: Add ability to explicitly control offline mode (#489)
- feat: Allow closing of SDK (#467)
- feat: Optionally attach screenshots (#510)
  - **Disabled by default - Screenshots may contain PII**
- fix: Ensure environment is overridden for minidumps (#497)
- fix: Pass correct event to beforeSend (#481)
- fix: Correctly parse mixed Chrome/node stack traces in the renderer (#509)
- fix: Check for absolute paths for preload scripts (#516)
- fix: Allow async `beforeSend` in offline transport (#514)

## 4.0.0-beta.1

Upgrading to v7 of the Sentry JavaScript SDKs (#471):

- Minor internal changes due to API changes and deprecations
- Rewrite transports to use new functional API
- Simplify minidump submission since the underlying SDK now supports attachments

Other additions and fixes:

- feat: Add ability to explicitly control offline mode (#489)
- feat: Allow closing of SDK (#467)
- feat: Optionally attach screenshots (#510)
  - **Disabled by default - Screenshots may contain PII**
- fix: Ensure environment is overridden for minidumps (#497)
- fix: Pass correct event to beforeSend (#481)
- fix: Correctly parse mixed Chrome/node stack traces in the renderer (#509)

## 3.0.7

- fix: export map and sideEffects (#464)
- fix: Don't capture window titles by default (#463)
- fix: Don't throw on HTTP errors (#458)
- fix: Throw error if main process code is loaded in renderer (#457)
- fix: Don't exit if preventDefault used in will-quit event (#451)

## 3.0.6

- fix: Update Sentry SDKs to `6.19.2`
- fix: Make `getSessions` and `ipcMode` on `ElectronMainOptions` optional (#448)
- fix: Webpack issue with `electron-react-boilerplate` (#446)

## 3.0.5

- fix: Limit retryDelay to avoid integer overflows in setTimeout (#441)

## 3.0.5

- fix: Issue where transport errors can prevent app exit

## 3.0.4

- fix: Use esModuleInterop for deepmerge (#432)
- fix: Lazily initialise IPC in renderer (#428)

## 3.0.3

- fix: Don't add empty breadcrumbs (#425)
- fix: Delete sdk metadata from event before sending (#424)
- fix: Improve error messages for incorrectly bundled code (#423)

## 3.0.2

- fix: Fix broken serialization of node transaction spans (#419)

## 3.0.1

- fix: Fixes a potential issue on macOS where the window URL is not accessible after crash (#417)

## 3.0.0

A large refactor and simplification of the SDK moving most of the functionality into integrations used with
`@sentry/browser` and `@sentry/node`.

- Session tracking data sent by default. See our
  [release health docs for more details](https://docs.sentry.io/product/releases/health/). You can opt out of this
  behaviour by setting `autoSessionTracking: false` during SDK initialization.
- Performance monitoring of renderer instances using the `BrowserTracing` integration from `@sentry/tracing`
- Preload script no longer required [for most scenarios](https://github.com/getsentry/sentry-electron/issues/376)
- Optional relative imports for main/renderer/preload entry points to help with bundlers
- Offline support for the default transport
- Additional device context (cpu, screen, memory, language details)
- Minidumps for GPU crashes

Major breaking changes:

- See [`MIGRATION.md`](./MIGRATION.md)

## 3.0.0-beta.4

- feat: Adds `ElectronOfflineNetTransport` and makes it the default transport
- feat: Adds `AdditionalContext` integration that includes additional device and enables it by default (#390)
- feat: Renames `ElectronEvents ` to `ElectronBreadcrumbs` and allows more complex configuration
- fix: Fixes bundling of preload code (#396)
- feat: Adds breadcrumbs and tracing for the Electron `net` module (#395)
- feat: Breadcrumbs and events for child processes (#398)
- feat: Capture minidumps for GPU crashes with `SentryMinidump` integration (#398)

## 3.0.0-beta.3

- fix: Enable CORS for custom protocol

## 3.0.0-beta.2

- fix: Correctly handle previously crashed/abnormal sessions (#379)
- feat: Remove the need for preload script in most cases by falling back to custom protocol (#377)
- fix: Fix issues with incorrect environment (#378)
- test: Refactor tests and examples into self contained apps (#373)
- fix: Fixed a number of issues with incorrect context (#373)

## 3.0.0-beta.1

Check out [the migration guide](https://github.com/getsentry/sentry-electron/issues/370).

New Features:

- Session tracking enabled by default
- Improved bundler support
- Browser Tracing compatible

Breaking changes:

- Preload script now required
- Native crashes now consider `sampleRate` and `beforeSend`
- Configuration through integrations rather than options

## 2.5.4

- fix: Improve compatibility with bundlers

## 2.5.3

- fix: Possible race condition with `initialScope` over IPC

## 2.5.2

- fix: Add `release` and `environment` to electron uploader `initialScope`

## 2.5.1

- feat: Context and breadcrumbs sent via Crashpad for native crashes in main process when `useCrashpadMinidumpUploader`
  enabled
- fix: Handle net response error event

## 2.5.0

- feat: Update to latest Sentry SDKs (6.7.1) (#332 + #342)
- fix: IPC breadcrumb serialization issue (#330)
- fix: Improve error text when `init` has not been called in the main process (#222)
- fix: Ensure `maxBreadcrumbs` is passed to `addBreadcrumb` to ensure number of breadcrumbs is limited
- fix: Stop capturing `app.remote-` events to breadcrumbs because they are too verbose
- fix: Delete Crashpad metadata file to fix errors (#341)
- feat: Add `initialScope` to `globalExtra` (#340)
- fix: Correctly handle Breakpad multipart dmp format (#343)

## 2.4.1

- fix: Missing scope updates from isolated renderer (#322)
- fix: Limit IPC serialization depth to 50 (#263)
- fix: Check for require with typeof (#319)

## 2.4.0

- feat: Add support for Electron 12

## 2.3.0

- feat: Support for `contextIsolation` (#280)

## 2.2.0

- feat: Do not start crash reporter in renderer (#290)

## 2.1.0

- feat: Compress minidump uploads (#286)

## 2.0.4

- fix: Remember stored scope & bump dependencies (#274)

## 2.0.3

- ref: Don't call `beforeSend` for internal minidump (#273)

## 2.0.2

- fix: Add guard for phantom event (#271)

## 2.0.1

- fix: The default version is now correctly sent with an `@` seperator e.g: `name@version` (#260)
- fix: Set `compress: true` for crash reporter (#260)

## 2.0.0

**Breaking Change**: This version uses the [envelope endpoint](https://develop.sentry.dev/sdk/envelopes/). If you are
using an on-premise installation it requires Sentry version `>= v20.6.0` to work. If you are using
[sentry.io](https://sentry.io) nothing will change and no action is needed.

- ref: Decrease bundle size by removing dependencies (#252)
- ref: Use envelope endpoint (#252)
- feat: Export NetTransport (#252)
- feat: Export `flush` & `close` (#252)
- feat: Bump `@sentry/*` `~5.21.1`
- feat: Bump `typescript` `3.9.7`

## v1.5.2

- fix: Cirular refs (#253)

## v1.5.1

- fix: Rate limit status check (#251)

## v1.5.0

- fix: Add `tslib` dependency
- feat: Bump `@sentry/*` `~5.19.1`
- feat: Provide `esm` build for better treeshakeability

## v1.4.0

- feat: Add rate limiting to net transport (#245)
- fix: Expose `browser` & `module` field in `package.json` for bundlers (#241)
- feat: Bump `@sentry/*` `~5.19.1`
- fix: Don't persist scope data across starts (#242)
- feat: New options `useCrashpadMinidumpUploader` and `useSentryMinidumpUploader` (#244)

## v1.4.0-beta.0

- fix: Expose `browser` & `module` field in `package.json` for bundlers (#241)

## v1.3.2

- fix: Create error object in case we cant detect it (#240)

## v1.3.1

- fix: Add test for electron.net module (#235)
- fix: getCrashesDirectory is documented as API now (#234)
- fix: check if contents is destroyed before hooking for breadcrumbs (#230)
- perf: dont double serialize IPC messages (#232)

## v1.3.0

- feat: Bump `@sentry/*` `~5.13.2`

## v1.2.1

- Add Support for Electron 8

## v1.2.0

- meta: Update dependencies
- fix: Fixed location for win-ca write path
- feat: Allow usage without remote module
- ref: Use electron-fetch again
- fix: Add try/catch for decode

## v1.1.0

- meta: Update dependencies
- feat: Support electron 7

## v1.1.0-beta.0

- meta: Update dependencies
- fix: Use crashpad logic for Electron >= v6 on Windows
- fix: Use node-fetch rather than electron-fetch
- feat: Use win-ca to load Windows root CA's to give same behaviour as electron-fetch
- meta: Use Sentry logger to trace some caught exceptions

## v1.0.0

A lot of internal changes making use of the latest `5.x` relesase of the Browser/Node SDK.

**Breaking**: We persist scope data to disk in case of a native crash. Since the internal scope data changed, existing
scope data is not compatible with the new format. When upgrading to `1.x.x`, existing scope data will be wiped on disk.
This only affects your app if the update occurs immediately after a crash, in which case this single event will not have
scope data attached.

- Feat: Bump `@sentry/*` `~5.7.1`

## v0.17.4

- meta: Empty release for latest npm tag

## v0.17.3

- Fix: Remove `webpack:/` part of base path in normalize

## v0.17.2

- Fix: Add `device.family` and `browser.name` context
- Fix: `undefined` event_id #171

## v0.17.1

- Fix electron-fetch dependency/ fixing windows crash reports #165

## v0.17.0

- Add new option to define the renderer name: `getRendererName?(contents: Electron.WebContents): string | undefined;`
- Fixed a bug where native crashes wouldn't be sent.
- Trim all whitespaces from release.

## v0.16.0

- Bump deps to use `@sentry/*` `4.6.2 || ~4.6.4`
- Escape base path (#153)
- Only show dialog if there are no uncaughtException handlers (#147)

## v0.15.0

- Bump deps to use `@sentry/*` `~4.5.0`
- Remove dynamic app name loading from package.json for release name. Release now only is the version number of the app.

## v0.14.0

- Bump deps to use `@sentry/*` `~4.3.4`
- Fixed #139

## v0.13.0

- Bump deps to use `@sentry/*` `~4.2.3`
- Fixed #131
- Fixed #132

## v0.12.1

- Bump deps to use `@sentry/utils` `~4.1.1`
- Bump deps to use `@sentry/types` `~4.1.0`

## v0.12.0

- Bump deps to use `@sentry/*` `~4.1.1`
- Move `normalizeEvent` to `prepareEvent`
- Fix `unresponsive` electron event

## v0.11.0

- Expose `showReportDialog`

**Breaking Changes**:

- Removed `getCurrentFrontend()` function, you can achieve the same with `getCurrentHub().getClient()`

## v0.10.1

- Fix exports, `withScope` is now available

## v0.10.0

- Updated deps to use `@sentry/*` `^4.0.0`

## v0.9.0

- Updated deps to use `@sentry/*` `4.0.0-rc.1`
- Fixed #109
- Fixes #106
- Fixes #94
- `captureMessage` now accepts `level` as a second parameter.

## v0.8.1

- Updated deps to use `@sentry/*` `4.0.0-beta.12`

## v0.8.0

- Updated deps to use `@sentry/*` `4.0.0-beta.11`
- Send new SDK identifier `sentry.javascript.electron`
- Expose `getIntegrations()` to retrieve all Integrations

## v0.7.0

**Breaking Changes**:

- We no longer exit your app by default. Before `0.7.0` we would call `process.exit(1)` after we caught and uncaught
  error. As of version `0.7.0` we no longer change electrons default behavior which is showing a dialog with the error
  and keep the app alive. If you want to exit the app or do something else if a global uncaught error happens you have
  to set the `onFatalError` option in init like (we will send the error to Sentry before this is called):

  ```javascript
  init({
    dsn: 'DSN',
    onFatalError: (error) => {
      // I really want to crash
      process.exit(1);
    },
  });
  ```

## v0.6.0

**Breaking Changes**:

- We removed `set___Context` functions, now you can configure the context with:

```
Sentry.configureScope(scope => {
  scope.setExtra('battery', 0.7);
  scope.setTag('user_mode', 'admin');
  scope.setUser({ id: '4711' });
  // scope.clear();
});
```

## v0.5.5

- Add official support for sandbox mode (#84)
- Fix Webpack use and add instructions to documentation (#84)
- Fix detection of Linux distributions (#80)

## v0.5.4

- Support Windows proxy configuration (#76)
- Invoke `shouldSend`, `beforeSend` and `afterSend` for native crashes (#78)
- Improve the SDK structure and reduce load times in renderers (#78)

## v0.5.3

- Add breadcrumbs for renderer crashes (#71)

## v0.5.2

- Fix a startup error in Electron 1.7 and earlier (#66)
- Disable native crash handling in MAS builds (#67)

## v0.5.1

- Added default values for `release` and `environment`
- Added an `event_type` tag to distinguish native from javascript errors
- Send runtime information along with events: Electron, Chrome and Node versions
- Send app meta data, such as the application name and version

## v0.5.0

**Breaking Changes**:

- All functions like `captureException` are now direct named exports
- Most functions are now sync, and the async ones take a callback parameter
- The SDK is now initialized via `init()` (was `create` before)

See the readme for full usage instructions, as well as the
[@sentry/next tracking issue](https://github.com/getsentry/raven-js/issues/1281) for details on this change.

**Other Changes**:

- Set the default number of breadcrumbs to `30`
- Fix an issue with paths containing spaces

## v0.4.2

- Fix adding breadcrumbs in the renderer process
- Fix setting context in the renderer process
- Fix a crash during startup when trying to load breadcrumbs
- Handle `onFatalError` correctly

## v0.4.1

- Support for JavaScript errors and native crashes (Electron `CrashReporter`)
- Record breadcrumbs and context information across renderers and the main process
- Device and event information is included in every event
- Buffer crash reports and events as long as the device is offline
