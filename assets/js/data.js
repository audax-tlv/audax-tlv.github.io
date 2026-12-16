/* All site content lives here. Edit texts, order and videos in this file only. */
window.SITE = {
  /* Bump after replacing images so browsers fetch the new files instead of cached ones */
  version: 41,

  /* Address of each work page: /work/<slug>/ and /en/work/<slug>/. An id without an entry here is its own slug.
     Never change a slug after it went live, people and search engines keep the link. */
  slugs: {
    nooshka: 'studio-nooshka', runi: 'reichman-university', maison: 'maison-du-miel', shani: 'shani-skin-care',
    raindrop: 'raindrop-production', legeneral: 'le-general',
    go: 'go-by-tnuva', loreal: 'loreal-men-expert', rubybay: 'ruby-bay', swim: 'swimwear',
    ww3: 'world-war-3', site: 'audax-launch-film',
    'film-aboutme': '30-crisis', 'film-firstday': 'first-day', 'film-statues': 'if-there-had-been-a-camera',
    'film-garden': 'lizzie-borden', 'film-kitchen': 'almoznino', 'film-football': 'world-cup-2026', 'film-studio': 'the-studio'
  },

  contact: {
    whatsapp: '972546984986',   // international format: no +, no leading 0, no dashes
    email: 'audax.tlv@gmail.com',
    instagram: 'https://www.instagram.com/barak__ai/'
  },

  /* Clips that play in the hero wall. Each opens its full video on click. */
  hero: ['sacara-2', 'snips-1', 'nooshka-1', 'particle-gravite', 'legeneral-1', 'spec-knife',
         'snips-3', 'particle-scent', 'sacara-3', 'spec-bali', 'film-garden', 'spec-go'],

  /* Footnote for clients marked adarena: true (made to the client's real brief in an AdArena competition).
     award (optional, per client): a result in that competition, added after the note */
  adarenaNote: 'הסרטונים נעשו לפי בריף אמיתי ועבור הלקוח עצמו, במסגרת תחרות בפלטפורמת AdArena.',

  /* Client projects, in display order. featured: true = big card. */
  clients: [
    {
      id: 'snips', name: 'Snips', logo: 'snips', adarena: true,
      tag: 'אפליקציית סטרימינג לסדרות קצרות',
      award: '"המעלית" זכה במקום ה-2 ו"סיפורים גדולים" במקום ה-4.',
      about: 'סדרת פרסומות לאפליקציית הסטרימינג Snips: סיפורים שלמים בתוך דקה, בדיוק כמו המוצר.',
      groups: [{ videos: [
        { id: 'snips-1', title: 'המעלית' },
        { id: 'snips-2', title: 'רגע קטן בשירותים' },
        { id: 'snips-3', title: 'סיפורים גדולים' }
      ]}]
    },
    {
      id: 'particle', name: 'Particle', logo: 'particle',
      tag: 'טיפוח לגבר',
      cover: ['particle-gravite', 'particle-scent', 'particle-barber'],
      about: 'פרסומות מוצר, קמפיין בושם וסרטוני UGC למותג הטיפוח האמריקאי Particle.',
      groups: [
        { videos: [
          { id: 'particle-gravite', title: 'Gravité · בושם' },
          { id: 'particle-scent', title: 'Gravité · הבושם מקרוב' },
          { id: 'particle-iefc', title: 'קרם מיצוק לעיניים' },
          { id: 'particle-barber', title: 'סרום נגד שיבה · המספרה' },
          { id: 'particle-podcast', title: 'סרום נגד שיבה · פודקאסט' }
        ]},
        { title: 'UGC', videos: [
          { id: 'particle-facecream', title: '6 סיבות · קרם פנים' },
          { id: 'particle-shampoo', title: '5 סיבות · שמפו' }
        ]}
      ]
    },
    {
      id: 'nooshka', name: 'Studio Nooshka', logo: 'nooshka',
      coverImage: 'nooshka-wide',
      tag: 'סטודיו לרהיטי בוטיק',
      about: 'סרטים ל-Studio Nooshka, סטודיו לרהיטי בוטיק: השקת קולקציית Dual, מהעץ הגולמי בנגרייה ועד הרהיט בבית, וסרטון לסדרת התמונות לבית.',
      groups: [{ videos: [
        { id: 'nooshka-1', title: 'Dual Collection' },
        { id: 'nooshka-2', title: 'סדרת התמונות לבית' }
      ]}]
    },
    {
      id: 'runi', name: 'Reichman University', logo: 'runi', adarena: true,
      tag: 'אקדמיה',
      award: 'הסרטון זכה במקום ה-8.',
      about: 'פרסומת לתואר ראשון באוניברסיטת רייכמן.',
      groups: [{ videos: [
        { id: 'runi-1', title: 'לימודי תואר ראשון' }
      ]}]
    },
    {
      /* Loi de Murphy is hidden until the client publishes it: add back
         { id: 'maison-murphy', title: 'Loi de Murphy' } (re-encode the newer, better file first).
         span: true would make this a full-width card (Barak preferred the regular size). */
      id: 'maison', name: 'Maison du Miel', logo: 'maison',
      cover: ['maison-marie-b', 'maison-marie', 'maison-marie-c'],
      tag: 'בשמים',
      about: 'סרטי מותג לבית הבשמים Maison du Miel.',
      groups: [{ videos: [
        { id: 'maison-marie', title: 'Marie Poudrée' },
        { id: 'maison-newton', title: 'Loi de Newton' }
      ]}]
    },
    {
      id: 'sacara', name: 'SACARA', logo: 'sacara', adarena: true,
      tag: 'בשמים',
      about: 'סדרת סרטוני מוצר לבשמים של SACARA.',
      groups: [{ videos: [
        { id: 'sacara-1', title: 'SACARA N°15' },
        { id: 'sacara-2', title: 'SACARA N°69' },
        { id: 'sacara-3', title: 'SACARA N°45' }
      ]}]
    },
    {
      id: 'shani', name: 'Shani Skin Care',
      tag: 'קוסמטיקה וטיפוח העור',
      about: 'סרטונים ל-Shani Skin Care, קליניקה לטיפולי פנים וטיפוח העור.',
      groups: [{ videos: [
        { id: 'shani-1', title: 'Shani Skin Care' },
        { id: 'shani-2', title: 'Skin Makeover Game' }
      ]}]
    },
    {
      /* LED screens for an event (the kfir-prod project). photos: stills shown under the videos */
      id: 'raindrop', name: 'Raindrop Production', logo: 'raindrop', coverImage: 'raindrop-next-card', coverPos: 'center top', coverPosPhone: 'center 42%',
      tag: 'הפקת אירועים · מסכי לד',
      about: 'אנימציה למסכי לד באירועים בהפקת Raindrop.',
      /* Each group is one event: title, about and photos per event */
      groups: [
        { title: 'NEXT · פיס ארנה ירושלים',
          about: 'ערב לפצועות ופצועי צה"ל וכוחות הביטחון בפיס ארנה בירושלים: המגדל המרכזי, מסכי הצד והקוביות בלופ של 50 שניות, ומסך הצד גם בגרסה עם סרטון.',
          videos: [
            { id: 'raindrop-5', title: 'המסך המרכזי' },
            { id: 'raindrop-6', title: 'מסך צד' },
            { id: 'raindrop-7', title: 'קובייה' },
            { id: 'raindrop-8', title: 'מסך צד עם סרטון' }
          ] },
        { title: 'יום הסידורים · FIDF',
          about: 'אירוע של FIDF לפצועי ופצועות צה"ל. עיצוב קיים קיבל חיים: מסך מרכזי ושני מסכי צד בלופ של 30 שניות, עם דגל מתנופף, ברק שעובר על הכותרת ותנועה עדינה בכל שכבה.',
          videos: [
            { id: 'raindrop-1', title: 'שלושת המסכים' },
            { id: 'raindrop-2', title: 'המסך המרכזי עם הסרטון' },
            { id: 'raindrop-3', title: 'מסך צד · FIDF' },
            { id: 'raindrop-4', title: 'מסך צד · האגודה למען החייל' }
          ],
          photos: [{ src: 'raindrop-live', caption: 'המסכים באולם' }] }
      ]
    },
    {
      id: 'deel', name: 'Deel', logo: 'deel', adarena: true,
      tag: 'HR וגיוס גלובלי',
      about: 'פרסומת לפלטפורמת ה-HR הגלובלית Deel.',
      groups: [{ videos: [
        { id: 'deel-1', title: 'Deel' }
      ]}]
    },
    {
      id: 'legeneral', name: 'Le Général', logo: 'legeneral', adarena: true,
      tag: 'נדל"ן יוקרה',
      about: 'סרטי תדמית לפרויקט המגורים Le Général.',
      groups: [{ videos: [
        { id: 'legeneral-1', title: 'Beyond the Sea' },
        { id: 'legeneral-2', title: 'Above the City' }
      ]}]
    }
  ],

  /* Self-initiated ads for real or imagined brands (not commissioned).
     wide: true = full-width card above the row (for horizontal videos).
     Row order = right to left on screen (RTL): GO, L'Oréal, Bali, Ruby Bay, Audi × Adidas, Knife, Swimwear. */
  spec: [
    { id: 'go', name: 'GO by Tnuva', tag: 'משקה חלבון', about: 'פרסומת למשקה החלבון GO של תנובה, שנוצרה כולה ב-AI.', groups: [{ videos: [{ id: 'spec-go', title: 'GO by Tnuva' }] }] },
    { id: 'loreal', name: "L'Oréal Men Expert", tag: 'דאודורנט לגבר', about: 'פרסומת לדאודורנט L\'Oréal Men Expert, שנוצרה כולה ב-AI.', groups: [{ videos: [{ id: 'spec-loreal', title: "L'Oréal Men Expert" }] }] },
    { id: 'bali', name: 'Bali', tag: 'משקה קוקוס', about: 'פרסומת למשקה הקוקוס Bali, שנוצרה כולה ב-AI.', groups: [{ videos: [{ id: 'spec-bali', title: 'Bali' }] }] },
    { id: 'rubybay', name: 'Ruby Bay', tag: 'אופנה', about: 'פרסומת למותג האופנה Ruby Bay, שנוצרה כולה ב-AI.', groups: [{ videos: [{ id: 'spec-rubybay', title: 'Ruby Bay' }] }] },
    { id: 'audi-adidas', name: 'Audi × Adidas', tag: 'פורמולה 1', about: 'פרסומת לשיתוף של Audi ו-Adidas בעולם הפורמולה 1, שנוצרה כולה ב-AI.', groups: [{ videos: [{ id: 'spec-audi-adidas', title: 'Audi × Adidas' }] }] },
    { id: 'knife', name: 'Knife', tag: 'סכין שף', about: 'פרסומת לסכין שף, שנוצרה כולה ב-AI.', groups: [{ videos: [{ id: 'spec-knife', title: 'Knife' }] }] },
    { id: 'swim', name: 'Swimwear', tag: 'קולקציית בגדי ים', about: 'שבעה סרטונים קצרים לקולקציית בגדי ים, שנוצרו כולם ב-AI.', groups: [{ videos: [
      { id: 'spec-swim-1', title: 'Swimwear 01' }, { id: 'spec-swim-2', title: 'Swimwear 02' },
      { id: 'spec-swim-3', title: 'Swimwear 03' }, { id: 'spec-swim-4', title: 'Swimwear 04' },
      { id: 'spec-swim-5', title: 'Swimwear 05' }, { id: 'spec-swim-6', title: 'Swimwear 06' },
      { id: 'spec-swim-7', title: 'Swimwear 07' }
    ]}] }
  ],

  /* Animation: promo and brand films made fully with AI (section 03). Same card shape as spec.
     Order = right to left on screen. */
  anims: [
    { id: 'ww3', name: 'מלחמת העולם השלישית?', scrim: true, tag: 'אנימציה בסגנון VOX', about: 'פרק 2 בסדרה "מחשבות לפני השינה": האם אנחנו כבר במלחמת העולם השלישית? אנימציית קולאז\' בסגנון VOX.',
      groups: [{ videos: [{ id: 'anim-ww3', title: 'מלחמת העולם השלישית?' }] }] },
    { id: 'casio', name: 'Casio', tag: 'סרט מותג באנימציה', about: 'סרט מותג ביוזמתי לשעון הקלאסי של Casio.',
      groups: [{ videos: [{ id: 'anim-casio', title: 'Casio · Seven Lines' }] }] },
    { id: 'cover', name: 'Cover', tag: 'פרומו באנימציה', coverPos: 'center top',
      about: 'סרטון פרומו באנימציה לאפליקציה Cover, שמרכזת פנסיה, חסכונות וביטוחים במקום אחד. נעשה כולו ב-AI, כולל הקריינות, ביוזמתי ולא לבקשת הלקוח.',
      groups: [{ videos: [{ id: 'anim-cover', title: 'Cover' }] }] },
    { id: 'site', name: 'AUDAX', tag: 'סרטון השקה לאתר החדש', about: 'סרטון ההשקה של האתר הזה: נקודה צהובה שמובילה בין העבודות באנימציה.',
      groups: [{ videos: [{ id: 'anim-site', title: 'AUDAX' }] }] }
  ],

  /* Short films and personal work. Order = right to left on screen. */
  films: [
    { id: 'film-aboutme', title: 'משבר גיל 30', tag: 'סיכום העשור שלי, מהצבא ועד היום', about: 'פרק 1 בסדרה "מחשבות לפני השינה": עשור שלם, מהצבא ועד גיל 30, בסיפור אישי.' },
    { id: 'film-firstday', title: 'היום הראשון', tag: 'פרק פיילוט', about: 'פרק פיילוט לסדרת דרמה שנוצר כולו ב-AI.' },
    { id: 'film-statues', title: 'אילו הייתה מצלמה', tag: 'יצירות מופת מהעבר, כאילו צולמו בזמן אמת', about: 'יצירות מופת מוכרות מהעבר, כאילו מישהו צילם אותן בזמן שנוצרו.' },
    { id: 'film-garden', title: 'ליזי בורדן', tag: "אומאז' לסדרה 'מפלצת: ליזי בורדן' של נטפליקס", about: 'אומאז\' לסדרה "מפלצת: ליזי בורדן" של נטפליקס, בסצנה שנוצרה כולה ב-AI.' },
    { id: 'film-kitchen', title: 'אלמוזנינו מקררים', tag: 'מערכון', about: 'מערכון קומי שנוצר כולו ב-AI, ובנוי על קטע אמיתי מתוך "בגג של יצחקי", פרק 31.' },
    { id: 'film-football', title: 'מונדיאל 2026', tag: 'סרט קצר', about: 'סרטון קצר על המשחק בין נבחרת צרפת לנבחרת ספרד במונדיאל 2026, והסוף שכל ישראלי היה רוצה.' },
    { id: 'film-studio', title: 'הסטודיו', tag: 'הכירו את הצוות שלי', about: 'הכירו את הצוות של הסטודיו שלי.' }
  ],

  process: [
    { title: 'בריף', text: 'שיחה קצרה על המותג, המטרה והקהל.' },
    { title: 'קונספט ותסריט', text: 'רעיון, תסריט ולוח השראה לאישור לפני שמתחילים לייצר.' },
    { title: 'הפקה', text: 'יצירת הדמויות, הסצנות והשוטים בכלי AI, עם שמירה על עקביות המותג.' },
    { title: 'עריכה וסאונד', text: 'עריכה, מוזיקה, סאונד וכתוביות.' },
    { title: 'מסירה', text: 'קבצים מוכנים לכל רשת, אנכי ואופקי.' }
  ]
};
