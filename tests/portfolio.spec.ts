import {test, expect} from '@playwright/test';
import {locales,isRTL} from '../i18n/routing';

for(const locale of locales) {
  for(const width of [390,768,1440]) {
    test(`${locale} renders and fits ${width}px`,async({page})=>{
      await page.setViewportSize({width,height:900});
      const seen:string[]=[];
      page.on('pageerror',error=>seen.push(error.message));
      page.on('console',message=>{if(message.type()==='error' && /hydration|did not match/i.test(message.text()))seen.push(message.text());});
      const response=await page.goto('/'+locale);
      expect(response?.ok()).toBe(true);
      await expect(page.locator('html')).toHaveAttribute('lang',locale);
      await expect(page.locator('html')).toHaveAttribute('dir',isRTL(locale)?'rtl':'ltr');
      await expect(page.locator('h1')).toBeVisible();
      expect(await page.locator('link[rel=alternate][hreflang]').count()).toBe(11);
      await page.evaluate(()=>document.fonts.ready);
      expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width+1);
      expect(seen).toEqual([]);
    });
  }
}
test('locale switch keeps the section and persists',async({page,context})=>{
  await page.goto('/en#work');
  await page.getByRole('button',{name:/Language/}).click();
  await page.getByRole('link',{name:'فارسی'}).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/fa#work$/);
  expect((await context.cookies()).find(cookie=>cookie.name==='NEXT_LOCALE')?.value).toBe('fa');
  await page.goto('/');
  await expect(page).toHaveURL(/\/fa$/);
});
test('the project gallery opens the selected case study',async({page})=>{
  await page.goto('/en');
  await page.getByRole('link',{name:'Lyndom | ERP System with Store, Management, and Client Portals'}).click();
  await expect(page).toHaveURL(/\/en\/projects\/lyndom$/);
  await expect(page.locator('#panels h3')).toHaveText(['Store','Management','Client']);
});

