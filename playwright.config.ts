import {defineConfig} from '@playwright/test';

export default defineConfig({
  testDir:'./tests',
  use:{baseURL:'http://localhost:3100',reducedMotion:'reduce'},
  webServer:{command:'npm run dev -- --port 3100',url:'http://localhost:3100/en',timeout:120000,reuseExistingServer:true}
});