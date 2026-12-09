import type {Locale} from '@/i18n/routing';

export type PrivacyCopy = Record<
  'label' | 'title' | 'description' | 'policy' | 'allow' | 'deny' | 'close' | 'enabled' | 'disabled' | 'error',
  string
>;

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  en: {
    label: 'Privacy', title: 'Privacy settings',
    description: 'With your permission, Microsoft Clarity uses analytics cookies and records how you interact with the site, such as clicks and scrolling, to help improve it. You can change your choice here at any time.',
    policy: 'Microsoft Privacy Statement', allow: 'Allow analytics', deny: 'Disable analytics', close: 'Close',
    enabled: 'Analytics is on.', disabled: 'Analytics is off.', error: 'Your browser could not save this choice.',
  },
  fa: {
    label: 'حریم خصوصی', title: 'تنظیمات حریم خصوصی',
    description: 'اگر اجازه بدهید، Microsoft Clarity از کوکی‌های تحلیلی استفاده می‌کند و تعامل شما با سایت، مانند کلیک و پیمایش، را ثبت می‌کند تا بتوانیم سایت را بهبود دهیم. هر زمان می‌توانید انتخابتان را از همین‌جا تغییر دهید.',
    policy: 'بیانیهٔ حریم خصوصی مایکروسافت', allow: 'فعال‌کردن تحلیل بازدید', deny: 'غیرفعال‌کردن تحلیل بازدید', close: 'بستن',
    enabled: 'تحلیل بازدید فعال است.', disabled: 'تحلیل بازدید غیرفعال است.', error: 'مرورگر نتوانست انتخاب شما را ذخیره کند.',
  },
  ar: {
    label: 'الخصوصية', title: 'إعدادات الخصوصية',
    description: 'بإذنك، يستخدم Microsoft Clarity ملفات تعريف ارتباط للتحليلات ويسجّل تفاعلك مع الموقع، مثل النقر والتمرير، للمساعدة في تحسينه. يمكنك تغيير اختيارك هنا في أي وقت.',
    policy: 'بيان خصوصية Microsoft', allow: 'السماح بالتحليلات', deny: 'إيقاف التحليلات', close: 'إغلاق',
    enabled: 'التحليلات مفعّلة.', disabled: 'التحليلات متوقفة.', error: 'تعذّر على المتصفح حفظ اختيارك.',
  },
  de: {
    label: 'Datenschutz', title: 'Datenschutzeinstellungen',
    description: 'Mit Ihrer Einwilligung verwendet Microsoft Clarity Analyse-Cookies und zeichnet auf, wie Sie die Website nutzen, etwa durch Klicks und Scrollen. Das hilft uns, die Website zu verbessern. Sie können Ihre Auswahl hier jederzeit ändern.',
    policy: 'Microsoft-Datenschutzerklärung', allow: 'Analyse erlauben', deny: 'Analyse deaktivieren', close: 'Schließen',
    enabled: 'Die Analyse ist aktiv.', disabled: 'Die Analyse ist deaktiviert.', error: 'Ihr Browser konnte die Auswahl nicht speichern.',
  },
  fr: {
    label: 'Confidentialité', title: 'Paramètres de confidentialité',
    description: 'Avec votre accord, Microsoft Clarity utilise des cookies d’analyse et enregistre vos interactions avec le site, comme les clics et le défilement, pour nous aider à l’améliorer. Vous pouvez modifier votre choix ici à tout moment.',
    policy: 'Déclaration de confidentialité de Microsoft', allow: 'Autoriser la mesure d’audience', deny: 'Désactiver la mesure d’audience', close: 'Fermer',
    enabled: 'La mesure d’audience est activée.', disabled: 'La mesure d’audience est désactivée.', error: 'Votre navigateur n’a pas pu enregistrer votre choix.',
  },
  es: {
    label: 'Privacidad', title: 'Configuración de privacidad',
    description: 'Con tu permiso, Microsoft Clarity utiliza cookies de análisis y registra cómo interactúas con el sitio, por ejemplo, al hacer clic o desplazarte, para ayudarnos a mejorarlo. Puedes cambiar tu elección aquí en cualquier momento.',
    policy: 'Declaración de privacidad de Microsoft', allow: 'Permitir el análisis', deny: 'Desactivar el análisis', close: 'Cerrar',
    enabled: 'El análisis está activado.', disabled: 'El análisis está desactivado.', error: 'Tu navegador no pudo guardar esta elección.',
  },
  zh: {
    label: '隐私', title: '隐私设置',
    description: '经您同意，Microsoft Clarity 会使用分析 Cookie，并记录您在网站上的点击、滚动等操作，以帮助我们改进网站。您可以随时在此更改选择。',
    policy: 'Microsoft 隐私声明', allow: '允许网站分析', deny: '关闭网站分析', close: '关闭',
    enabled: '网站分析已开启。', disabled: '网站分析已关闭。', error: '浏览器无法保存您的选择。',
  },
  ja: {
    label: 'プライバシー', title: 'プライバシー設定',
    description: '同意すると、Microsoft Clarity が分析用 Cookie を使用し、クリックやスクロールなどの操作を記録して、サイトの改善に役立てます。設定はいつでもここで変更できます。',
    policy: 'Microsoft プライバシー ステートメント', allow: 'アクセス解析を許可', deny: 'アクセス解析を無効にする', close: '閉じる',
    enabled: 'アクセス解析は有効です。', disabled: 'アクセス解析は無効です。', error: 'ブラウザーが設定を保存できませんでした。',
  },
  ru: {
    label: 'Конфиденциальность', title: 'Настройки конфиденциальности',
    description: 'С вашего разрешения Microsoft Clarity использует аналитические файлы cookie и записывает ваши действия на сайте, например клики и прокрутку. Это помогает улучшать сайт. Вы можете изменить свой выбор здесь в любое время.',
    policy: 'Заявление о конфиденциальности Microsoft', allow: 'Разрешить аналитику', deny: 'Отключить аналитику', close: 'Закрыть',
    enabled: 'Аналитика включена.', disabled: 'Аналитика отключена.', error: 'Браузер не смог сохранить ваш выбор.',
  },
  tr: {
    label: 'Gizlilik', title: 'Gizlilik ayarları',
    description: 'İzninizle Microsoft Clarity, siteyi iyileştirmemize yardımcı olmak için analiz çerezleri kullanır ve tıklama, kaydırma gibi site etkileşimlerinizi kaydeder. Seçiminizi istediğiniz zaman buradan değiştirebilirsiniz.',
    policy: 'Microsoft Gizlilik Bildirimi', allow: 'Analize izin ver', deny: 'Analizi kapat', close: 'Kapat',
    enabled: 'Analiz açık.', disabled: 'Analiz kapalı.', error: 'Tarayıcınız bu seçimi kaydedemedi.',
  },
};
