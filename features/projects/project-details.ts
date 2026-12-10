import type {Locale} from '@/i18n/routing';
import type {ProjectId} from './projects';

type DetailItem = [title: string, description: string];

export type ProjectShot = {
  src: string;
  alt: string;
  title: string;
  description?: string;
};

type ExtraSections = {
  gallery?: ProjectShot[];
  architecture?: DetailItem[];
  quality?: DetailItem[];
  outcomes?: DetailItem[];
  learnings?: DetailItem[];
};

type CaseEntry = ExtraSections & {
  summary: string;
  panels?: DetailItem[];
  tools: string[];
  work: DetailItem[];
  challenges: DetailItem[];
};

const studies = {
  "en": {
    "lyndom": {
      "summary": "I develop and maintain frontend workflows across the store, management and client panels, with a focus on work that spans several ERP departments.",
      "panels": [
        ["Store", "Purchasing, sales, inventory, and related operations."],
        ["Management", "Centralized management of stores."],
        ["Client", "Dedicated customer portal."]
      ],
      "tools": [
        "React",
        "TypeScript",
        "REST APIs",
        "React Hook Form",
        "Zod"
      ],
      "work": [
        [
          "Sales and document workflows",
          "Built and refined Quote and Sales Order screens, document actions, lookup modals and status-dependent editing. Connected line items, freight and confirmations to the corresponding workflow steps."
        ],
        [
          "Production and inventory",
          "Worked on component-unit item selection, BOM material-group checks, production workflow revisions and Traveler document settings. Put validation near the input that needs attention."
        ],
        [
          "Shipping and approval states",
          "Refined shipment creation, checks for material readiness, and approval views. Updated the relevant table and counters after successful actions."
        ]
      ],
      "challenges": [
        [
          "Avoid stale or premature actions",
          "Validated selected units and quantities before sending requests. Kept edits available after a failed request and refreshed affected records after successful mutations."
        ],
        [
          "Keep roles and states consistent",
          "Aligned action availability with the API state and showed a reason when confirmation, conversion or editing was unavailable."
        ]
      ]
    },
    "phocus": {
      "summary": "My scope in the existing Phocus ERP was frontend debugging and regression analysis.",
      "tools": [
        "Frontend debugging",
        "UI state",
        "API response inspection"
      ],
      "work": [
        [
          "Reproduce defects",
          "Traced the affected action from the list, modal or detail screen and recorded which record state caused it."
        ],
        [
          "Compare UI and API behavior",
          "Checked how the affected view presented received data, errors, and action availability."
        ]
      ],
      "challenges": [
        [
          "Narrow down the source",
          "Distinguished inconsistent frontend state from a backend contract issue before applying a focused change."
        ]
      ]
    },
    "product-matrix": {
      "summary": "I built frontend features for the Product Matrix spreadsheet, including editing, formulas and working with large tables.",
      "tools": [
        "HyperFormula",
        "Web Workers",
        "Editable data grid",
        "Virtual rendering",
        "Excel export"
      ],
      "work": [
        [
          "Spreadsheet editing",
          "Implemented inline editing, copy and paste, drag-to-fill, dynamic columns and cell or column formulas. Added filtering, sorting and bulk row selection."
        ],
        [
          "Drafts and history",
          "Added draft saving and recovery, snapshot and version history, and duplicate detection before saving. Integrated suggestions into the editing flow."
        ],
        [
          "Export and large datasets",
          "Preserved formulas in Excel export. Virtualized the grid and moved formula computation into a Web Worker."
        ]
      ],
      "challenges": [
        [
          "Keep editing responsive",
          "Separated formula calculation from rendering so the grid can keep responding while results are being calculated."
        ],
        [
          "Protect data during edits",
          "Designed recovery and pre-save duplicate checks around a workflow where users can change many cells at once."
        ]
      ]
    },
    "website-builder": {
      "summary": "I developed the frontend configuration workspace for managing a site’s template, visual settings, content and preview.",
      "tools": [
        "React",
        "TypeScript",
        "REST APIs",
        "Responsive preview"
      ],
      "work": [
        [
          "Appearance and layout",
          "Implemented template and theme options, logo and visual settings, sliders, and settings for the navigation bar and footer."
        ],
        [
          "Page and section editing",
          "Built separate screens for pages, About Us, Contact Us, policies and blog. Connected settings to the API and added previews with real data for desktop and mobile."
        ],
        [
          "Configuration across the store",
          "Worked on settings for lead times, store email integration, Traveler documents, and workflow and notification controls."
        ]
      ],
      "challenges": [
        [
          "Make completion visible",
          "Used independent settings sections and progress or validation states to show what still needs attention."
        ],
        [
          "Keep preview and editor understandable",
          "Separated preview from editing and loaded the relevant saved settings for each section."
        ]
      ]
    },
    "gov-portal": {
      "summary": "My contribution was in frontend development for the Government Science & Technology Portal.",
      "tools": [
        "Frontend"
      ],
      "work": [
        [
          "Frontend scope",
          "The portfolio entry covers the public portal interface."
        ]
      ],
      "challenges": []
    },
    "affiliate": {
      "summary": "Frontend work on the Persian Affiliate Marketing Platform landing page and its entry points.",
      "tools": [
        "RTL layout",
        "Frontend UI"
      ],
      "work": [
        [
          "Landing page",
          "Implemented the right-to-left presentation of the storefront introduction, page navigation and registration entry points."
        ],
        [
          "Content sections",
          "Structured the summary counters and primary actions as distinct, readable sections."
        ]
      ],
      "challenges": [
        [
          "Maintain a clear visual hierarchy",
          "Grouped registration and store actions and kept the key buttons legible alongside the hero illustration."
        ]
      ]
    },
    "os-lab": {
      "summary": "Frontend work on the Operating Systems Lab website, covering public information and entry points for lab services.",
      "tools": [
        "RTL layout",
        "Frontend UI"
      ],
      "work": [
        [
          "Service navigation",
          "Presented lab services, sample reports and test-result entry points with clear links."
        ],
        [
          "Request entry points",
          "Placed the device submission action and sample report link together in the hero."
        ]
      ],
      "challenges": [
        [
          "Keep the available actions easy to find",
          "Separated device submission, report reading and test results through explicit labels and navigation."
        ]
      ]
    },
    "mail-service": {
      "summary": "I work on the frontend of Lyndom Mail and its connection to store email settings.",
      "tools": [
        "REST APIs",
        "Zoho OAuth",
        "Mailbox UI"
      ],
      "work": [
        [
          "Mailbox and attachments",
          "Worked on mailbox navigation, message views and attachment flows. Mapped the UI to the available mailbox and attachment APIs."
        ],
        [
          "Account setup",
          "Implemented parts of the store email settings flow, including address management, labels, access and the Zoho authorization redirect."
        ]
      ],
      "challenges": [
        [
          "Complete approval after an external redirect",
          "Separated the public OAuth callback from authenticated routes, then returned users to mail settings after completion."
        ]
      ]
    },
    "signal-kala": {
      "summary": "Frontend work for Signal Kala, including the public search interface and Online Sell integration.",
      "tools": [
        "REST APIs",
        "Search UI",
        "Online Sell"
      ],
      "work": [
        [
          "Public discovery",
          "Worked with part search, the results interface, and links from the search landing page."
        ],
        [
          "Integration in the existing panel",
          "The panel integration scope covers the shared API types, the backend flow, and the existing Online Sell controls."
        ]
      ],
      "challenges": [
        [
          "Fit an existing workflow",
          "Kept search and operator actions separate and matched the existing panel’s patterns when connecting API states to UI controls."
        ]
      ]
    },
    "beauty-shop": {
      "summary": "A frontend project for a beauty e-commerce storefront.",
      "tools": [
        "Frontend",
        "Storefront UI"
      ],
      "work": [
        [
          "Storefront scope",
          "The portfolio entry covers the customer-facing storefront interface."
        ]
      ],
      "challenges": []
    }
  },
  "fa": {
    "lyndom": {
      "summary": "فرانت پنل‌های استور، مدیریت و کلاینت را توسعه می‌دهم و روی گردش‌کارهایی کار می‌کنم که بین دپارتمان‌های مختلف ERP مشترک‌اند.",
      "panels": [
        ["استور (Store)", "پنل خرید، فروش و مدیریت انبار."],
        ["منیجمنت (Management)", "پنل مدیریت استورها."],
        ["کلاینت (Client)", "پنل اختصاصی مشتریان."]
      ],
      "tools": [
        "React",
        "TypeScript",
        "REST API",
        "React Hook Form",
        "Zod"
      ],
      "work": [
        [
          "فروش و کار با اسناد",
          "صفحه‌های Quote و Sales Order، عملیات سند، مدال‌های انتخاب و ویرایش وابسته به وضعیت را توسعه دادم. آیتم‌ها، فریت و تأییدها را به مرحله‌ی مربوط در گردش‌کار متصل کردم."
        ],
        [
          "تولید و موجودی",
          "روی انتخاب آیتم برای Component Unit، کنترل گروه متریال در BOM، انتشار نسخه‌های گردش‌کار تولید و تنظیمات سند Traveler کار کردم. بررسی ورودی‌ها را نزدیک به همان فیلدی قرار دادم که نیاز به اصلاح دارد."
        ],
        [
          "ارسال و تأییدها",
          "فرایند ساخت ارسال، بررسی آمادگی متریال و نمایش تأییدهای در انتظار را بهبود دادم. بعد از هر عملیات موفق، جدول و شمارنده‌ی مربوط به همان عملیات به‌روز می‌شوند."
        ]
      ],
      "challenges": [
        [
          "جلوگیری از ثبت زودهنگام و داده‌ی قدیمی",
          "انتخاب Unit و مقدار آیتم را قبل از ثبت بررسی کردم. بعد از خطای درخواست، اطلاعات فرم باقی می‌ماند و پس از موفقیت، رکوردها و لیست‌های مرتبط تازه‌سازی می‌شوند."
        ],
        [
          "هماهنگی وضعیت عملیات با API",
          "شرط فعال بودن تأیید، تبدیل و ویرایش را با وضعیت دریافتی هماهنگ کردم و برای اقدام‌های غیرفعال دلیل قابل‌فهم گذاشتم."
        ]
      ]
    },
    "phocus": {
      "summary": "سهم من در Phocus ERP عیب‌یابی فرانت‌اند و بررسی خطاهای پروژه‌ی موجود بود.",
      "tools": [
        "دیباگ فرانت‌اند",
        "وضعیت رابط کاربری",
        "بررسی پاسخ API"
      ],
      "work": [
        [
          "بازسازی خطا",
          "مسیر خطا را از لیست، مدال یا صفحه‌ی جزئیات دنبال کردم و وضعیت رکوردی را که خطا در آن رخ می‌داد مشخص کردم."
        ],
        [
          "مقایسه‌ی رفتار رابط و API",
          "بررسی کردم صفحه‌ی درگیر داده، خطا و امکان انجام عملیات را بر اساس پاسخ دریافتی چطور نمایش می‌دهد."
        ]
      ],
      "challenges": [
        [
          "پیدا کردن منشأ مشکل",
          "پیش از اصلاح، بررسی کردم که ایراد از وضعیت رابط کاربری است یا از قرارداد API."
        ]
      ]
    },
    "product-matrix": {
      "summary": "فیچرهای فرانت‌اند جدول اکسل‌مانند ماتریکس را برای ویرایش داده، فرمول‌نویسی و کار با جدول‌های بزرگ پیاده کردم.",
      "tools": [
        "HyperFormula",
        "Web Workers",
        "Editable data grid",
        "Virtual rendering",
        "Excel export"
      ],
      "work": [
        [
          "ویرایش مستقیم جدول",
          "ویرایش سلول، کپی و پیست، پرکردن با درگ، مدیریت ستون پویا و فرمول‌های سلولی و ستونی را پیاده کردم. فیلتر، مرتب‌سازی و انتخاب چند ردیف هم در همان محیط انجام می‌شوند."
        ],
        [
          "پیش‌نویس و تاریخچه",
          "ذخیره و بازیابی پیش‌نویس، اسنپ‌شات و تاریخچه‌ی نسخه‌ها را اضافه کردم. هنگام ذخیره داده‌های تکراری بررسی می‌شوند و پیشنهادها در همان مسیر ویرایش در دسترس‌اند."
        ],
        [
          "خروجی و جدول‌های بزرگ",
          "خروجی Excel را با حفظ فرمول‌ها پیاده کردم، رندر جدول را مجازی کردم و محاسبات فرمول‌ها را به Web Worker منتقل کردم."
        ]
      ],
      "challenges": [
        [
          "روان ماندن ویرایش",
          "محاسبات فرمول را از رندر جدا کردم تا جدول هنگام محاسبه همچنان به تعامل کاربر پاسخ بدهد."
        ],
        [
          "حفظ داده هنگام تغییر گروهی",
          "با بازیابی پیش‌نویس و بررسی داده‌ی تکراری پیش از ثبت، مسیر ویرایش چندین سلول را قابل بازیابی کردم."
        ]
      ]
    },
    "website-builder": {
      "summary": "فرانت پنل تنظیمات سایت را برای مدیریت قالب، ظاهر، محتوا و پیش‌نمایش پیاده کردم.",
      "tools": [
        "React",
        "TypeScript",
        "REST API",
        "Responsive preview"
      ],
      "work": [
        [
          "ظاهر و ساختار سایت",
          "انتخاب قالب، تنظیمات تم و لوگو، اسلایدر و تنظیمات نوار ناوبری و فوتر را در بخش‌های مجزا پیاده کردم."
        ],
        [
          "ویرایش محتوا و پیش‌نمایش",
          "مدیریت صفحات، درباره‌ی ما، تماس، شرایط و بلاگ را به API متصل کردم. پیش‌نمایش با داده‌ی واقعی برای اندازه‌ی دسکتاپ و موبایل آماده شد."
        ],
        [
          "تنظیمات مشترک استور",
          "روی تنظیمات Lead Time، ایمیل استور، سند Traveler و کنترل‌های گردش‌کار و اعلان‌ها هم کار کردم."
        ]
      ],
      "challenges": [
        [
          "شفافیت وضعیت تنظیمات",
          "برای هر بخش، وضعیت مستقل و اعتبارسنجی گذاشتم تا کاربر ببیند چه چیزی هنوز نیاز به تکمیل دارد."
        ],
        [
          "جدا کردن پیش‌نمایش از ویرایش",
          "ویرایش و پیش‌نمایش را در دو فضای جدا قرار دادم و برای هر بخش فقط تنظیمات مرتبط را بارگذاری کردم."
        ]
      ]
    },
    "gov-portal": {
      "summary": "روی توسعه‌ی فرانت‌اند پرتال علم و فناوری کار کردم.",
      "tools": [
        "فرانت‌اند"
      ],
      "work": [
        [
          "دامنه‌ی کار",
          "این پروژه در پورتفولیو، رابط کاربری عمومی پرتال را پوشش می‌دهد."
        ]
      ],
      "challenges": []
    },
    "affiliate": {
      "summary": "روی فرانت‌اند صفحه‌ی فارسی افیلیت و مسیرهای ورود به فروشگاه و ثبت‌نام کار کردم.",
      "tools": [
        "چیدمان راست‌چین",
        "رابط کاربری"
      ],
      "work": [
        [
          "صفحه‌ی معرفی",
          "چیدمان فارسی، ناوبری صفحه و ورودی ثبت‌نام را در طراحی صفحه کنار هم قرار دادم."
        ],
        [
          "نمایش اطلاعات و فراخوان‌ها",
          "آمار خلاصه و دکمه‌های اصلی را در بخش‌های مشخص چیدم تا وظیفه‌ی هر قسمت واضح باشد."
        ]
      ],
      "challenges": [
        [
          "خوانایی در کنار تصویر",
          "دکمه‌های ورود به فروشگاه و ثبت‌نام را در کنار تصویر اصلی واضح و قابل‌تشخیص نگه داشتم."
        ]
      ]
    },
    "os-lab": {
      "summary": "روی فرانت‌اند سایت آزمایشگاه سیستم عامل، نمایش اطلاعات و مسیرهای ورود به خدمات کار کردم.",
      "tools": [
        "چیدمان راست‌چین",
        "رابط کاربری"
      ],
      "work": [
        [
          "دسترسی به خدمات",
          "خدمات، گزارش نمونه و مسیر نتایج تست را با لینک‌های مشخص در دسترس گذاشتم."
        ],
        [
          "مسیر ارسال دستگاه",
          "دکمه‌ی ارسال دستگاه برای تست را کنار لینک گزارش نمونه در بخش اصلی قرار دادم."
        ]
      ],
      "challenges": [
        [
          "تمایز مسیرهای مختلف",
          "با عنوان و جای مشخص برای هر اقدام، ارسال دستگاه، مشاهده‌ی گزارش و دیدن نتیجه‌ی تست را از هم قابل تشخیص کردم."
        ]
      ]
    },
    "mail-service": {
      "summary": "روی فرانت Lyndom Mail و اتصال آن به تنظیمات ایمیل استور کار کردم.",
      "tools": [
        "REST API",
        "Zoho OAuth",
        "رابط Mailbox"
      ],
      "work": [
        [
          "ایمیل و پیوست",
          "دامنه‌ی کار شامل ناوبری صندوق، نمایش پیام و اتصال جریان پیوست به API است."
        ],
        [
          "تنظیم حساب",
          "روی تنظیمات آدرس ایمیل، لیبل، دسترسی و هدایت کاربر به مرحله‌ی مجوز Zoho کار کردم."
        ]
      ],
      "challenges": [
        [
          "بازگشت از مجوز Zoho",
          "مسیر عمومی OAuth callback را از مسیرهای نیازمند ورود جدا کردم تا کاربر بعد از تکمیل مجوز به تنظیمات ایمیل برگردد."
        ]
      ]
    },
    "signal-kala": {
      "summary": "سهم من در فرانت سیگنال کالا شامل رابط جست‌وجوی عمومی و مسیر اتصال به Online Sell است.",
      "tools": [
        "REST API",
        "رابط جست‌وجو",
        "Online Sell"
      ],
      "work": [
        [
          "جست‌وجوی عمومی",
          "روی جست‌وجوی قطعات، نمایش نتایج و مسیرهای ورودی از صفحه‌ی اصلی کار کردم."
        ],
        [
          "اتصال به پنل",
          "دامنه‌ی اتصال به پنل شامل قراردادهای شیرد، مراحل تعریف‌شده در بکند و کنترل‌های موجود در منوی Online Sell است."
        ]
      ],
      "challenges": [
        [
          "هماهنگی با الگوی پنل",
          "برای اتصال وضعیت‌های API به کنترل‌های رابط، جست‌وجوی عمومی و اقدامات کاربر پنل را در مسیرهای جدا در نظر گرفتم."
        ]
      ]
    },
    "beauty-shop": {
      "summary": "پروژه‌ی فرانت‌اند فروشگاه آنلاین محصولات آرایشی.",
      "tools": [
        "فرانت‌اند",
        "رابط فروشگاه"
      ],
      "work": [
        [
          "دامنه‌ی کار",
          "این پروژه در پورتفولیو، رابط کاربری فروشگاه را از سمت مشتری پوشش می‌دهد."
        ]
      ],
      "challenges": []
    }
  }
} satisfies Record<'en' | 'fa', Record<ProjectId, CaseEntry>>;

