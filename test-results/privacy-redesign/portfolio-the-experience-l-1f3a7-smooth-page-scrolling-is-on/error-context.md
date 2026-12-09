# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: portfolio.spec.ts >> the experience lab panel scrolls with the wheel when smooth page scrolling is on
- Location: tests\portfolio.spec.ts:105:1

# Error details

```
Error: expect(locator).toHaveClass(expected) failed

Locator: locator('html')
Expected pattern: /\blenis-smooth\b/
Received string:  "lenis"
Timeout: 5000ms

Call log:
  - Expect "toHaveClass" locator('html') with timeout 5000ms
  - waiting for locator('html')
    3 × locator resolved to <html lang="en" dir="ltr">…</html>
      - unexpected value ""
    10 × locator resolved to <html lang="en" dir="ltr" class="lenis">…</html>
       - unexpected value "lenis"

```

```yaml
- document:
  - link "Skip to content":
    - /url: "#main"
  - banner
  - main
  - alert
```

# Test source

```ts
  8   |       const seen:string[]=[];
  9   |       page.on('pageerror',error=>seen.push(error.message));
  10  |       page.on('console',message=>{if(message.type()==='error' && /hydration|did not match/i.test(message.text()))seen.push(message.text());});
  11  |       const response=await page.goto('/'+locale);
  12  |       expect(response?.ok()).toBe(true);
  13  |       await expect(page.locator('html')).toHaveAttribute('lang',locale);
  14  |       await expect(page.locator('html')).toHaveAttribute('dir',isRTL(locale)?'rtl':'ltr');
  15  |       await expect(page.locator('h1')).toBeVisible();
  16  |       expect(await page.locator('link[rel=alternate][hreflang]').count()).toBe(11);
  17  |       await page.evaluate(()=>document.fonts.ready);
  18  |       expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
  19  |       expect(seen).toEqual([]);
  20  |     });
  21  |   }
  22  | }
  23  | test('locale switch keeps the section and persists',async({page,context})=>{
  24  |   await page.goto('/en#work');
  25  |   await page.getByRole('button',{name:/Language/}).click();
  26  |   await page.getByRole('link',{name:'فارسی'}).focus();
  27  |   await page.keyboard.press('Enter');
  28  |   await expect(page).toHaveURL(/\/fa#work$/);
  29  |   expect((await context.cookies()).find(cookie=>cookie.name==='NEXT_LOCALE')?.value).toBe('fa');
  30  |   await page.goto('/');
  31  |   await expect(page).toHaveURL(/\/fa$/);
  32  | });
  33  | test('the project gallery opens the selected case study',async({page})=>{
  34  |   await page.goto('/en');
  35  |   await page.getByRole('link',{name:'Lyndom | ERP System with Store, Management, and Client Portals'}).click();
  36  |   await expect(page).toHaveURL(/\/en\/projects\/lyndom$/);
  37  |   await expect(page.locator('#panels h3')).toHaveText(['Store','Management','Client']);
  38  | });
  39  | test('experience lab runs the six demos without moving the page layout',async({page})=>{
  40  |   test.setTimeout(60_000);
  41  |   await page.setViewportSize({width:1440,height:900});
  42  |   await page.goto('/en#lab');
  43  |   const lab=page.getByRole('region',{name:'See what I can build'});
  44  |   const panel=lab.getByRole('tabpanel');
  45  |   const tab=(name:string)=>lab.getByRole('tab',{name});
  46  |   await expect(lab.getByRole('tab')).toHaveCount(6);
  47  |   await expect(tab('UI Transformation')).toHaveAttribute('aria-selected','true');
  48  |   await expect(panel.locator('img').first()).toHaveJSProperty('complete',true);
  49  |   const height=(await panel.boundingBox())!.height;
  50  |   const wipe=panel.getByRole('slider',{name:'Before and after divider'});
  51  |   await wipe.fill('40');
  52  |   await expect(wipe).toHaveValue('40');
  53  |   await panel.getByRole('button',{name:'After',exact:true}).click();
  54  |   await expect(wipe).toHaveValue('100');
  55  |   await tab('UI Transformation').focus();
  56  |   await page.keyboard.press('ArrowDown');
  57  |   await expect(tab('Responsive Lab')).toBeFocused();
  58  |   await expect(panel.locator('output')).toHaveText(/\d+ px/);
  59  |   await panel.getByRole('button',{name:'Tablet'}).click();
  60  |   await expect(panel.getByText('563 px')).toBeVisible();
  61  |   await panel.getByRole('button',{name:'Mobile'}).click();
  62  |   await panel.getByRole('button',{name:'Site navigation'}).click();
  63  |   await panel.getByRole('navigation').getByRole('button',{name:'Still water'}).click();
  64  |   await expect(panel.getByRole('navigation')).toBeHidden();
  65  |   await panel.getByRole('button',{name:'Viewport width'}).press('ArrowRight');
  66  |   await expect(panel.locator('output')).toHaveText('320 px');
  67  | 
  68  |   await tab('Live Theme Engine').click();
  69  |   await panel.getByLabel('Preset').selectOption('Emerald Studio');
  70  |   await expect(panel.getByLabel('Appearance')).toHaveValue('light');
  71  |   await panel.getByLabel('Corner radius').fill('24');
  72  |   await expect(panel.getByLabel('Preset')).toHaveValue('');
  73  |   await panel.getByRole('button',{name:'Reset',exact:true}).click();
  74  |   await expect(panel.getByLabel('Preset')).toHaveValue('Luxury Gold');
  75  | 
  76  |   await tab('UI Resilience').click();
  77  |   await panel.getByRole('button',{name:'Server error'}).click();
  78  |   await panel.getByRole('button',{name:'Retry'}).click();
  79  |   await expect(panel.getByRole('status')).toContainText('up to date');
  80  |   await panel.getByRole('button',{name:'Offline'}).click();
  81  |   await expect(panel.getByRole('row')).toHaveCount(4);
  82  |   await panel.getByRole('button',{name:'Reconnect'}).click();
  83  |   await expect(panel.getByRole('status')).toContainText('up to date');
  84  | 
  85  |   await tab('Interactive 3D').click();
  86  |   await expect(panel.locator('canvas').or(panel.getByRole('status'))).toBeVisible();
  87  |   if (await panel.locator('canvas').count()) {
  88  |     await panel.getByLabel('Material').selectOption('true');
  89  |     await panel.getByRole('button',{name:'Auto-rotate'}).click();
  90  |     await expect(panel.getByRole('button',{name:'Auto-rotate'})).toHaveAttribute('aria-pressed','true');
  91  |     await panel.getByRole('button',{name:'Reset camera'}).click();
  92  |     await expect(panel.getByRole('button',{name:'Auto-rotate'})).toHaveAttribute('aria-pressed','false');
  93  |   }
  94  | 
  95  |   await tab('Performance Battle').click();
  96  |   await expect(lab.locator('canvas')).toHaveCount(0);
  97  |   expect((await panel.boundingBox())!.height).toBe(height);
  98  |   await panel.getByLabel('Network').selectOption('0');
  99  |   await panel.getByRole('button',{name:'Start speed battle'}).click();
  100 |   await expect(panel.getByRole('table',{name:'Simulation'}).getByRole('row')).toHaveCount(8);
  101 |   await panel.getByText('Measured locally',{exact:true}).click();
  102 |   await panel.getByRole('button',{name:'Measure local processing'}).click();
  103 |   await expect(panel.getByRole('table',{name:'Measured locally'})).toContainText('ms');
  104 | });
  105 | test('the experience lab panel scrolls with the wheel when smooth page scrolling is on',async({page})=>{
  106 |   await page.emulateMedia({reducedMotion:'no-preference'});
  107 |   await page.goto('/en#lab');
> 108 |   await expect(page.locator('html')).toHaveClass(/\blenis-smooth\b/);
      |                                      ^ Error: expect(locator).toHaveClass(expected) failed
  109 |   await page.getByRole('tab',{name:'Performance Battle'}).click();
  110 |   const panel=page.getByRole('tabpanel');
  111 |   await panel.getByLabel('Network').selectOption('0');
  112 |   await panel.getByRole('button',{name:'Start speed battle'}).click();
  113 |   await expect(panel.getByRole('table',{name:'Simulation'})).toBeAttached();
  114 | 
  115 |   await panel.hover({position:{x:30,y:100}});
  116 |   const top=await panel.evaluate(element=>element.scrollTop);
  117 |   await page.mouse.wheel(0,240);
  118 |   await expect.poll(()=>panel.evaluate(element=>element.scrollTop)).toBeGreaterThan(top);
  119 | });
  120 | test('the contact sculpture fills its rail on mobile and desktop',async({page})=>{
  121 |   for(const [locale,width] of [['fa',390],['en',1440]] as const) {
  122 |     await page.setViewportSize({width,height:900});
  123 |     await page.goto('/'+locale+'#contact');
  124 |     const rail=page.locator('.contact-rail');
  125 |     const artwork=rail.locator('.closing-art svg');
  126 |     await expect(artwork).toBeVisible();
  127 |     const artBox=await artwork.boundingBox();
  128 |     const railBox=await rail.boundingBox();
  129 |     expect(artBox!.width).toBeCloseTo(railBox!.width,0);
  130 |     expect(artBox!.height).toBeGreaterThan(0);
  131 |   }
  132 | });
  133 | test('theme follows system until changed and persists across locales',async({page})=>{
  134 |   await page.emulateMedia({colorScheme:'dark'});
  135 |   await page.goto('/en');
  136 |   const root=page.locator('html');
  137 |   const toggle=page.getByRole('button',{name:'Dark theme'});
  138 |   await expect(toggle).toHaveAttribute('aria-pressed','true');
  139 |   const darkBackground=await root.evaluate(node=>getComputedStyle(node).backgroundColor);
  140 |   await toggle.focus();
  141 |   await page.keyboard.press('Space');
  142 |   await expect(root).toHaveAttribute('data-theme','light');
  143 |   await expect(toggle).toHaveAttribute('aria-pressed','false');
  144 |   await expect(root).not.toHaveCSS('background-color',darkBackground);
  145 |   await page.reload();
  146 |   await expect(root).toHaveAttribute('data-theme','light');
  147 |   await page.getByRole('button',{name:/Language/}).click();
  148 |   await page.getByRole('link',{name:'فارسی'}).click();
  149 |   await expect(page).toHaveURL(/\/fa/);
  150 |   await expect(root).toHaveAttribute('data-theme','light');
  151 |   await page.getByRole('button',{name:'تم شب'}).click();
  152 |   await expect(root).toHaveAttribute('data-theme','dark');
  153 |   await expect(root).toHaveCSS('background-color',darkBackground);
  154 | 
  155 |   await page.setViewportSize({width:390,height:844});
  156 |   await page.locator('.nav-menu-toggle').click();
  157 |   const drawerToggle=page.locator('.nav-drawer .theme-toggle');
  158 |   await expect(drawerToggle).toHaveAttribute('aria-pressed','true');
  159 |   await drawerToggle.click();
  160 |   await expect(root).toHaveAttribute('data-theme','light');
  161 |   await page.locator('.nav-drawer-close').click();
  162 | 
  163 |   await page.setViewportSize({width:1280,height:720});
  164 |   await expect(page.locator('.nav-preferences .theme-toggle')).toHaveAttribute('aria-pressed','false');
  165 | });
  166 | 
```