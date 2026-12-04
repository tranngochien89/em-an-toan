import {defineConfig,devices} from '@playwright/test';
const isExport=process.env.EAT_TEST_EXPORT==='1';
const base=isExport?(process.env.EAT_BASE_PATH||''):'';
const devPort=process.env.EAT_TEST_PORT||'3000';
const url=(isExport?'http://127.0.0.1:3002':`http://127.0.0.1:${devPort}`)+base+'/';
export default defineConfig({
 testDir:'./tests/e2e',fullyParallel:true,retries:process.env.CI?1:0,
 use:{baseURL:url,trace:'retain-on-failure',screenshot:'only-on-failure'},
 projects:[{name:'desktop',use:{...devices['Desktop Chrome']}},{name:'mobile',use:{...devices['iPhone 13'],defaultBrowserType:'chromium'}}],
 webServer:{command:isExport?'node scripts/serve-export.mjs':`npm run content:build && npm run dev -w @eat/web -- --hostname 127.0.0.1 --port ${devPort}`,url,reuseExistingServer:!isExport&&!process.env.CI,timeout:120000}
});