const extensions: Record<'fa' | 'en', Partial<Record<ProjectId, ExtraSections>>> = {
  fa: {
    lyndom: {
      architecture: [
        ['قرارداد API و لایه‌ی فرم', 'وضعیت‌های دریافتی تعیین می‌کنند چه فرم یا عملیاتی در دسترس باشد. اعتبارسنجی پرسش‌هایی مثل امکان ویرایش یا تبدیل سند را نزدیک به همان عملیات نگه می‌دارد.'],
        ['همگام‌سازی بعد از ثبت', 'بعد از موفقیت درخواست، جزئیات رکورد، جدول یا شمارنده‌ی مربوط دوباره خوانده می‌شود تا کاربر نتیجه‌ی اقدام را ببیند.'],
      ],
      quality: [
        ['سناریوهای Quote و Sales Order', 'مقدار صفر یا اعشاری، تکرار Group/Sort، تأیید هم‌زمان چند ردیف و خطا بعد از Unlock از سناریوهای بررسی فرانت‌اند بودند.'],
        ['خطا و بازیابی فرم', 'مسیر ثبت ناموفق، تغییر Unit و ثبت قبل از کامل شدن درخواست را بررسی کردم تا فرم اطلاعات کاربر را حفظ کند و دلیل توقف روشن باشد.'],
      ],
      outcomes: [['به‌روزرسانی مستقیم در رابط', 'بعد از افزودن، حذف یا ثبت موفق، نمای مرتبط بدون رفرش دستی صفحه به‌روز می‌شود.']],
      learnings: [['مرز اعتبارسنجی فرانت و بکند', 'قانونی که به وضعیت واقعی سند وابسته است باید در رابط قابل‌فهم باشد و در API هم اعمال شود.']],
    },
    'product-matrix': {
      architecture: [
        ['ویرایش در گرید', 'ورودی مستقیم، Paste و Drag Fill از داخل جدول شروع می‌شوند و تغییر را در سلول یا محدوده‌ی انتخاب‌شده اعمال می‌کنند.'],
        ['محاسبه‌ی جدا از رندر', 'HyperFormula محاسبه‌ی فرمول‌ها را انجام می‌دهد و Web Worker آن را از مسیر رندر گرید جدا می‌کند.'],
        ['ذخیره، تاریخچه و خروجی', 'کنترل داده‌ی تکراری پیش از ثبت، پیش‌نویس و نسخه‌ها در مسیر ذخیره قرار دارند. خروجی Excel فرمول‌ها را همراه داده نگه می‌دارد.'],
      ],
      quality: [['مسیرهای حساس ویرایش', 'حفظ فرمول در خروجی، بازیابی پیش‌نویس و تشخیص تکراری‌ها قبل از ذخیره را در طراحی مسیر ویرایش پوشش دادم.']],
      outcomes: [['رندر محدود به ردیف‌های قابل مشاهده', 'با رندر مجازی، جدول برای نمایش یک بخش از داده مجبور به ساخت تمام ردیف‌ها در DOM نیست.']],
      learnings: [['تفکیک هزینه‌ی محاسبه از نمایش', 'محاسبه‌ی فرمول و نمایش ردیف‌ها دو هزینه‌ی مستقل‌اند. جدا کردن آن‌ها اجازه می‌دهد هرکدام را متناسب با گلوگاه خودش بهبود بدهم.']],
    },
    'website-builder': {
      architecture: [['تنظیمات مستقل و پیش‌نمایش', 'هر دسته‌ی تنظیمات داده و اعتبارسنجی خودش را دارد. پیش‌نمایش سایت داده‌های واقعی را در چیدمان دسکتاپ یا موبایل نشان می‌دهد.']],
      outcomes: [['وضعیت قابل مشاهده‌ی تنظیمات', 'کاربر می‌تواند بخش ناقص را پیدا کند و تغییرات ظاهری یا محتوایی را در پیش‌نمایش بررسی کند.']],
    },
    'mail-service': {
      architecture: [['بازگشت از OAuth', 'تکمیل مجوز Zoho در مسیر عمومی انجام می‌شود و بعد از آن کاربر به تنظیمات ایمیل برمی‌گردد.']],
    },
  },
  en: {
    lyndom: {
      architecture: [
        ['API contracts and forms', 'Available actions follow the state returned by the API. Form validation stays close to the edit, confirmation or conversion it applies to.'],
        ['State after a mutation', 'After a successful request, the relevant record, table or counter is refreshed so the interface reflects the result.'],
      ],
      quality: [
        ['Quote and Sales Order scenarios', 'Frontend checks covered zero and fractional quantities, duplicate group or sort values, simultaneous confirmations and editing after Unlock.'],
        ['Failure and recovery', 'I checked failed saves, unit changes and early submission so form values remain available and the reason for blocking an action is clear.'],
      ],
      outcomes: [['Visible updates after changes', 'The relevant view refreshes after a successful add, delete or save without requiring a manual page refresh.']],
      learnings: [['Frontend and API validation boundaries', 'Rules based on the actual document state need to be understandable in the UI and enforced by the API.']],
    },
    'product-matrix': {
      architecture: [
        ['Grid editing', 'Direct edits, paste and drag fill start in the spreadsheet and apply to the active cell or selection.'],
        ['Calculation outside rendering', 'HyperFormula computes formulas and a Web Worker keeps the computation away from the grid’s rendering path.'],
        ['Persistence, history and export', 'The save flow handles duplicate checks, drafts and versions. Excel export keeps formulas with the data.'],
      ],
      quality: [['Editing edge cases', 'The editing flow covers formula preservation on export, draft recovery and duplicate detection before saving.']],
      outcomes: [['Render the visible rows', 'Virtual rendering lets the grid show the current window without placing every row in the DOM.']],
      learnings: [['Separate computation and display costs', 'Formula computation and rendering are distinct workloads. Separating them lets each be improved at its own bottleneck.']],
    },
    'website-builder': {
      architecture: [['Independent settings and preview', 'Each settings group has its own data and validation. Desktop and mobile previews display real site data.']],
      outcomes: [['Visible configuration status', 'Users can identify an incomplete section and check visual or content changes in the preview.']],
    },
    'mail-service': {
      architecture: [['OAuth callback', 'Zoho authorization completes on a public callback route, then sends the user back to their mail settings.']],
    },
  },
};

export const detailLanguage = (locale: Locale) => locale === 'fa' ? 'fa' : 'en';
export function getCaseStudy(locale: Locale, id: ProjectId): CaseEntry {
  const language = detailLanguage(locale);
  return {...studies[language][id], ...extensions[language][id]};
}
