# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: portfolio.spec.ts >> fa renders and fits 768px
- Location: tests\portfolio.spec.ts:6:5

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  -  1
+ Received  + 46

- Array []
+ Array [
+   "Hydration failed because the server rendered HTML didn't match the client. As a result this tree will be regenerated on the client. This can happen if a SSR-ed Client Component used:
+
+ - A server/client branch `if (typeof window !== 'undefined')`.
+ - Variable input such as `Date.now()` or `Math.random()` which changes each time it's called.
+ - Date formatting in a user's locale which doesn't match the server.
+ - External changing data without sending a snapshot of it along with the HTML.
+ - Invalid HTML tag nesting.
+
+ It can also happen if the client has a browser extension installed which messes with the HTML before React loaded.
+
+ https://react.dev/link/hydration-mismatch
+
+   ...
+     <LoadingBoundary name=\"fa/\" loading={null}>
+       <HTTPAccessFallbackBoundary notFound={undefined} forbidden={undefined} unauthorized={undefined}>
+         <RedirectBoundary>
+           <RedirectErrorBoundary router={{...}}>
+             <InnerLayoutRouter url=\"/fa\" tree={[...]} params={{locale:\"fa\"}} renderTree={{...}} segmentPath={[...]} ...>
+               <SegmentViewNode type=\"page\" pagePath=\"[locale]/p...\">
+                 <SegmentTrieNode>
+                 <Portfolio>
+                   <script>
+                   <a>
+                   <div>
+                   <header className=\"site-header\">
+                     <div className=\"wrap nav-s...\">
+                       <a>
+                       <SectionNavigation label=\"خانه\" links={[...]}>
+                         <nav ref={{current:null}} className=\"section-nav\" aria-label=\"خانه\">
+                           <a>
+                           <a>
+                           <a>
+                           <a>
+                           <PrivacySettings copy={{label:\"حری...\", ...}}>
+                             <button>
+                             <dialog ref={{current:null}} className=\"privacy-se...\" aria-labelledby=\"_R_l4lrd9etb_\" ...>
+ +                             <form method=\"dialog\" className=\"privacy-settings-module__dokcja__heading\">
+ -                             <div className=\"privacy-settings-module__dokcja__heading\">
+                               ...
+                       ...
+                   ...
+               ...
+             ...
+ ",
+ ]
```

# Page snapshot

```yaml
- generic [active] [ref=f1e1]:
  - link "رفتن به محتوای اصلی" [ref=f1e2] [cursor=pointer]:
    - /url: "#main"
  - banner [ref=f1e3]:
    - generic [ref=f1e4]:
      - link "خانه · مهشید کثیری" [ref=f1e5] [cursor=pointer]:
        - /url: "#top"
        - generic [aria-hidden] [ref=f1e6]: MK
        - generic [ref=f1e7]: مهشید کثیری
      - navigation "خانه" [ref=f1e8]:
        - button "حریم خصوصی" [ref=f1e9] [cursor=pointer]
      - button "منو" [ref=f1e11] [cursor=pointer]
  - main [ref=f1e13]:
    - region "پیچیدگی را درک می‌کنم، سادگی می‌سازم!" [ref=f1e14]:
      - generic:
        - generic: مهشید کثیری
        - paragraph: مهندسی فرانت‌اند، طراحی و تفکر محصول
        - heading "پیچیدگی را درک می‌کنم، سادگی می‌سازم!" [level=1]:
          - text: پیچیدگی را درک می‌کنم،
          - emphasis: سادگی می‌سازم!
        - paragraph: دوست دارم مسائل پیچیده را بفهمم، برایشان راه‌حل طراحی کنم و آن‌قدر ساده پیاده‌سازی‌شان کنم که کاربر هیچ‌وقت متوجه پیچیدگی پشت آن‌ها نشود.
        - generic:
          - link "مشاهده پروژه‌ها" [ref=f1e15] [cursor=pointer]:
            - /url: "#work"
          - link "در تماس باشیم" [ref=f1e19] [cursor=pointer]:
            - /url: "#contact"
      - figure "هر حرکت، یک مسیر تازه. سیم‌ها را بگیر و بکش تا شکلشان عوض شود. دوبار کلیک برای بازگشت به شکل اولیه" [ref=f1e23]:
        - generic:
          - strong: هر حرکت، یک مسیر تازه.
          - generic: سیم‌ها را بگیر و بکش تا شکلشان عوض شود.
          - generic: دوبار کلیک برای بازگشت به شکل اولیه
      - link "بیشتر درباره من" [ref=f1e24] [cursor=pointer]:
        - /url: "#about"
    - region "همیشه برام مهم بوده که چرا، نه فقط چطور." [ref=f1e28]:
      - generic [ref=f1e29]:
        - generic [ref=f1e30]:
          - paragraph [ref=f1e31]: کمی درباره‌ی من
          - heading "همیشه برام مهم بوده که چرا، نه فقط چطور." [level=2] [ref=f1e33]:
            - generic [ref=f1e34]: همیشه برام مهم بوده
            - generic [ref=f1e36]: که چرا، نه فقط چطور.
        - generic [ref=f1e38]:
          - paragraph [ref=f1e39]:
            - text: من مهندس فرانت‌اند هستم و چیزی که کارم رو برام جذاب می‌کنه، فرصت فکر کردن به محصول از جنبه‌های مختلفه. دوست دارم منطق پشت یک سیستم رو بفهمم، نیازهای آدم‌هایی که ازش استفاده می‌کنن رو بشناسم و در شکل‌گیری تجربه‌ای که براشون ساخته می‌شه نقش داشته باشم.
            - strong [ref=f1e40]: نگاه تحلیلی و کنجکاوی برای فهمیدن ارتباط بین چیزها
            - text: بخش مهمی از شخصیت و شیوه کار منه.
          - paragraph [ref=f1e41]: از درک مسائل پیچیده و پیدا کردن راه‌های ساده برای حل اون‌ها لذت می‌برم. برام جذابه که چطور می‌شه مجموعه‌ای از نیازها، اطلاعات و محدودیت‌های مختلف رو به تجربه‌ای روان، زیبا و قابل‌فهم تبدیل کرد. به جزئیات طراحی، هماهنگی اجزا و کیفیت پیاده‌سازی اهمیت می‌دم و یکی از رضایت‌بخش‌ترین بخش‌های کارم اینه که نتیجه یک فرآیند پیچیده، برای کاربر کاملاً ساده و طبیعی به نظر برسه.
          - paragraph [ref=f1e42]:
            - text: چیزی که در مسیر حرفه‌ایم خیلی دوست دارم،
            - strong [ref=f1e43]: ترکیب تفکر محصول، خلاقیت در طراحی و مهندسی نرم‌افزاره
            - text: . این ترکیب بهم اجازه می‌ده از شکل‌گیری یک ایده تا تبدیل شدنش به یک محصول واقعی، در فرآیند ساختن نقش داشته باشم. از یاد گرفتن، شنیدن دیدگاه‌های متفاوت و کشف راه‌های تازه لذت می‌برم و برام ارزشمنده که در کنار آدم‌های دیگه، چیزهایی بسازم که با فکر و توجه شکل گرفتن و استفاده از اون‌ها برای دیگران لذت‌بخش باشه.
    - region "پروژه‌های منتخب" [ref=f1e44]:
      - heading "پروژه‌های منتخب" [level=2] [ref=f1e45]
      - generic [ref=f1e46]:
        - button "فروشگاه آنلاین محصولات آرایشی | رابط خرید مشتری" [ref=f1e48] [cursor=pointer]:
          - generic [ref=f1e52]: فروشگاه آنلاین محصولات آرایشی
        - figure "لیندم | سامانهٔ ERP با سه پنل استور، منیجمنت و کلاینت" [ref=f1e54]:
          - img "Lyndom store, management, and client panels" [ref=f1e58]
          - link "لیندم | سامانهٔ ERP با سه پنل استور، منیجمنت و کلاینت" [ref=f1e60] [cursor=pointer]:
            - /url: /fa/projects/lyndom
            - generic [ref=f1e61]: لیندم
            - generic [ref=f1e65]: سامانهٔ ERP با سه پنل استور، منیجمنت و کلاینت
        - button "فوکس | سامانهٔ برنامه‌ریزی منابع سازمانی" [ref=f1e67] [cursor=pointer]:
          - img "Phocus dashboard" [ref=f1e71]
          - generic [ref=f1e72]: فوکس
      - generic [ref=f1e73]: لیندم | سامانهٔ ERP با سه پنل استور، منیجمنت و کلاینت
      - generic [ref=f1e74]:
        - button "Previous project" [ref=f1e75] [cursor=pointer]
        - group "پروژه‌های منتخب" [ref=f1e78]:
          - button "لیندم | سامانهٔ ERP با سه پنل استور، منیجمنت و کلاینت" [pressed] [ref=f1e79] [cursor=pointer]
          - button "فوکس | سامانهٔ برنامه‌ریزی منابع سازمانی" [ref=f1e80] [cursor=pointer]
          - button "ماتریکس | صفحه‌گستردهٔ مدیریت و محاسبهٔ داده‌های کالا" [ref=f1e81] [cursor=pointer]
          - button "سایت‌ساز فروشگاهی | پنل طراحی و مدیریت محتوای فروشگاه" [ref=f1e82] [cursor=pointer]
          - button "معاونت علمی و فناوری | درگاه عمومی اطلاع‌رسانی" [ref=f1e83] [cursor=pointer]
          - button "پلتفرم همکاری در فروش | شراکت در فروش محصولات" [ref=f1e84] [cursor=pointer]
          - button "آزمایشگاه سیستم‌عامل | سامانهٔ پذیرش دستگاه و پیگیری نتایج آزمون و مدیریت کارمندان" [ref=f1e85] [cursor=pointer]
          - button "لیندم میل | سامانهٔ مدیریت صندوق ورودی و حساب‌های ایمیل فروشگاه" [ref=f1e86] [cursor=pointer]
          - button "سیگنال کالا | سامانهٔ جست‌وجوی قطعات و اتصال به فروش آنلاین" [ref=f1e87] [cursor=pointer]
          - button "فروشگاه آنلاین محصولات آرایشی | رابط خرید مشتری" [ref=f1e88] [cursor=pointer]
        - button "Next project" [ref=f1e89] [cursor=pointer]
    - region "سوابق حرفه‌ای" [ref=f1e92]:
      - heading "سوابق حرفه‌ای" [level=2] [ref=f1e94]
      - list [ref=f1e95]:
        - listitem [ref=f1e96]:
          - generic [ref=f1e97]:
            - time [ref=f1e98]: ۱۴۰۴ شهریور
            - text: – اکنون
          - article [ref=f1e99]:
            - paragraph [ref=f1e100]: فناوران متحد · تهران
            - heading "توسعه‌دهنده فرانت‌اند و سرپرست تیم" [level=3] [ref=f1e101]
            - paragraph [ref=f1e102]: فرانت‌اند دو محصول بین‌المللی ERP را توسعه می‌دهم و تیم فرانت‌اند را هدایت می‌کنم.
            - list [ref=f1e103]:
              - listitem [ref=f1e104]: توسعهٔ پنل‌های مدیریت، فروشگاه و مشتری و گردش‌کارهای فروش، انبار، تولید، ارسال و خدمات میدانی
              - listitem [ref=f1e105]: طراحی و پیاده‌سازی کامل سایت‌ساز، سرویس ایمیل و ماتریکس مدیریت کالا
              - listitem [ref=f1e106]: هدایت معماری فرانت‌اند، بازبینی کد و هماهنگی تحویل قابلیت‌ها
        - listitem [ref=f1e107]:
          - generic [ref=f1e108]:
            - time [ref=f1e109]: ۱۴۰۳ بهمن
            - text: –
            - time [ref=f1e110]: ۱۴۰۴ شهریور
          - article [ref=f1e111]:
            - paragraph [ref=f1e112]: طوبا تک · تهران
            - heading "توسعه‌دهندهٔ فرانت‌اند و طراح محصول" [level=3] [ref=f1e113]
            - paragraph [ref=f1e114]: در چهار پروژه، از طراحی جریان‌های کاربر تا پیاده‌سازی فرانت‌اند مشارکت داشتم.
            - list [ref=f1e115]:
              - listitem [ref=f1e116]: توسعه رابط بازارگاه فروشندگان و مشتریان و پلتفرم خدمات ابری
              - listitem [ref=f1e117]: ساخت سامانهٔ پیگیری آزمایشگاه OS از پذیرش دستگاه تا تحلیل و گزارش‌دهی به مشتری
      - complementary [ref=f1e118]:
        - generic [ref=f1e121]:
          - heading "تحصیلات و زبان" [level=3] [ref=f1e122]
          - paragraph [ref=f1e123]: کارشناسی مهندسی کامپیوتر
          - paragraph [ref=f1e124]:
            - text: دانشگاه الزهرا، تهران
            - generic [ref=f1e125]:
              - time [ref=f1e126]: ۱۴۰۰
              - text: –
              - time [ref=f1e127]: ۱۴۰۴
        - paragraph [ref=f1e128]: انگلیسی · سطح متوسط
    - region "مهارت‌ها" [ref=f1e129]:
      - heading "مهارت‌ها" [level=2] [ref=f1e131]
      - generic [ref=f1e132]:
        - article [ref=f1e133]:
          - heading "فریم‌ورک‌ها و رابط کاربری" [level=3] [ref=f1e134]
          - paragraph [ref=f1e140]: توسعهٔ کامپوننت‌های قابل‌استفادهٔ مجدد و رابط‌های واکنش‌گرا
          - list [ref=f1e145]:
            - listitem [ref=f1e146]: React
            - listitem [ref=f1e147]: Next.js
            - listitem [ref=f1e148]: Angular
            - listitem [ref=f1e149]: Tailwind CSS
            - listitem [ref=f1e150]: Bootstrap
            - listitem [ref=f1e151]: MUI
        - article [ref=f1e152]:
          - heading "زبان‌ها و مبانی وب" [level=3] [ref=f1e153]
          - paragraph [ref=f1e158]: نشانه‌گذاری معنایی، استایل‌دهی مدرن و توسعه با جاوااسکریپت و تایپ‌اسکریپت
          - list [ref=f1e159]:
            - listitem [ref=f1e160]: HTML5
            - listitem [ref=f1e161]: CSS3
            - listitem [ref=f1e162]: JavaScript
            - listitem [ref=f1e163]: TypeScript
            - listitem [ref=f1e164]: Java SE 8
        - article [ref=f1e165]:
          - heading "فرم، داده و ابزارها" [level=3] [ref=f1e166]
          - paragraph [ref=f1e170]: اعتبارسنجی فرم، اتصال به API، پردازش فرمول، طراحی رابط و کنترل نسخه
          - list [ref=f1e171]:
            - listitem [ref=f1e172]: React Hook Form
            - listitem [ref=f1e173]: Formik
            - listitem [ref=f1e174]: Zod
            - listitem [ref=f1e175]: REST API
            - listitem [ref=f1e176]: Git
            - listitem [ref=f1e177]: Regex
            - listitem [ref=f1e178]: Figma
            - listitem [ref=f1e179]: HyperFormula
            - listitem [ref=f1e180]: Web Workers
        - article [ref=f1e181]:
          - heading "رهبری و همکاری" [level=3] [ref=f1e182]
          - paragraph [ref=f1e188]: تصمیم‌گیری معماری، بازبینی کد، راهنمایی هم‌تیمی‌ها، کار تیمی و ارتباط مؤثر
    - region "مهارت‌هایم را در عمل ببینید" [ref=f1e189]:
      - heading "مهارت‌هایم را در عمل ببینید" [level=2] [ref=f1e191]
      - generic [ref=f1e192]:
        - strong [ref=f1e198]: Frontend Experience Lab
        - generic [ref=f1e199]:
          - tablist "Frontend Experience Lab" [ref=f1e200]:
            - tab "بازطراحی رابط کاربری" [selected] [ref=f1e201] [cursor=pointer]
            - tab "واکنش‌گرایی زنده" [ref=f1e206] [cursor=pointer]
            - tab "شخصی‌سازی هویت بصری" [ref=f1e211] [cursor=pointer]
            - tab "مدیریت شرایط بحرانی" [ref=f1e219] [cursor=pointer]
            - tab "تجربهٔ سه‌بعدی تعاملی" [ref=f1e224] [cursor=pointer]
            - tab "نبرد سرعت و عملکرد" [ref=f1e229] [cursor=pointer]
          - tabpanel "بازطراحی رابط کاربری" [ref=f1e234]:
            - generic [ref=f1e235]:
              - generic [ref=f1e236]:
                - heading "بازطراحی رابط کاربری" [level=3] [ref=f1e237]
                - paragraph [ref=f1e238]: تفاوت میان سایتی که فقط کار می‌کند و سایتی که تأثیر می‌گذارد را تجربه کنید.
                - paragraph [ref=f1e239]: دستگیره را بکشید و دو طراحی متفاوت برای یک محصول را مقایسه کنید.
              - generic [ref=f1e240]:
                - paragraph [ref=f1e241]: هدفون بی‌سیم استودیویی. دنیایی آرام‌تر و صدایی با فضای بیشتر برای شنیدن.
                - generic [ref=f1e242]:
                  - generic [ref=f1e243]: aurel / studio-01
                  - generic [ref=f1e246]:
                    - generic [ref=f1e248]:
                      - generic [ref=f1e249]: AUREL / 01
                      - strong [ref=f1e250]: هدفون بی‌سیم استودیویی
                      - paragraph [ref=f1e251]: دنیایی آرام‌تر و صدایی با فضای بیشتر برای شنیدن.
                      - generic [ref=f1e252]: خرید هدفون
                    - generic [ref=f1e258]:
                      - generic [ref=f1e259]: AUREL / 01
                      - strong [ref=f1e260]: هدفون بی‌سیم استودیویی
                      - paragraph [ref=f1e261]: دنیایی آرام‌تر و صدایی با فضای بیشتر برای شنیدن.
                      - generic [ref=f1e262]: خرید هدفون
                    - generic: بعد
                    - generic: قبل
                    - generic [aria-hidden]:
                      - generic: ‹ ›
                    - slider "دستگیرهٔ مقایسهٔ قبل و بعد" [ref=f1e266]: "55"
                - generic [ref=f1e267]:
                  - button "قبل" [ref=f1e268] [cursor=pointer]
                  - button "بعد" [ref=f1e269] [cursor=pointer]
                  - button "جزئیات محصول" [ref=f1e270] [cursor=pointer]
              - paragraph [ref=f1e271]: سلسله‌مراتب بصری
    - generic [ref=f1e272]:
      - generic [ref=f1e273]:
        - paragraph [ref=f1e274]: تماس
        - heading "بیایید پیچیدگی را ساده کنیم." [level=2] [ref=f1e276]
      - generic [ref=f1e277]:
        - form "برام پیام بنویسید" [ref=f1e278]:
          - heading "برام پیام بنویسید" [level=3] [ref=f1e279]
          - group [ref=f1e280]:
            - generic [ref=f1e282]:
              - generic [ref=f1e283]: نام شما
              - textbox "نام شما" [ref=f1e284]
            - generic [ref=f1e285]:
              - generic [ref=f1e286]: پیام
              - textbox "پیام" [ref=f1e287]
          - generic [ref=f1e288]:
            - button "ادامه در تلگرام" [ref=f1e289] [cursor=pointer]
            - paragraph [ref=f1e293]: متن پیام در گفت‌وگوی تلگرام آمادهٔ ارسال می‌شود.
          - status
        - list [ref=f1e295]:
          - listitem [ref=f1e296]:
            - link "ایمیل" [ref=f1e297] [cursor=pointer]:
              - /url: mailto:mahshidkasiri615@gmail.com
          - listitem [ref=f1e301]:
            - link "لینکدین" [ref=f1e302] [cursor=pointer]:
              - /url: https://www.linkedin.com/in/mahshid-kasiri-88
          - listitem [ref=f1e305]:
            - link "تماس تلفنی" [ref=f1e306] [cursor=pointer]:
              - /url: tel:+989375868599
          - listitem [ref=f1e309]:
            - link "تلگرام" [ref=f1e310] [cursor=pointer]:
              - /url: https://t.me/mahshid_kasirii
      - generic [ref=f1e313]:
        - generic [ref=f1e314]: مهشید کثیری
        - link "بازگشت به بالا" [ref=f1e315] [cursor=pointer]:
          - /url: "#top"
```

# Test source

```ts
  1   | import {test, expect} from '@playwright/test';
  2   | import {locales,isRTL} from '../i18n/routing';
  3   | 
  4   | for(const locale of locales) {
  5   |   for(const width of [390,768,1440]) {
  6   |     test(`${locale} renders and fits ${width}px`,async({page})=>{
  7   |       await page.setViewportSize({width,height:900});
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
> 19  |       expect(seen).toEqual([]);
      |                    ^ Error: expect(received).toEqual(expected) // deep equality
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
  108 |   await expect(page.locator('html')).toHaveClass(/\blenis-smooth\b/);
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
```