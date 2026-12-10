import {expect, test} from '@playwright/test';

const clarityTag = 'https://www.clarity.ms/tag/zqkd2zlkuo';
const grant = ['consentv2', {ad_Storage: 'denied', analytics_Storage: 'granted'}];

test('top-bar privacy settings control Clarity across pages and tabs', async ({page, context}) => {
  let requests = 0;
  await context.route(clarityTag, async route => {
    requests++;
    await route.fulfill({
      contentType: 'application/javascript',
      body: `
        window.clarityCommands = window.clarity.q.slice();
        window.clarity = (...args) => window.clarityCommands.push(args);
      `,
    });
  });

  await page.setViewportSize({width: 1440, height: 900});
  await page.goto('/en');
  await expect(page.getByRole('dialog')).toBeHidden();
  const topNav = page.getByRole('banner').getByRole('navigation');
  const privacyTrigger = topNav.getByRole('button', {name: 'Privacy', exact: true});
  await expect(topNav.locator(':scope > :is(a, button)').last()).toHaveText('Privacy');
  await privacyTrigger.click();
  const dialog = page.getByRole('dialog', {name: 'Privacy settings'});
  await expect(dialog.getByRole('status')).toHaveText('Analytics is off.');
  await dialog.getByRole('button', {name: 'Disable analytics'}).click();
  expect(requests).toBe(0);
  await expect(page.locator('#microsoft-clarity')).toHaveCount(0);
  await expect(page.locator('.contact-form')).toHaveAttribute('data-clarity-mask', 'true');

  await dialog.getByRole('button', {name: 'Allow analytics'}).click();
  await expect(dialog.getByRole('status')).toHaveText('Analytics is on.');
  await expect.poll(() => page.evaluate(() => Reflect.get(window, 'clarityCommands'))).toEqual([grant]);
  const closeIcon = dialog.getByRole('button', {name: 'Close'});
  await expect(closeIcon.locator('svg')).toBeVisible();
  await expect(closeIcon).toHaveText('');
  const englishDialogBox = (await dialog.boundingBox())!;
  expect((await closeIcon.boundingBox())!.x).toBeGreaterThan(englishDialogBox.x + englishDialogBox.width / 2);
  await closeIcon.click();
  await page.getByRole('link', {name: 'Lyndom | ERP System with Store, Management, and Client Portals'}).click();
  await expect(page).toHaveURL(/\/en\/projects\/lyndom$/);
  await expect(page.locator('#microsoft-clarity')).toHaveCount(1);
  expect(requests).toBe(1);

  const mobile = await context.newPage();
  await mobile.setViewportSize({width: 360, height: 800});
  await mobile.goto('/fa/projects/lyndom');
  await expect.poll(() => mobile.evaluate(() => Reflect.get(window, 'clarityCommands'))).toEqual([grant]);
  expect(requests).toBe(2);
  const mobileTrigger = mobile.getByRole('banner').getByRole('button', {name: 'حریم خصوصی', exact: true});
  const mobileDialog = mobile.getByRole('dialog', {name: 'تنظیمات حریم خصوصی'});
  await mobileTrigger.click();
  await expect(mobileDialog.getByRole('status')).toHaveText('تحلیل بازدید فعال است.');
  const persianDialogBox = (await mobileDialog.boundingBox())!;
  expect((await mobileDialog.getByRole('button', {name: 'بستن'}).boundingBox())!.x)
    .toBeGreaterThan(persianDialogBox.x + persianDialogBox.width / 2);
  await Promise.all([
    page.waitForEvent('load'),
    mobile.waitForEvent('load'),
    mobileDialog.getByRole('button', {name: 'غیرفعال‌کردن تحلیل بازدید'}).click(),
  ]);
  await expect(page.locator('#microsoft-clarity')).toHaveCount(0);
  await expect(mobile.locator('#microsoft-clarity')).toHaveCount(0);
  await mobileTrigger.click();
  await expect(mobileDialog.getByRole('status')).toHaveText('تحلیل بازدید غیرفعال است.');
  await mobile.keyboard.press('Escape');
  await expect(mobileTrigger).toBeFocused();
  expect(requests).toBe(2);

  await mobile.goto('/fa');
  await expect(mobileTrigger).toBeInViewport();
});
