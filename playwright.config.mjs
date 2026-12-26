import { defineConfig, devices } from '@playwright/test';

// Runs the smoke + accessibility tests against a production build.
// Locally: npm run build && npm test   (CI does the same, see .github/workflows/quality.yml)
export default defineConfig({
    testDir: './tests',
    timeout: 30_000,
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? [['github'], ['list']] : 'list',
    // Reduced motion: the site skips its fade-ins, so checks never catch text mid-animation
    use: { baseURL: 'http://localhost:3123', reducedMotion: 'reduce' },
    webServer: {
        command: 'npx next start -p 3123',
        url: 'http://localhost:3123',
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
    },
    projects: [
        { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
        { name: 'phone', use: { ...devices['Pixel 7'] } },
    ],
});
