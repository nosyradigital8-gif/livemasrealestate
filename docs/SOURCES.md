# Livemas preview: verified source notes

Research performed 6 December 2026. The site uses only the first-party facts below plus the supplied project brief. No bathrooms, exact street address, exact house coordinates, additional property listings, statistics, testimonials, or team names are invented.

## Official Livemas sources

- Homepage: https://livemasproperties.com/ — featured 4-bedroom Old Krapa listing, price GH₵550,000, four bedrooms, services and navigation.
- Property detail: https://livemasproperties.com/property/4-bedroom-house-for-sale-at-old-krapa/ — GH₵550,000 negotiable; four bedrooms; two single-room self-contained extensions; land size 120×100 (unit not specified); comfortable living areas; secure and peaceful environment; location Old Krapa, Ejisu, Ashanti Region. No exact street address, plot pin, or bathroom count appeared on the extracted property page.
- About: https://livemasproperties.com/about-us/ — LREC commenced operation in 2022 and LivemasLink traded as an estate agent since 2020; the mission and vision on the About page are reproduced verbatim in the site data.
- Featured listings: https://livemasproperties.com/es_label/featured/ — site showed three listings at research time, but the brief asks us to feature Old Krapa and the other pages were not used in this preview data.

## Area map

- Krapa village record: https://mapcarta.com/N6037787394 — identifies Krapa as a village near Ejisu and lists OpenStreetMap node `6037787394`, latitude `6.72149`, longitude `-1.47924`.
- OpenStreetMap node: https://www.openstreetmap.org/node/6037787394 — used only for a neighbourhood-level map marker. It is not the advertised house’s exact plot coordinate. The site explicitly discloses this limitation beside the map.

## Image assets

- Original logo supplied in the repository: `logo-livemass.jpg`. A new transparent PNG was derived locally at `public/images/livemas-logo-transparent.png`; the source JPG is retained but is not used in the UI.
- Existing local property photo in the repository: `client/public/featured-old-krapa.jpg`, copied to `public/images/old-krapa-exterior.jpg` for the replacement app. Its filename identifies it as the Old Krapa feature image, but the image could not be independently matched against the official page download; confirm provenance before public production use.
- The official property page HTML links two additional image URLs under `/wp-content/uploads/2024/07/`, but direct file downloads timed out from the build environment. The implementation therefore does not substitute unrelated property images.

## Accuracy limitations

The listing provides an area but no street address or coordinates for the actual home. The map pin is explicitly approximate at village level. The preview uses browser-local storage for demo portals; it is not connected to a production database or authentication service.

## Additional listings added in PR #5

The official featured page listed the Sokoban–Aboabo land and Ahenema Kokoben mansion alongside the Old Krapa home at research time: https://livemasproperties.com/es_label/featured/. The individual source pages used for the listing details are:

- Sokoban–Aboabo land: https://livemasproperties.com/property/lands-for-sale-at-sokoban-aboabo/ — GH₵80,000 per plot; source describes a three-minute drive from the main road and a secure, peaceful environment. The source page does not specify plot dimensions.
- Ahenema Kokoben mansion: https://livemasproperties.com/property/6-bedroom-mansion-for-sale-at-ahenema-kokoben/ — GH₵1,500,000; six bedrooms and six bathrooms; 100×100 plot-size notation with no unit specified; finishes and setting are reproduced as the source describes them.
- Uncompleted Santasi–Apire house: https://livemasproperties.com/property/uncompleted-5-bedroom-house-for-sale-at-santasi-apire/ — GH₵450,000 negotiable; five bedrooms, three washrooms; listed materials are two trips of sand, two trips of stone, and 15,000 blocks. The official page dates its entry to roughly two years before research, so confirm availability and construction status.
- Obeyiyie, Amasaman land: https://livemasproperties.com/property/land-for-sale-at-obeyiyie-amasaman/ — GH₵1,000,000; described as one acre/four plots and 28,000 square feet, walled and gated, with a Land Title Certificate stated as available. The detail page labels it Active. It also states both one acre/four plots and 28,000 square feet; those stated measurements should be reconciled against the survey before proceeding. The customer should independently verify current status and documents.

All listing detail pages are dated as added roughly two years before the 6 December 2026 research date, except that only the Amasaman detail page exposes an Active status label. The implementation therefore asks visitors to confirm current availability, price and details directly with Livemas instead of promising that a listing is still available.

The official pages contain their own photos, but requests from this environment to the site's image host returned HTTP 403. This preview does not copy those image files or substitute stock imagery. Property cards and detail pages clearly state when a preview photo is unavailable and direct visitors to ask Livemas for the latest images.

## Approximate map-locality sources

These sources supply neighbourhood-level coordinates only. None locates the actual parcel, and the interface explicitly discloses that limitation.

- Sokoban suburb: https://mapcarta.com/N11645466590 — OpenStreetMap locality node, approximately 6.627959, -1.618578.
- Kokoben village: https://gh.geoview.info/kokoben,2174991430n — OpenStreetMap locality node, approximately 6.612830, -1.718407, used as the nearby locality marker for Ahenema Kokoben.
- Santasi suburb: https://mapcarta.com/N7465162019 — OpenStreetMap locality node, approximately 6.655199, -1.646995, used for the Santasi–Apire area marker.
- Amasaman town: https://mapcarta.com/16955298 — OpenStreetMap locality node, approximately 5.703291, -0.299065, used for the Obeyiyie–Amasaman area marker.
