import { test, expect, chromium } from '@playwright/test';

test("launch browsers", async()=>{
  const browser =   await chromium.launch();
  const context= await browser.newContext();
   const page = await context.newPage();
   await page.goto("https://playwright.dev/")
   await page.waitForTimeout(2000)

})