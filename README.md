# DukaSmart

DukaSmart is a simple shop-management app for one business owner. It uses plain HTML, CSS, and JavaScript. It has no login, online database, paid services, subscription, or real AI.

## Installable app files

The Progressive Web App uses:

- `manifest.webmanifest` for the app name, standalone display, and icons.
- `service-worker.js` to cache the app shell for later use when internet is weak or unavailable.
- The existing files in `assets/icons/` for the brand logo and app icons. Keep their filenames and folder paths unchanged.

The app must be opened from `localhost` or a secure HTTPS web address for installation and offline caching. Opening `index.html` directly as a file is still useful for basic checks, but browsers do not allow PWA installation or service workers from a `file://` address.

## Test DukaSmart on a phone

1. Publish the static app files to an HTTPS static web host. Keep `index.html`, `styles.css`, `script.js`, `manifest.webmanifest`, `service-worker.js`, and the `assets/icons/` folder together in their existing paths. No database or app account is needed.
2. Open the HTTPS address on the phone and load it once while online. This lets the service worker cache the app files.
3. On Android, use **Install DukaSmart** if it appears, or open the browser menu and choose **Install app** / **Add to Home screen**.
4. On iPhone, open the address in Safari, tap **Share**, then choose **Add to Home Screen**.
5. Launch it from the new home-screen icon. To check offline support, first load it online, close it, turn on airplane mode, and open the installed app again.

## Data and backups

Business data stays in browser storage on that device; the service worker caches only the app files. Data does not sync between devices. Use **Dashboard → Download Backup** to save a JSON copy. Clearing browser data can remove local records, so keep backups somewhere safe.

Existing browser storage keys and backup data were kept so current shop records remain available. Sections outside the first-version shop menu remain hidden rather than being erased.

## Existing shop features

- Dashboard: today's sales, cashbook balance, estimated profit, and low-stock products.
- Inventory: add, edit, search, and delete products; stock cannot be sold below zero.
- Sales: record paid sales, save the sale-time selling and cost prices, and reduce stock.
- Cashbook: see sale receipts automatically and record shop expenses.
- Profit: review sales revenue, product costs, expenses, and estimated profit by date range.
- English / Kiswahili language switch.
- Download and restore app-data backups.
