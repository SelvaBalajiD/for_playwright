// @ts-check
import {defineConfig, devices } from '@playwright/test';


/**
 * @see https://playwright.dev/docs/test-configuration
 */
//export default defineConfig

const config = {
  testDir: './tests',
  timeout: 30000,
  expect: {
    timeout: 5000
  },
  reporter: 'html',
  use: {
    browserName:'chromium',
    headless: false,
    trace: 'on',//on/off
  },

};

module.exports=config
