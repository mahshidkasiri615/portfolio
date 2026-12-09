# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: privacy.spec.ts >> top-bar privacy settings control Clarity across pages and tabs
- Location: tests\privacy.spec.ts:6:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: Test timeout of 30000ms exceeded.
Call log:
  - navigating to "http://localhost:3000/fa", waiting until "load"

```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "Skip to content" [ref=f1e2] [cursor=pointer]:
    - /url: "#case-main"
  - banner [ref=f1e3]:
    - generic [ref=f1e4]:
      - link "Work" [ref=f1e5] [cursor=pointer]:
        - /url: /en#work
      - button "Privacy" [ref=f1e8] [cursor=pointer]
      - generic [ref=f1e9]:
        - button "Language · English" [ref=f1e11] [cursor=pointer]
        - button "Dark theme" [ref=f1e17] [cursor=pointer]
  - main [ref=f1e20]:
    - article [ref=f1e21]:
      - generic [ref=f1e22]:
        - generic [ref=f1e23]:
          - generic [ref=f1e24]: Frontend development
          - heading "Lyndom | ERP System with Store, Management, and Client Portals" [level=1] [ref=f1e28]:
            - text: Lyndom
            - generic [ref=f1e29]: ERP System with Store, Management, and Client Portals
          - generic [ref=f1e30]:
            - heading "My role" [level=2] [ref=f1e31]
            - paragraph [ref=f1e32]: I develop and maintain frontend workflows across the store, management and client panels, with a focus on work that spans several ERP departments.
          - link "What I worked on" [ref=f1e33] [cursor=pointer]:
            - /url: "#implementation"
        - region "Project images" [ref=f1e36]:
          - figure "Lyndom | ERP System with Store, Management, and Client Portals Expand image" [ref=f1e37]:
            - img "Lyndom store, management, and client panels" [ref=f1e40]
            - generic [ref=f1e41]:
              - strong [ref=f1e43]: Lyndom | ERP System with Store, Management, and Client Portals
              - button "Expand image" [ref=f1e45] [cursor=pointer]
      - generic [ref=f1e51]:
        - complementary [ref=f1e52]:
          - navigation "On this page" [ref=f1e53]:
            - link "Lyndom Portals" [ref=f1e54] [cursor=pointer]:
              - /url: "#panels"
            - link "What I worked on" [ref=f1e57] [cursor=pointer]:
              - /url: "#implementation"
            - link "Architecture and data flow" [ref=f1e60] [cursor=pointer]:
              - /url: "#architecture"
            - link "Challenges and solutions" [ref=f1e63] [cursor=pointer]:
              - /url: "#challenges"
            - link "Testing and quality" [ref=f1e66] [cursor=pointer]:
              - /url: "#quality"
            - link "Outcomes" [ref=f1e69] [cursor=pointer]:
              - /url: "#outcomes"
            - link "Lessons learned" [ref=f1e72] [cursor=pointer]:
              - /url: "#learnings"
            - link "Tools and development practices" [ref=f1e75] [cursor=pointer]:
              - /url: "#tools"
        - generic [ref=f1e78]:
          - region "Lyndom Portals" [ref=f1e79]:
            - heading "Lyndom Portals" [level=2] [ref=f1e80]
            - list [ref=f1e85]:
              - listitem [ref=f1e86]:
                - heading "Store" [level=3] [ref=f1e87]
                - paragraph [ref=f1e88]: Purchasing, sales, inventory, and related operations.
              - listitem [ref=f1e89]:
                - heading "Management" [level=3] [ref=f1e90]
                - paragraph [ref=f1e91]: Centralized management of stores.
              - listitem [ref=f1e92]:
                - heading "Client" [level=3] [ref=f1e93]
                - paragraph [ref=f1e94]: Dedicated customer portal.
          - region "What I worked on" [ref=f1e95]:
            - heading "What I worked on" [level=2] [ref=f1e96]
            - list [ref=f1e101]:
              - listitem [ref=f1e102]:
                - heading "Sales and document workflows" [level=3] [ref=f1e103]
                - paragraph [ref=f1e104]: Built and refined Quote and Sales Order screens, document actions, lookup modals and status-dependent editing. Connected line items, freight and confirmations to the corresponding workflow steps.
              - listitem [ref=f1e105]:
                - heading "Production and inventory" [level=3] [ref=f1e106]
                - paragraph [ref=f1e107]: Worked on component-unit item selection, BOM material-group checks, production workflow revisions and Traveler document settings. Put validation near the input that needs attention.
              - listitem [ref=f1e108]:
                - heading "Shipping and approval states" [level=3] [ref=f1e109]
                - paragraph [ref=f1e110]: Refined shipment creation, checks for material readiness, and approval views. Updated the relevant table and counters after successful actions.
          - region "Architecture and data flow" [ref=f1e111]:
            - heading "Architecture and data flow" [level=2] [ref=f1e112]
            - list [ref=f1e118]:
              - listitem [ref=f1e119]:
                - heading "API contracts and forms" [level=3] [ref=f1e120]
                - paragraph [ref=f1e121]: Available actions follow the state returned by the API. Form validation stays close to the edit, confirmation or conversion it applies to.
              - listitem [ref=f1e122]:
                - heading "State after a mutation" [level=3] [ref=f1e123]
                - paragraph [ref=f1e124]: After a successful request, the relevant record, table or counter is refreshed so the interface reflects the result.
          - region "Challenges and solutions" [ref=f1e125]:
            - heading "Challenges and solutions" [level=2] [ref=f1e126]
            - list [ref=f1e129]:
              - listitem [ref=f1e130]:
                - heading "Avoid stale or premature actions" [level=3] [ref=f1e131]
                - paragraph [ref=f1e132]: Validated selected units and quantities before sending requests. Kept edits available after a failed request and refreshed affected records after successful mutations.
              - listitem [ref=f1e133]:
                - heading "Keep roles and states consistent" [level=3] [ref=f1e134]
                - paragraph [ref=f1e135]: Aligned action availability with the API state and showed a reason when confirmation, conversion or editing was unavailable.
          - region "Testing and quality" [ref=f1e136]:
            - heading "Testing and quality" [level=2] [ref=f1e137]
            - list [ref=f1e141]:
              - listitem [ref=f1e142]:
                - heading "Quote and Sales Order scenarios" [level=3] [ref=f1e143]
                - paragraph [ref=f1e144]: Frontend checks covered zero and fractional quantities, duplicate group or sort values, simultaneous confirmations and editing after Unlock.
              - listitem [ref=f1e145]:
                - heading "Failure and recovery" [level=3] [ref=f1e146]
                - paragraph [ref=f1e147]: I checked failed saves, unit changes and early submission so form values remain available and the reason for blocking an action is clear.
          - region "Outcomes" [ref=f1e148]:
            - heading "Outcomes" [level=2] [ref=f1e149]
            - list [ref=f1e152]:
              - listitem [ref=f1e153]:
                - heading "Visible updates after changes" [level=3] [ref=f1e154]
                - paragraph [ref=f1e155]: The relevant view refreshes after a successful add, delete or save without requiring a manual page refresh.
          - region "Lessons learned" [ref=f1e156]:
            - heading "Lessons learned" [level=2] [ref=f1e157]
            - list [ref=f1e160]:
              - listitem [ref=f1e161]:
                - heading "Frontend and API validation boundaries" [level=3] [ref=f1e162]
                - paragraph [ref=f1e163]: Rules based on the actual document state need to be understandable in the UI and enforced by the API.
          - region "Tools and development practices" [ref=f1e164]:
            - heading "Tools and development practices" [level=2] [ref=f1e165]
            - list [ref=f1e169]:
              - listitem [ref=f1e170]: React
              - listitem [ref=f1e171]: TypeScript
              - listitem [ref=f1e172]: REST APIs
              - listitem [ref=f1e173]: React Hook Form
              - listitem [ref=f1e174]: Zod
      - generic [ref=f1e175]:
        - link "All projects" [ref=f1e176] [cursor=pointer]:
          - /url: /en#work
        - link "Next project Phocus | Enterprise Resource Planning System" [ref=f1e180] [cursor=pointer]:
          - /url: /en/projects/phocus
          - generic [ref=f1e181]:
            - generic [ref=f1e182]: Next project
            - strong [ref=f1e183]: Phocus | Enterprise Resource Planning System
  - alert [ref=f1e186]
```

