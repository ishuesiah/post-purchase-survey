// Polaris web components script, pinned to 1.x.
//
// @shopify/shopify-app-react-router 4.x loads Polaris 2.x by default, which
// restyles the embedded admin UI (Admin Next theme). The library upgrade was a
// security patch, so the UI is kept on 1.x until someone reviews it on 2.x.
// To move to 2.x: delete this constant and its three usages (AppProvider in
// routes/app.jsx, shopifyApp in shopify.server.js, the script tag in
// routes/auth.login/route.jsx). The script tag and the preload header must
// always use the same URL.
export const POLARIS_URL = "https://cdn.shopify.com/shopifycloud/polaris-1.js";
