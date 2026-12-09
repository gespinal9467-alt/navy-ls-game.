# LS Academy RPG V12 · Career & Immersion Edition

## Update

Extract the ZIP and publish its contents at the root of the existing GitHub Pages project. Keep the existing site origin and browser profile for access to the same browser saves. Reopen the site after the deployment to let the V12 service worker take control. The Developer Diagnostics Center identifies the installed version and can export its results.

The uploaded archive was unavailable to this chat. The build uses commit 6cfcaf8 of the existing public repository, confirmed as V11.2 by its diagnostics, service worker, and passing baseline functional suite.

## Feature status

| Feature | Status |
| --- | --- |
| Personnel portal and crossed keys | The fleet-themed local-profile portal resumes the existing sailor or opens customization. A new crossed-keys emblem appears on the portal and home banner. |
| Character creator | Live shaded 2D preview, male and female presets, face shape, eye and skin color, hair, facial hair, uniform and starting paygrade. Edits commit with Save sailor. Photorealistic and 3D models are outstanding. |
| Enlisted and officer insignia | Illustrated E-1 through E-9 and O-1 through O-10 recognition gallery. Warrant ranks and official device artwork are outside this release. |
| Career story | Added a watch briefing to each of the 24 existing assignments across 10 chapters. Kept chapter order and completion identifiers. |
| Interactive forms and aviation | Ten scenarios validate fictional document, material, quantity, and disposition. Aviation scenarios cover requests, partial receipts, cancellation, CANN replacement, OOMA turnover and AMSRR reconciliation. Worksheets award campaign credit. OOMA and AMSRR transactions are performed in the existing simulators. Fourteen assignments retain the baseline worksheet. |
| Public publication downloads | Four bundled publications have direct, labeled download controls and offline caching. Local PDF import and the publication reader are retained. |
| E-5 and E-6 study | Separate grade entry points, missed-question review and retakes, and source-chapter navigation where the existing card has a mapping. Existing timed exams and saved-result keys are retained. Bibliography coverage and inherited question mappings have not been independently validated. |
| Online authentication and player-to-player sharing | Backend-dependent and unimplemented. |
| iPhone and live deployment | Offline behavior verified in Windows Chrome on a GitHub Pages-style project path. Physical iPhone Safari and the live V12 deployment remain unverified. |

## Verification

Windows Chrome ran the V11.2 baseline and then updated the same local site path to V12. The 10 original diagnostics passed both before and after the upgrade. Four V12 diagnostics passed. The test compared normalized saves byte-for-byte across the upgrade and compared them again after the isolated diagnostics. It confirmed the old service worker cache was replaced, checked the four downloadable file payloads, and reloaded the career screen, opened an aviation worksheet and downloaded a publication with the game server unavailable. No uncaught script errors were recorded in the final run.

### Browser check results

- PASS · Baseline V11.2 loaded
- PASS · V11.2 offline cache activated
- PASS · V11.2 OOMA create requisition
- PASS · V11.2 OOMA to AMSRR transfer
- PASS · V11.2 Partial receipt
- PASS · V11.2 CANN replacement
- PASS · V11.2 Cancellation
- PASS · V11.2 Character creation
- PASS · V11.2 Career worksheet progression
- PASS · V11.2 E5 exam scoring and save
- PASS · V11.2 E6 exam scoring and save
- PASS · V11.2 Publication download controls
- PASS · V12 loaded under GitHub Pages project subpath
- PASS · Upgrade retained all baseline-normalized save keys byte-for-byte
- PASS · Legacy profile name and XP restored
- PASS · OOMA create requisition
- PASS · OOMA to AMSRR transfer
- PASS · Partial receipt
- PASS · CANN replacement
- PASS · Cancellation
- PASS · Character creation
- PASS · Career worksheet progression
- PASS · E5 exam scoring and save
- PASS · E6 exam scoring and save
- PASS · Publication download controls
- PASS · Local personnel portal
- PASS · Enlisted and officer insignia
- PASS · Aviation worksheet validates answers and preserves campaign IDs
- PASS · E-5 and E-6 review use independent saved results
- PASS · Isolated diagnostics left the seeded saves untouched
- PASS · Themed portal shows the existing local identity
- PASS · All four publication links return original file types
- PASS · V12 assets and all downloads precached
- PASS · Offline reload boots V12 and restores the sailor
- PASS · Legacy aviation campaign completion displays offline
- PASS · Interactive aviation worksheet opens offline
- PASS · Offline publication download served by game service worker
