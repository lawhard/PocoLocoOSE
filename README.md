# The Supply Room · Poco Loco Ranch

[Catalog](https://lawhard.github.io/PocoLocoOSE/) · [Sample order](https://lawhard.github.io/PocoLocoOSE/#sample) · [Guest kits](https://lawhard.github.io/PocoLocoOSE/#kits) · [Photo index](https://lawhard.github.io/PocoLocoOSE/photos.html)

The December 13, 2026 catalog covers 43 item types and 93 listings from 61 suppliers. 52 of those supplier domains did not appear in the previous dashboard. Review the product page before ordering. Amounts are USD merchandise estimates and exclude taxes, shipping and in-house finishing.

## Maintaining the catalog

The site runs as static HTML, CSS and JavaScript on GitHub Pages. No build or API key is needed. Edit `catalog.js` to change listings. Keep product IDs stable for bookmarks and order lists. Edit the `plans` list in `ranch.js` when changing a product referenced by a kit. Replace or retire a product when its sale terms or branding surface no longer match.

Each listing stores the price of one sale unit, units in that pack, minimum count of packs and any selected volume breaks. For example, four 6-packs at $31.99 come to $127.96. The displayed $5.33 per hanger is rounded for comparison only. In the order list a user enters the number of pieces needed, including for sets sold together as one product. Exported rows include sale units, quantities, specifications, seal placement and seller links.

The Texas filter includes both Texas suppliers and Texas-made items from other retailers. An example logo in a supplier photo is replaced with the ranch artwork for the selected customization option. Buyer notes distinguish samples, blanks, plain finishes and options requiring an upload. Prices and availability can change. Bookmarks, order quantities and budget are stored only in the current browser.

The ranch logo and illustrations come from Poco Loco Ranch. Product photos are served from assets/supply or assets/img. For the 87 photos added in this release, sourceImage keeps the original seller, maker or retailer photo link as a fallback. Always match a replacement to the product and finish before publishing. The original June/July build and the prior standalone version remain in Git history at dd5ab2c57ef834b56f9f401eea669db6ff7ad0d3. The previous generator and exported JSON do not drive this application. Do not run the old build script over this edition.