test('the case study loads the full-size image when the gallery opens', async ({page}) => {
  await page.goto('/en/projects/lyndom');
  const gallery = page.getByRole('region', {name: 'Project images'});
  const expand = gallery.getByRole('button', {name: 'Expand image'});
  const dialog = gallery.getByRole('dialog', {includeHidden: true});

  await expect(dialog.locator('img')).toHaveCount(0);
  await expand.click();
  await expect(dialog).toBeVisible();
  await expect.poll(() => dialog.locator('img').evaluate((image: HTMLImageElement) => image.naturalWidth)).toBeGreaterThan(0);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(dialog.locator('img')).toHaveCount(0);
  await expect(expand).toBeFocused();
});
test('experience lab runs the six demos without moving the page layout',async({page})=>{
  test.setTimeout(60_000);
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/en#lab');
  const lab=page.getByRole('region',{name:'See what I can build'});
  const panel=lab.getByRole('tabpanel');
  const tab=(name:string)=>lab.getByRole('tab',{name});
  await expect(lab.getByRole('tab')).toHaveCount(6);
  await expect(tab('UI Transformation')).toHaveAttribute('aria-selected','true');
  await expect(panel.locator('img').first()).toHaveJSProperty('complete',true);
  const height=(await panel.boundingBox())!.height;
  const wipe=panel.getByRole('slider',{name:'Before and after divider'});
  await wipe.fill('40');
  await expect(wipe).toHaveValue('40');
  await panel.getByRole('button',{name:'After',exact:true}).click();
  await expect(wipe).toHaveValue('100');
  await tab('UI Transformation').focus();
  await page.keyboard.press('ArrowDown');
  await expect(tab('Responsive Lab')).toBeFocused();
  await expect(panel.locator('output')).toHaveText(/\d+ px/);
  await panel.getByRole('button',{name:'Tablet'}).click();
  await expect(panel.getByText('563 px')).toBeVisible();
  await panel.getByRole('button',{name:'Mobile'}).click();
  await panel.getByRole('button',{name:'Site navigation'}).click();
  await panel.getByRole('navigation').getByRole('button',{name:'Still water'}).click();
  await expect(panel.getByRole('navigation')).toBeHidden();
  await panel.getByRole('button',{name:'Viewport width'}).press('ArrowRight');
  await expect(panel.locator('output')).toHaveText('320 px');

  await tab('Live Theme Engine').click();
  await panel.getByLabel('Preset').selectOption('Emerald Studio');
  await expect(panel.getByLabel('Appearance')).toHaveValue('light');
  await panel.getByLabel('Corner radius').fill('24');
  await expect(panel.getByLabel('Preset')).toHaveValue('');
  await panel.getByRole('button',{name:'Reset',exact:true}).click();
  await expect(panel.getByLabel('Preset')).toHaveValue('Luxury Gold');

  await tab('UI Resilience').click();
  await panel.getByRole('button',{name:'Server error'}).click();
  await panel.getByRole('button',{name:'Retry'}).click();
  await expect(panel.getByRole('status')).toContainText('up to date');
  await panel.getByRole('button',{name:'Offline'}).click();
  await expect(panel.getByRole('row')).toHaveCount(4);
  await panel.getByRole('button',{name:'Reconnect'}).click();
  await expect(panel.getByRole('status')).toContainText('up to date');

  await tab('Interactive 3D').click();
  await expect(panel.locator('canvas').or(panel.getByRole('status'))).toBeVisible();
  if (await panel.locator('canvas').count()) {
    await panel.getByLabel('Material').selectOption('true');
    await panel.getByRole('button',{name:'Auto-rotate'}).click();
    await expect(panel.getByRole('button',{name:'Auto-rotate'})).toHaveAttribute('aria-pressed','true');
    await panel.getByRole('button',{name:'Reset camera'}).click();
    await expect(panel.getByRole('button',{name:'Auto-rotate'})).toHaveAttribute('aria-pressed','false');
  }

  await tab('Performance Battle').click();
  await expect(lab.locator('canvas')).toHaveCount(0);
  expect((await panel.boundingBox())!.height).toBe(height);
  await panel.getByLabel('Network').selectOption('0');
  await panel.getByRole('button',{name:'Start speed battle'}).click();
  await expect(panel.getByRole('table',{name:'Simulation'}).getByRole('row')).toHaveCount(8);
  await panel.getByText('Measured locally',{exact:true}).click();
  await panel.getByRole('button',{name:'Measure local processing'}).click();
  await expect(panel.getByRole('table',{name:'Measured locally'})).toContainText('ms');
});
test('the experience lab panel scrolls with the wheel when smooth page scrolling is on',async({page})=>{
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.goto('/en#lab');
  await expect(page.locator('html')).toHaveClass(/\blenis\b/);
  await page.getByRole('tab',{name:'Performance Battle'}).click();
  const panel=page.getByRole('tabpanel');
  await panel.getByLabel('Network').selectOption('0');
  await panel.getByRole('button',{name:'Start speed battle'}).click();
  await expect(panel.getByRole('table',{name:'Simulation'})).toBeAttached();

  await panel.hover({position:{x:30,y:100}});
  const top=await panel.evaluate(element=>element.scrollTop);
  await page.mouse.wheel(0,240);
  await expect.poll(()=>panel.evaluate(element=>element.scrollTop)).toBeGreaterThan(top);
});
test('the contact sculpture fills its rail on mobile and desktop',async({page})=>{
  for(const [locale,width] of [['fa',390],['en',1440]] as const) {
    await page.setViewportSize({width,height:900});
    await page.goto('/'+locale+'#contact');
    const rail=page.locator('.contact-rail');
    const artwork=rail.locator('.closing-art svg');
    await expect(artwork).toBeVisible();
    const artBox=await artwork.boundingBox();
    const railBox=await rail.boundingBox();
    expect(artBox!.width).toBeCloseTo(railBox!.width,0);
    expect(artBox!.height).toBeGreaterThan(0);
  }
});
test('theme follows system until changed and persists across locales',async({page})=>{
  await page.emulateMedia({colorScheme:'dark'});
  await page.goto('/en');
  const root=page.locator('html');
  const toggle=page.getByRole('button',{name:'Dark theme'});
  await expect(toggle).toHaveAttribute('aria-pressed','true');
  const darkBackground=await root.evaluate(node=>getComputedStyle(node).backgroundColor);
  await toggle.focus();
  await page.keyboard.press('Space');
  await expect(root).toHaveAttribute('data-theme','light');
  await expect(toggle).toHaveAttribute('aria-pressed','false');
  await expect(root).not.toHaveCSS('background-color',darkBackground);
  await page.reload();
  await expect(root).toHaveAttribute('data-theme','light');
  await page.getByRole('button',{name:/Language/}).click();
  await page.getByRole('link',{name:'فارسی'}).click();
  await expect(page).toHaveURL(/\/fa/);
  await expect(root).toHaveAttribute('data-theme','light');
  await page.getByRole('button',{name:'تم شب'}).click();
  await expect(root).toHaveAttribute('data-theme','dark');
  await expect(root).toHaveCSS('background-color',darkBackground);

  await page.setViewportSize({width:390,height:844});
  await page.locator('.nav-menu-toggle').click();
  const drawerToggle=page.locator('.nav-drawer .theme-toggle');
  await expect(drawerToggle).toHaveAttribute('aria-pressed','true');
  await drawerToggle.click();
  await expect(root).toHaveAttribute('data-theme','light');
  await page.locator('.nav-drawer-close').click();

  await page.setViewportSize({width:1280,height:720});
  await expect(page.locator('.nav-preferences .theme-toggle')).toHaveAttribute('aria-pressed','false');
});
