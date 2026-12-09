import config from '../playwright.config';

export default {
  ...config,
  testDir: '../tests',
  outputDir: './privacy-redesign',
  webServer: undefined,
  use: {...config.use, baseURL: 'http://localhost:3000', channel: 'msedge'},
};
