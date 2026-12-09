# V12.1 verification

## Passed in Chrome on Windows

- Served the supplied V12 ZIP under a GitHub Pages-style project subpath. Updated the same origin in place, observed the service worker switch and old cache removal, then verified the seeded V12 profile bytes were unchanged.
- Passed all 14 isolated gameplay diagnostics covering requisitions, OOMA-to-AMSRR transfer, partial receipt, cancellation, CANN replacement, character creation, career progression, E-5 and E-6 scoring and review, the local portal, rank recognition and publication download controls.
- Opened the 16-entry catalog, rendered the original NAVEDTRA 15004C in the game, navigated pages, bookmarked a page, and cached the PDF for offline use.
- Disabled networking in the browser, reloaded the game, restored the sailor, reopened the original PDF at the saved page and revisited the bookmark. Completed all five linked aviation assignment steps offline and exported the resulting save.
- Opened the revamped creator from the main menu offline. Verified that changes visibly redraw the portrait, leaving without saving discards the draft, and saved face and hair settings survive a reload.
- Captured zero uncaught JavaScript errors during the browser verification.
- Checked ZIP integrity and byte-for-byte preservation of each bundled PDF against its uploaded source.

## Limitations

- Browser checks used desktop Chrome with a phone-sized viewport. Physical iPhone and iPad Safari, Home Screen installation and live GitHub Pages deployment remain unverified.
- Narration uses the Web Speech API. Audible playback, installed voices and offline speech depend on the device. Narration starts from the current page and pauses when a page has no extractable text. Text search works on selectable text. Highlighting appears in the spoken-passage caption. The original PDF stays visible on the same reader screen.
- The offline shell installs after a successful first online load. Each original PDF requires its own offline save or local import. Browsers can limit or evict stored data.
- Supabase client configuration and database setup ship with the release. A live Supabase project was unavailable for sign-in, email, cross-device sync and authorization testing.
- Career expansion reaches 36 graded worksheets across 16 chapters, plus the five-step connected aviation assignment. The larger 320-mission campaign remains incomplete.
- The creator uses customizable illustrated 2D portraits. Photorealistic assets, playable officer and warrant officer tracks, and a complete uniform-art review remain incomplete.
- The E-4, E-5 and E-6 practice paths use a legacy card bank filtered by grade focus. Exact PDF page links are limited to cards associated with bundled originals. The mixed practice bank and inherited page mappings have not been comprehensively verified against the official bibliography and source pages.


## Uniform creator revision

- Verified all 12 cards and their reference art loaded offline. Verified that selecting a playable uniform redraws the live portrait, reference-only choices cannot be saved, and the uniform, starting rank, command and duty station survive a reload.

## Cinematic character update

- Verified that the packaged portrait asset loads offline. Checked that changing a cinematic face preset selects a different face, changing lighting alters the rendered portrait, and saved portrait settings survive a reload.
- Verified that individual illustrated settings remain available and that uniforms still update the cinematic preview.

## Creator template merge

- Verified local template artwork, navigation markup, visible preset and skin selectors, glasses selection, rank and uniform controls, and save and restore with networking disabled in Chrome. Inspected the 1672-pixel desktop layout and a phone-width creator viewport.

## Template-matched sailor portraits

- Tested the packaged game offline. Verified that both Template face choices use the original source artwork in NWU Type III, the alternate outfits render the matching portrait asset, and the selected identity and portrait style save and restore.

- Verified the local Navy cover emblem and separate LS keys artwork in the offline creator.

## Headgear and rating mark

- Tested E-3 through E-7 cover changes offline, including the E-4 NWU chest tab, the E-5 garrison device and collar devices, Chief combination and garrison covers, officer garrison and combination references, and the dress sleeve LS rating device.

- Verified both revised Navy Service Uniform portraits, their offline loading, the E-5 cover and two collar devices, and the plain E-3 cover.

- Verified one, two, and three chevrons at E-4, E-5, and E-6 offline, including separate inward-facing collar devices and the visible silver cover pin.

## UCMJ references and story integration

- Verified the three UCMJ originals against the supplied file hashes and checked title pages, page counts and links to Joint Service Committee versions. Tested rendering and offline saves for all three in Chrome.
- Checked references on all 16 story chapters and 36 assignments, the legacy continuous story and the aviation turnover. Opened an Article 107 citation at PDF page 38 while offline and confirmed the unsubmitted worksheet stayed open.

## LS Academy crest verification

- Checked the new masthead at desktop and phone width. Verified that the crest loads offline in all 16 chapter headings and 36 assignment briefings. Completed all four assignments in the first chapter and verified the completion reveal, plus the aviation turnover reveal. Verified that Reduced Motion disables the crest entrance animation.

- Verified the fleet panorama in the extracted ZIP at desktop and phone width and confirmed the asset decodes offline.
