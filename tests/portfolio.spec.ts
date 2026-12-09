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
test('interactive demos calculate totals and let visitors try the workflow and visual controls',async({page})=>{
  await page.goto('/en#lab');
  const showcase=page.getByRole('region',{name:'See what I can build'});
  const panel=showcase.getByRole('tabpanel');
  await expect(panel.getByRole('status')).toHaveText('$156.00');
  await panel.getByRole('spinbutton',{name:/Quantity.*USB-C Hub/}).fill('5');
  await expect(panel.getByRole('status')).toHaveText('$273.00');
  await panel.getByRole('button',{name:/Sort by name/}).click();
  await expect(panel.getByRole('columnheader',{name:/Sort by name/})).toHaveAttribute('aria-sort','ascending');
  await panel.getByRole('textbox',{name:'Filter items'}).fill('KB-306');
  await expect(panel.getByRole('row')).toHaveCount(2);
  await panel.getByRole('textbox',{name:'Filter items'}).fill('####');
  await expect(panel.getByRole('cell',{name:'No matching items'})).toBeVisible();

  const tableTab=showcase.getByRole('tab',{name:'Editable table'});
  await tableTab.focus();
  await tableTab.press('ArrowDown');
  await expect(showcase.getByRole('tab',{name:'Approval workflow'})).toBeFocused();
  await panel.getByRole('button',{name:'Send for review'}).click();
  await expect(panel.getByRole('status')).toHaveText('Review');
  await panel.getByRole('button',{name:'Request changes'}).click();
  await expect(panel.getByRole('status')).toHaveText('Changes requested');
  await panel.getByRole('button',{name:'Send again'}).click();
  await panel.getByRole('button',{name:'Approve order'}).click();
  await expect(panel.getByRole('status')).toHaveText('Approved');
  await tableTab.click();
  await expect(panel.getByRole('status')).toHaveText('$273.00');

  await showcase.getByRole('tab',{name:'Responsive layout'}).click();
  await panel.getByRole('button',{name:'Compact'}).click();
  await expect(panel.getByRole('slider')).toHaveValue('220');
  await panel.getByRole('button',{name:'Wide'}).click();
  await expect(panel.getByRole('slider')).toHaveValue('900');

  await showcase.getByRole('tab',{name:'Motion design'}).click();
  await panel.getByRole('slider',{name:/Damping/}).fill('30');
  await panel.getByRole('button',{name:'Play motion'}).click();
  await expect(panel.getByRole('slider',{name:/Damping/})).toHaveValue('30');

  await showcase.getByRole('tab',{name:'3D lighting'}).click();
  await panel.getByRole('button',{name:'Bright light'}).click();
  await expect(panel.getByRole('button',{name:'Bright light'})).toHaveAttribute('aria-pressed','true');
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
