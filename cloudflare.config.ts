import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mrh-is",
    compatibilityDate: "2026-12-01",
    // The live check runs against the workers.dev address, so keep it on even
    // once mrh.is points here.
    workersDev: true,
  },
});
