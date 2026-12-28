import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "mrh-is",
    compatibilityDate: "2026-12-01",
    domains: ["mrh.is"],
    // The live check runs against the workers.dev address. Setting `domains`
    // turns that address off unless this is explicit.
    workersDev: true,
  },
});
