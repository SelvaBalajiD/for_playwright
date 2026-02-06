import { test, expect } from '@playwright/test';
import path from 'path';

test('excelDownUp', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');

  const downloadPromise = page.waitForEvent('download');
  await page.locator('#downloadButton').click();

  const download = await downloadPromise; 

  const filePath = path.join(__dirname, 'downloads', download.suggestedFilename());
  await download.saveAs(filePath);

  console.log('File saved at:', filePath);

  await page.locator('#fileinput').setInputFiles(filePath);

  
});