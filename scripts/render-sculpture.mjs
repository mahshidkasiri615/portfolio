import {writeFile} from 'node:fs/promises';
import {chromium} from 'playwright';

const browser=await chromium.launch({
  channel:process.env.PORTFOLIO_BROWSER_CHANNEL || undefined,
  args:['--use-angle=swiftshader','--enable-unsafe-swiftshader'],
});

try {
  const page=await browser.newPage({viewport:{width:880,height:880},colorScheme:'light'});
  await page.goto(process.argv[2] || 'http://localhost:3000/en');
  await page.addStyleTag({content:`
    html, body { background: transparent !important; }
    body > :not(main), main > :not(.hero), .hero > :not(.hero-figure), .hero-figure > :not(.hero-visual), .sculpture-still, .hero::after { display: none !important; }
    .hero-figure { display: contents !important; }
    .hero { position: static !important; isolation: auto !important; }
    .hero-visual { position: fixed !important; inset: 0 !important; width: 880px !important; height: 880px !important; transform: none !important; }
    .hero-visual .scene-layer { transition: none !important; }
  `});
  const art=page.locator('.hero-visual[data-ready="true"] canvas');
  await art.waitFor({timeout:30000});
  const png=await art.screenshot({omitBackground:true});

  const assets=await page.evaluate(async data=>{
    const image=new Image();
    image.src=`data:image/png;base64,${data}`;
    await image.decode();

    const canvas=document.createElement('canvas');
    const context=canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D is unavailable');
    canvas.width=840;
    canvas.height=840;
    context.drawImage(image,0,0,840,840);
    const poster=canvas.toDataURL('image/webp',.92);

    canvas.width=1200;
    canvas.height=630;
    const backdrop=context.createRadialGradient(600,315,30,600,315,620);
    backdrop.addColorStop(0,'#38263F');
    backdrop.addColorStop(1,'#18121D');
    context.fillStyle=backdrop;
    context.fillRect(0,0,1200,630);
    context.drawImage(image,115,-170,970,970);

    return {poster,social:canvas.toDataURL('image/jpeg',.91)};
  },png.toString('base64'));

  const write=(name,data)=>writeFile(new URL(`../public/${name}`,import.meta.url),Buffer.from(data.split(',')[1],'base64'));
  await Promise.all([write('routing-sculpture.webp',assets.poster),write('routing-social.jpg',assets.social)]);
} finally {
  await browser.close();
}
