import { defineConfig } from "@playwright/test";
export default defineConfig({
  testMatch: "**/portfolio.spec.ts",
  workers: 1,
  timeout: 60000,
  use: {
    baseURL: process.env.PORTFOLIO_URL || "http://127.0.0.1:4173",
    colorScheme: "dark",
    reducedMotion: "reduce",
    launchOptions: {
      executablePath: process.env.PORTFOLIO_BROWSER || undefined,
    },
  },
  webServer: process.env.PORTFOLIO_URL
    ? undefined
    : {
        command: "npm run preview -- --host 127.0.0.1",
        url: "http://127.0.0.1:4173",
        reuseExistingServer: true,
      },
});