# Test source

```ts
  1  | import {expect, test} from '@playwright/test';
  2  | 
  3  | const clarityTag = 'https://www.clarity.ms/tag/zqkd2zlkuo';
  4  | const grant = ['consentv2', {ad_Storage: 'denied', analytics_Storage: 'granted'}];
  5  | 
  6  | test('top-bar privacy settings control Clarity across pages and tabs', async ({page, context}) => {
  7  |   let requests = 0;
  8  |   await context.route(clarityTag, async route => {
  9  |     requests++;
  10 |     await route.fulfill({
  11 |       contentType: 'application/javascript',
  12 |       body: `
  13 |         window.clarityCommands = window.clarity.q.slice();
  14 |         window.clarity = (...args) => window.clarityCommands.push(args);
  15 |       `,
  16 |     });
  17 |   });
  18 | 
  19 |   await page.setViewportSize({width: 1440, height: 900});
  20 |   await page.goto('/en');
  21 |   await expect(page.getByRole('dialog')).toBeHidden();
  22 |   const topNav = page.getByRole('banner').getByRole('navigation');
  23 |   const privacyTrigger = topNav.getByRole('button', {name: 'Privacy', exact: true});
  24 |   await expect(topNav.locator(':scope > :is(a, button)').last()).toHaveText('Privacy');
  25 |   await privacyTrigger.click();
  26 |   const dialog = page.getByRole('dialog', {name: 'Privacy settings'});
  27 |   await expect(dialog.getByRole('status')).toHaveText('Analytics is off.');
  28 |   await dialog.getByRole('button', {name: 'Disable analytics'}).click();
  29 |   expect(requests).toBe(0);
  30 |   await expect(page.locator('#microsoft-clarity')).toHaveCount(0);
  31 |   await expect(page.locator('.contact-form')).toHaveAttribute('data-clarity-mask', 'true');
  32 | 
  33 |   await dialog.getByRole('button', {name: 'Allow analytics'}).click();
  34 |   await expect(dialog.getByRole('status')).toHaveText('Analytics is on.');
  35 |   await expect.poll(() => page.evaluate(() => Reflect.get(window, 'clarityCommands'))).toEqual([grant]);
  36 |   const closeIcon = dialog.getByRole('button', {name: 'Close'});
  37 |   await expect(closeIcon.locator('svg')).toBeVisible();
  38 |   await expect(closeIcon).toHaveText('');
  39 |   await closeIcon.click();
  40 |   await page.getByRole('link', {name: 'Lyndom | ERP System with Store, Management, and Client Portals'}).click();
  41 |   await expect(page).toHaveURL(/\/en\/projects\/lyndom$/);
  42 |   await expect(page.locator('#microsoft-clarity')).toHaveCount(1);
  43 |   expect(requests).toBe(1);
  44 | 
  45 |   const mobile = await context.newPage();
  46 |   await mobile.setViewportSize({width: 360, height: 800});
  47 |   await mobile.goto('/fa/projects/lyndom');
  48 |   await expect.poll(() => mobile.evaluate(() => Reflect.get(window, 'clarityCommands'))).toEqual([grant]);
  49 |   expect(requests).toBe(2);
  50 |   const mobileTrigger = mobile.getByRole('banner').getByRole('button', {name: 'حریم خصوصی', exact: true});
  51 |   const mobileDialog = mobile.getByRole('dialog', {name: 'تنظیمات حریم خصوصی'});
  52 |   await mobileTrigger.click();
  53 |   await expect(mobileDialog.getByRole('status')).toHaveText('تحلیل بازدید فعال است.');
  54 |   await Promise.all([
  55 |     page.waitForEvent('load'),
  56 |     mobile.waitForEvent('load'),
  57 |     mobileDialog.getByRole('button', {name: 'غیرفعال‌کردن تحلیل بازدید'}).click(),
  58 |   ]);
  59 |   await expect(page.locator('#microsoft-clarity')).toHaveCount(0);
  60 |   await expect(mobile.locator('#microsoft-clarity')).toHaveCount(0);
  61 |   await mobileTrigger.click();
  62 |   await expect(mobileDialog.getByRole('status')).toHaveText('تحلیل بازدید غیرفعال است.');
  63 |   await mobile.keyboard.press('Escape');
  64 |   await expect(mobileTrigger).toBeFocused();
  65 |   expect(requests).toBe(2);
  66 | 
> 67 |   await mobile.goto('/fa');
     |                ^ Error: page.goto: Test timeout of 30000ms exceeded.
  68 |   await expect(mobileTrigger).toBeInViewport();
  69 | });
  70 | 
```