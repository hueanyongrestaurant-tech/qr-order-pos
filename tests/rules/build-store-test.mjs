// bundle test ที่ใช้โค้ดจริงใน src/ (stockStore, prep, menuOptions, utils) และ scripts/options-migration ให้รันกับ emulator ได้
// (สลับ src/lib/firebase → shim และให้ firebase/* มาจาก node_modules ของโฟลเดอร์นี้ = instance เดียวกับ test env)
import { build } from "../../node_modules/esbuild/lib/main.js";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
await build({
  entryPoints: ["stockStore.test.mjs", "prepStock.test.mjs", "paidOrdersCache.test.mjs", "orderPhotosMigration.test.mjs", "statsInsights.test.mjs", "menuOptions.test.mjs", "optionsMigration.test.mjs", "tableView.test.mjs", "printLayout.test.mjs", "serveTimes.test.mjs", "menuAlerts.test.mjs", "splitBill.test.mjs", "statsPeriods.test.mjs", "closeTables.test.mjs", "dailyStats.test.mjs", "printRouting.test.mjs", "printRoutingStore.test.mjs", "tableGroups.test.mjs", "tableLinks.test.mjs", "roles.test.mjs", "printerList.test.mjs", "floorPlan.test.mjs", "reservations.test.mjs", "stockReturn.test.mjs", "menuPhotos.test.mjs", "menuThumbs.test.mjs", "photoOriginals.test.mjs", "storageOriginals.test.mjs", "menuSearch.test.mjs"].map((f) => path.join(here, f)),
  outdir: path.join(here, "out"),
  outExtension: { ".js": ".mjs" },
  bundle: true,
  platform: "node",
  format: "esm",
  logLevel: "warning",
  external: ["@firebase/rules-unit-testing", "firebase", "firebase/*", "sharp"],
  plugins: [{
    name: "test-shims",
    setup(b) {
      b.onResolve({ filter: /lib\/firebase$/ }, () => ({ path: path.join(here, "shim", "firebase.mjs") }));
      b.onResolve({ filter: /shim\/firebase\.mjs$/ }, () => ({ path: path.join(here, "shim", "firebase.mjs") }));
    },
  }],
});
