import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './test',
  webServer: {
    command: 'pnpm exec vite preview --host 127.0.0.1 --port 4173 --strictPort',
    url: 'http://127.0.0.1:4173',
  },
  use: {
    ...devices['Pixel 7'],
    baseURL: 'http://127.0.0.1:4173',
    channel: 'chromium',
  },
})
