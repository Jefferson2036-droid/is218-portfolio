import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.CHECK_PORT || 4173);

export default defineConfig({
  testDir: "./tests",
  timeout: 60000,
  fullyParallel: false,
  workers: 1,
  reporter: [["list"]],
  use: {
    baseURL: `http://127.0.0.1:${PORT}`,
    trace: "off",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "node tests/serve-export.mjs",
    url: `http://127.0.0.1:${PORT}/is218-portfolio/site/`,
    reuseExistingServer: !process.env.CI,
    timeout: 15000,
  },
});
