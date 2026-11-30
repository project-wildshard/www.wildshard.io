import { fileURLToPath } from 'node:url'

import { defineConfig, devices } from '@playwright/test'

import { KEYCHAIN_ARGS } from '../scripts/.kit/chromium-keychain.mjs'

import type { PlaywrightTestConfig } from '@playwright/test'

// A port apart from the default 4404, so e2e runs beside a live `www.wildshard.io serve`.
const E2E_PORT = 4504
const BASE_URL = `http://127.0.0.1:${String(E2E_PORT)}`
// The new site (meta site-redo SR5), built and served by Vite's preview; its specs sit in site-next/ and run at the
// desktop width the design was drawn at and at Jake's phone (iPhone 17 Pro, 402 wide).
const NEXT_PORT = 4505
const NEXT_URL = `http://127.0.0.1:${String(NEXT_PORT)}`
const NEXT_SPECS = 'site-next/**'
const DESKTOP = { width: 1440, height: 900 }
const PHONE = { width: 402, height: 874 }

const config: PlaywrightTestConfig = defineConfig({
  testDir: '.',
  // Beside this config, not in the cwd (the repo root).
  outputDir: fileURLToPath(new URL('test-results', import.meta.url)),
  forbidOnly: process.env['CI'] !== undefined,
  reporter: process.env['CI'] === undefined ? 'list' : 'github',
  use: { baseURL: BASE_URL, trace: 'retain-on-failure' },
  projects: [
    {
      name: 'chromium',
      testIgnore: NEXT_SPECS,
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: { args: [...KEYCHAIN_ARGS] },
      },
    },
    {
      name: 'site-next-1440',
      testMatch: NEXT_SPECS,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: NEXT_URL,
        viewport: DESKTOP,
        launchOptions: { args: [...KEYCHAIN_ARGS] },
      },
    },
    {
      name: 'site-next-402',
      testMatch: NEXT_SPECS,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: NEXT_URL,
        viewport: PHONE,
        isMobile: true,
        hasTouch: true,
        launchOptions: { args: [...KEYCHAIN_ARGS] },
      },
    },
  ],
  webServer: [
    {
      command: `pnpm build && node src/cli/main.ts serve --port ${String(E2E_PORT)}`,
      // The package root (the repo root), where package.json lives.
      cwd: fileURLToPath(new URL('../..', import.meta.url)),
      url: `${BASE_URL}/api/health`,
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      command: `pnpm site:build:next && pnpm exec vite preview --config src/site-next/vite.config.ts --host 127.0.0.1 --port ${String(NEXT_PORT)} --strictPort`,
      cwd: fileURLToPath(new URL('../..', import.meta.url)),
      url: NEXT_URL,
      reuseExistingServer: false,
      timeout: 120_000,
    },
  ],
})

export default config
