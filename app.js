/**
 * ============================================================================
 * البوابة الرسمية — مدرسة بني مزار الثانوية الجديدة بنين (شرق المحطة)
 * المحرك التفاعلي المعماري والمرصد الحي (CARBON-X DRY Architecture v7)
 * ============================================================================
 */

const SVG_ICONS = {
  arabic: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  math: `<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 2 22 22 22 12 2"/><line x1="12" y1="10" x2="12" y2="16"/></svg>`,
  science: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 2v7.31"/><path d="M14 9.3V1.99"/><path d="M8.5 2h7"/><path d="M14 9.3a6.5 6.5 0 1 1-4 0"/><line x1="5.52" y1="16" x2="18.48" y2="16"/></svg>`,
  languages: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  humanities: `<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="3" y1="22" x2="21" y2="22"/><line x1="6" y1="18" x2="6" y2="11"/><line x1="10" y1="18" x2="10" y2="11"/><line x1="14" y1="18" x2="14" y2="11"/><line x1="18" y1="18" x2="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  sports: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  graduation: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 3 3 6 3s6-1 6-3v-5"/></svg>`,
  faculty: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  campus: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="1"/><path d="M9 4v16M3 12h18"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrowOut: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 17L7 7M17 7H7v10"/></svg>`,
  modalOpen: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 10h8M8 14h5"/></svg>`,
};

const APP_DATA = {
  fbConfig: {
    groupUrl: "https://facebook.com/groups/alsanay2014/",
    groupName: "جروب مدرسة بني مزار الثانوية بنين الرسمي (alsanay2014)",
  },

  heroScenes: [
    {
      code: "FIG. 01",
      src: "assets/images/morning-assembly.jpg",
      alt: "اصطفاف طلاب ومعلمي مدرسة بني مزار الثانوية الجديدة بنين في طابور الصباح",
      label: "طابور الصباح",
      title: "طابور الصباح والفناء المركزي",
      meta: "الاصطفاف اليومي وتحية علم مصر — ٧:٣٠ صباحاً",
      pos: "center 64%",
    },
    {
      code: "FIG. 02",
      src: "assets/images/school-facade.jpg",
      alt: "واجهة مدرسة بني مزار الثانوية الجديدة بنين وعلم مصر",
      label: "الواجهة الرئيسية",
      title: "العمارة المدرسية وعلم الجمهورية",
      meta: "مبنى شرق المحطة ذو الكاسرات الشمسية",
      pos: "center 40%",
    },
    {
      code: "FIG. 03",
      src: "assets/images/sports-field.jpg",
      alt: "الملعب الخماسي النجيل الصناعي بالمدرسة",
      label: "الملعب الأولمبي",
      title: "الملعب الخماسي بالنجيل الصناعي",
      meta: "جدارية الألعاب الأولمبية والأنشطة الرياضية",
      pos: "center 58%",
    },
  ],

  metrics: [
    { code: "01", title: "+١٥٠٠ طالب مقيد", desc: "الصفوف الأول والثاني والثالث الثانوي", icon: SVG_ICONS.graduation },
    { code: "02", title: "كبار المعلمين والخبراء", desc: "إشراف أكاديمي لجميع الشعب العلمية والأدبية", icon: SVG_ICONS.faculty },
    { code: "03", title: "١٦ بوابة ومنصة رسمية", desc: "كيريو للبرمجة وسبريكس وبوابة المعلمين", icon: SVG_ICONS.campus },
    { code: "04", title: "شرق المحطة — بني مزار", desc: "موقع مركزي بجوار محطة السكة الحديد", icon: SVG_ICONS.pin },
  ],

  visionPillars: [
    {
      num: "01",
      title: "التفوق العلمي والأكاديمي",
      desc: "رعاية متكاملة لطلاب الشعبتين العلمية (علوم ورياضة) والأدبية ومعامل مجهزة للتطبيق العملي ومنصات الذكاء الاصطناعي.",
    },
    {
      num: "02",
      title: "الانضباط والانتماء الوطني",
      desc: "اصطفاف صباحي منتظم في السابعة والنصف، إذاعة مدرسية هادفة، ومتابعة حازمة لنسب الحضور والانضباط.",
    },
    {
      num: "03",
      title: "الطفرة الرياضية وبناء الشخصية",
      desc: "ملعب خماسي مطوّر بالنجيل الصناعي وجدارية أولمبية بألوان علم مصر لاحتضان دوري الفصول والمواهب.",
    },
  ],

  // بيانات المرصد المعماري التفاعلي (محطات اليوم الدراسي + مناطق الحرم)
  observatorySchedule: [
    {
      idx: 0,
      time: "٠٧:٣٠ ص",
      shortLabel: "٧:٣٠ طابور",
      zone: "courtyard",
      sunX: 625,
      sunY: 96,
      skyBg: "radial-gradient(circle at 80% 20%, rgba(227,169,78,0.45), rgba(11,25,44,0.15) 60%)",
      headline: "اصطفاف طابور الصباح والإذاعة المدرسية",
    },
    {
      idx: 1,
      time: "٠٨:٣٠ ص",
      shortLabel: "٨:٣٠ الحصص",
      zone: "facade",
      sunX: 525,
      sunY: 64,
      skyBg: "radial-gradient(circle at 68% 15%, rgba(246,227,192,0.38), rgba(16,36,58,0.15) 60%)",
      headline: "انتظام الفصول الدراسية بالمبنى الرئيسي",
    },
    {
      idx: 2,
      time: "١٠:١٥ ص",
      shortLabel: "١٠:١٥ المعامل",
      zone: "labs",
      sunX: 400,
      sunY: 44,
      skyBg: "radial-gradient(circle at 50% 10%, rgba(227,169,78,0.4), rgba(11,25,44,0.2) 65%)",
      headline: "تطبيقات معامل العلوم ومنصة كيريو للبرمجة",
    },
    {
      idx: 3,
      time: "١١:١٥ ص",
      shortLabel: "١١:١٥ الفسحة",
      zone: "field",
      sunX: 270,
      sunY: 64,
      skyBg: "radial-gradient(circle at 32% 15%, rgba(109,199,149,0.28), rgba(11,25,44,0.2) 62%)",
      headline: "الفسحة المدرسية والنشاط الرياضي بالملعب الخماسي",
    },
    {
      idx: 4,
      time: "٠١:٠٠ م",
      shortLabel: "١:٠٠ التقييمات",
      zone: "labs",
      sunX: 155,
      sunY: 102,
      skyBg: "radial-gradient(circle at 18% 22%, rgba(200,135,43,0.48), rgba(6,14,26,0.25) 65%)",
      headline: "الحصص الختامية والتقييمات الأسبوعية والشهرية",
    },
  ],

  observatoryZones: {
    facade: {
      code: "ZONE 01",
      status: "المبنى الإداري والواجهة",
      title: "المبنى الرئيسي ذو الكاسرات الشمسية وعلم مصر",
      desc: "يمثل الواجهة المعمارية المميزة للمدرسة بشرق المحطة، ويضم مكاتب الإدارة، شؤون الطلاب، وغرف الكنترول والمتابعة اليومية.",
      img: "assets/images/school-facade.jpg",
      imgLabel: "واجهة المبنى الرئيسي — شرق المحطة",
      specs: [
        { k: "الطراز المعماري", v: "كاسرات شمسية عمودية لحجب الحرارة" },
        { k: "الوحدات الإدارية", v: "المدير • الوكلاء • شؤون الطلاب" },
        { k: "الاستقبال", v: "أولياء الأمور بعد الحصة الأولى" },
      ],
    },
    labs: {
      code: "ZONE 02",
      status: "الجناح الأكاديمي والمعامل",
      title: "الأجنحة الدراسية ومعامل العلوم ومنصة كيريو",
      desc: "أجنحة متكاملة التهوية والإضاءة الطبيعية تحتضن فصول الصفوف الثلاثة، معامل الفيزياء والكيمياء، والتدريب الرقمي على Qureo وSPRIX.",
      img: "assets/images/school-campus.jpg",
      imgLabel: "الأجنحة الدراسية والفصول",
      specs: [
        { k: "الصفوف والشعب", v: "الأول • الثاني • الثالث (علمي/أدبي)" },
        { k: "التحول الرقمي", v: "منصات كيريو (AI) والثقافة المالية" },
        { k: "التقييمات", v: "أسبوعية وشهرية منتظمة" },
      ],
    },
    courtyard: {
      code: "ZONE 03",
      status: "الاصطفاف الصباحي",
      title: "فناء الطابور الصباحي ومنصة الإذاعة المدرسية",
      desc: "القلب النابض للمدرسة؛ يجمع مئات الطلاب والمعلمين يومياً في السابعة والنصف صباحاً لتحية علم الجمهورية وانطلاق اليوم الدراسي بانضباط.",
      img: "assets/images/morning-assembly.jpg",
      imgLabel: "طابور الصباح — ٧:٣٠ صباحاً",
      specs: [
        { k: "توقيت الطابور", v: "٧:٣٠ صباحاً (الأحد — الخميس)" },
        { k: "الأنشطة الصباحية", v: "الإذاعة المدرسية • تحية العلم" },
        { k: "الإشراف", v: "مدير المدرسة وأسرة التربية الرياضية" },
      ],
    },
    field: {
      code: "ZONE 04",
      status: "النشاط الرياضي",
      title: "الملعب الخماسي المطور وجدارية الألعاب الأولمبية",
      desc: "ملعب حديث مغطى بالنجيل الصناعي الفاخر ومزين بجدارية رياضية بألوان علم مصر لاستضافة دوري الفصول والمسابقات على مستوى الإدارة.",
      img: "assets/images/sports-field.jpg",
      imgLabel: "الملعب الخماسي بالنجيل الصناعي",
      specs: [
        { k: "أرضية الملعب", v: "نجيل صناعي خماسي معتمد" },
        { k: "الجدارية", v: "مظاهر أولمبية بألوان علم مصر" },
        { k: "البطولات", v: "دوري الفصول والأنشطة الكشفية" },
      ],
    },
  },

  bellSchedule: [
    { id: "assembly", label: "طابور الصباح والإذاعة", time: "٠٧:٣٠ — ٠٨:٠٠ ص", startMin: 450, endMin: 480 },
    { id: "p1_2", label: "الحصة الأولى والثانية", time: "٠٨:٠٠ — ٠٩:٤٠ ص", startMin: 480, endMin: 580 },
    { id: "p3_4", label: "الحصة الثالثة والرابعة", time: "٠٩:٤٠ — ١١:١٥ ص", startMin: 580, endMin: 675 },
    { id: "break", label: "الفسحة والنشاط الرياضي", time: "١١:١٥ — ١١:٤٥ ص", startMin: 675, endMin: 705 },
    { id: "p5_7", label: "الحصص الخامسة — السابعة", time: "١١:٤٥ ص — ٠٢:٠٠ م", startMin: 705, endMin: 840 },
  ],

  honorsHighlights: [
    {
      badge: "الأول على الإدارة",
      title: "أ. رضا أحمد أبو زيد والطالب أحمد علي",
      desc: "تتويج رسمي بالمركز الأول وتشريف اسم المدرسة في المنافسات التعليمية.",
    },
    {
      badge: "وفاء وتقدير",
      title: "الأستاذة / عفاف شعبان محمد",
      desc: "تكريم تاريخي لمسيرة العطاء في قيادة ووكالة المدرسة وسط تلاحم الإدارة والمعلمين.",
    },
    {
      badge: "تقاليد الصرح",
      title: "أوائل الثانوية العامة والصفين الأول والثاني",
      desc: "تكريم المتفوقين علمياً وأبطال الدوري الرياضي بطابور الصباح أمام جميع الطلاب.",
    },
  ],

  deputies: [
    { code: "وكيل أول", title: "وكيل شؤون الطلاب", scope: "انتظام الصفوف • السجلات • الامتحانات" },
    { code: "إشراف أكاديمي", title: "وكيل شؤون المعلمين", scope: "الجدول المدرسي • المتابعة العلمية" },
    { code: "أنشطة ورياضة", title: "وكيل الأنشطة الطلابية", scope: "الإذاعة • الملعب الرياضي • المسابقات" },
  ],

  deptTabs: [
    { id: "deptTabAll", key: "all", label: "جميع التخصصات" },
    { id: "deptTabArabic", key: "arabic", label: "اللغة العربية والدين" },
    { id: "deptTabMath", key: "math", label: "الرياضيات" },
    { id: "deptTabScience", key: "science", label: "العلوم والمعامل" },
    { id: "deptTabLanguages", key: "languages", label: "اللغات الأجنبية" },
    { id: "deptTabHumanities", key: "humanities", label: "المواد الأدبية والأنشطة" },
  ],

  faculty: [
    {
      id: "fac-1",
      dept: "arabic",
      rank: "كبير معلمي اللغة العربية",
      name: "أسرة اللغة العربية والتربية الدينية",
      subject: "النحو • البلاغة • الأدب • التربية الإسلامية",
      icon: SVG_ICONS.arabic,
      grades: "الصفوف الأول والثاني والثالث الثانوي",
      details: "يشرف قسم اللغة العربية والتربية الدينية على تأسيس الطلاب لغوياً وبلاغياً، وإعداد فقرات الإذاعة الصباحية ومسابقات الخطابة والقرآن الكريم.",
    },
    {
      id: "fac-2",
      dept: "math",
      rank: "كبير معلمي الرياضيات",
      name: "أسرة الرياضيات البحتة والتطبيقية",
      subject: "الجبر • التفاضل والتكامل • الاستاتيكا والديناميكا",
      icon: SVG_ICONS.math,
      grades: "الصفوف الثلاثة وشعبة علمي رياضة",
      details: "يتولى القسم تدريس فروع الرياضيات البحتة والتطبيقية وتدريب طلاب شعبة علمي رياضة على التفكير التحليلي وحل النماذج الاسترشادية الوزارية.",
    },
    {
      id: "fac-3",
      dept: "science",
      rank: "معلمو الخبراء ومشرفو المعامل",
      name: "أسرة الفيزياء والكيمياء والأحياء",
      subject: "العلوم الطبيعية والمعامل المركزية",
      icon: SVG_ICONS.science,
      grades: "الشعبة العلمية (علوم ورياضة)",
      details: "يضم نخبة من معلمي الخبراء في الفيزياء والكيمياء والأحياء والجيولوجيا، مع تفعيل التجارب العملية داخل معامل المدرسة المجهزة.",
    },
    {
      id: "fac-4",
      dept: "languages",
      rank: "كبير معلمي اللغات الأجنبية",
      name: "أسرة اللغة الإنجليزية والفرنسية",
      subject: "اللغة الأجنبية الأولى والثانية",
      icon: SVG_ICONS.languages,
      grades: "جميع الصفوف والشعب الدراسية",
      details: "يركز القسم على تنمية مهارات القراءة والاستيعاب والترجمة والقواعد اللغوية الحديثة لطلاب المرحلة الثانوية.",
    },
    {
      id: "fac-5",
      dept: "humanities",
      rank: "مشرفو الشعبة الأدبية",
      name: "أسرة التاريخ والجغرافيا والفلسفة",
      subject: "التاريخ • الجغرافيا • الفلسفة وعلم النفس",
      icon: SVG_ICONS.humanities,
      grades: "الصف الأول الثانوي والشعبة الأدبية",
      details: "يعزز القسم الوعي التاريخي والجغرافي والانتماء الوطني، ويدرب طلاب الشعبة الأدبية على التحليل النقدي والخرائط التفاعلية.",
    },
    {
      id: "fac-6",
      dept: "humanities",
      rank: "الإشراف الرياضي والتربوي",
      name: "أسرة التربية الرياضية والأنشطة",
      subject: "طابور الصباح • الملعب الخماسي • الكشافة",
      icon: SVG_ICONS.sports,
      grades: "جميع طلاب المدرسة والفرق الرياضية",
      details: "يتولى تنظيم الاصطفاف الصباحي اليومي، وإدارة البطولات المدرسية ودوري الفصول على الملعب الخماسي المطور بالنجيل الصناعي.",
    },
  ],

  galleryMoments: [
    {
      src: "assets/images/morning-assembly.jpg",
      span: "span-8",
      ribbon: "طابور الصباح وتحية العلم",
      ribbonTone: "navy",
      title: "الاصطفاف الصباحي المهيب في فناء المدرسة",
      desc: "مئات الطلاب في صفوف منتظمة كل صباح بحضور إدارة المدرسة وهيئة التدريس (اضغط للتكبير).",
      width: 1280,
      height: 960,
    },
    {
      src: "assets/images/principal.jpg",
      span: "span-4",
      ribbon: "القدوة والانتماء",
      ribbonTone: "crimson",
      title: "القيادة المدرسية وسط أبنائها الطلاب",
      desc: "تلاحم تربوي ووطني خلف علم جمهورية مصر العربية.",
      imgPos: "top center",
      width: 692,
      height: 1280,
    },
    {
      src: "assets/images/sports-field.jpg",
      span: "span-4",
      ribbon: "الطفرة الرياضية",
      ribbonTone: "brass",
      title: "الملعب الخماسي المطور بالنجيل الصناعي",
      desc: "ملعب حديث مزين بجدارية الألعاب الأولمبية بألوان علم مصر.",
      width: 1280,
      height: 960,
    },
    {
      src: "assets/images/school-facade.jpg",
      span: "span-4",
      ribbon: "شموخ معماري",
      ribbonTone: "navy",
      title: "واجهة المبنى الرئيسي وعلم الجمهورية",
      desc: "شموخ معماري يميز مدرسة بني مزار الثانوية الجديدة بنين بمنطقة شرق المحطة.",
      width: 1280,
      height: 720,
    },
    {
      src: "assets/images/school-campus.jpg",
      span: "span-4",
      ribbon: "البيئة التعليمية",
      ribbonTone: "brass",
      title: "تكامل الأجنحة الدراسية والفناء الواسع",
      desc: "مبانٍ فسيحة توفر التهوية والإضاءة المثالية للفصول والمعامل.",
      width: 1280,
      height: 720,
    },
  ],

  portals: [
    { code: "01", featured: true, audience: "teachers", badge: "ترقيات الكادر", title: "منصة ترقيات كادر المعلم (الأكاديمية المهنية)", subtitle: "منصة التدريب والترقي عن بُعد واختبارات كادر المعلمين", url: "https://academy.emis.gov.eg/", tone: "crimson" },
    { code: "02", featured: true, audience: "teachers", badge: "بيان حالة إلكتروني", title: "صحيفة أحوال المعلم (بيان حالة موظف)", subtitle: "طباعة واستخراج بيان الحالة الوظيفية المعتمد من الوزارة", url: "https://teacher.emis.gov.eg/login", tone: "navy" },
    { code: "03", audience: "teachers", badge: "حساب المعلم", title: "الحساب الإلكتروني الموحد للمعلم (Office 365)", subtitle: "تفعيل البريد الموحد للمعلمين وتحميل تطبيقات مايكروسوفت", url: "https://office365.emis.gov.eg/", tone: "brass" },
    { code: "04", audience: "teachers", badge: "تدريب إلكتروني", title: "بوابة تدريب المعلمين والشهادات العامة", subtitle: "تسجيل ومتابعة الدورات التدريبية والتطوير التكنولوجي", url: "https://moe-register.emis.gov.eg/login", tone: "brass" },
    { code: "05", featured: true, audience: "students", badge: "الذكاء الاصطناعي", title: "منصة كيريو (Qureo) للذكاء الاصطناعي", subtitle: "بوابة التدريب والبرمجة لطلاب الصف الأول الثانوي", url: "https://me-portal.qureo.education/login", tone: "crimson" },
    { code: "06", featured: true, audience: "students", badge: "مقرر وزاري", title: "منصة الثقافة المالية المصرية", subtitle: "منظومة SPRIX Learning Square المصرية المعتمدة", url: "https://egy.app.spx-learning-square.com/login", tone: "crimson" },
    { code: "07", audience: "students", badge: "شراكة يابانية", title: "بوابة سبريكس التعليمية (SPRIX JP)", subtitle: "البوابة الدولية لاختبارات ومسابقات TOFAS للرياضيات", url: "https://sprixportal.jp/", tone: "navy" },
    { code: "08", audience: "students", badge: "استلام الأكواد", title: "استمارة التدريب وبيانات الطلاب", subtitle: "استلام اسم المستخدم وكلمة مرور كيريو بالبريد الموحد", url: "https://moe-register.emis.gov.eg/login", tone: "brass" },
    { code: "09", audience: "students", badge: "حساب الطالب", title: "الحساب المدرسي الإلكتروني الموحد", subtitle: "تفعيل حسابات Office 365 والمنصات الوزارية", url: "https://office365.emis.gov.eg/", tone: "brass" },
    { code: "10", audience: "students", badge: "المكتبة الرقمية", title: "بنك المعرفة المصري (EKB)", subtitle: "المناهج التفاعلية والمراجعات الوزارية المعتمدة", url: "https://www.ekb.eg/", tone: "brass" },
    { code: "11", audience: "students", badge: "الوزارة", title: "بوابة وزارة التربية والتعليم", subtitle: "القرارات الوزارية والنماذج الاسترشادية للامتحانات", url: "https://moe.gov.eg", tone: "brass" },
    { code: "12", audience: "students", badge: "الكتب والكتيبات", title: "المكتبة الإلكترونية للمناهج", subtitle: "تحميل الكتب المدرسية والتقييمات الأسبوعية", url: "https://ellibrary.moe.gov.eg/", tone: "brass" },
    { code: "13", audience: "guides", badge: "إرشادات تفصيلية", title: "دليل الدخول لمنصات كيريو وسبريكس", subtitle: "شرح خطوة بخطوة لاستلام البيانات وتفعيل الحساب", modalKey: "qureoGuideModal", tone: "crimson" },
    { code: "14", audience: "guides", badge: "شؤون الامتحانات", title: "نتائج الامتحانات والتقييمات", subtitle: "مواعيد التقييمات الأسبوعية والشهرية لجميع الصفوف", modalKey: "examsModal", tone: "navy" },
    { code: "15", audience: "guides", badge: "الجدول المدرسي", title: "مواعيد الحصص وطابور الصباح", subtitle: "التوقيتات الرسمية للحصص والفسحة والنشاط الرياضي", modalKey: "scheduleModal", tone: "navy" },
    { code: "16", audience: "guides", badge: "لوحة الشرف", title: "أوائل المدرسة والمتفوقين", subtitle: "تكريم الفرسان المتفوقين في الأنشطة والشهادة الثانوية", modalKey: "honorModal", tone: "navy" },
  ],

  portalModals: {
    qureoGuideModal: {
      title: "دليل الدخول لمنصات كيريو، سبريكس، والثقافة المالية",
      html: `
        <div class="guide-modal-content">
          <p>خطوات ميسرة لأبنائنا الطلاب للوصول المباشر إلى المنصات المعتمدة من وزارة التربية والتعليم:</p>
          <div class="guide-step-card">
            <h3>أولاً: استلام بيانات منصة كيريو (Qureo) لطلاب الصف الأول الثانوي</h3>
            <ol>
              <li>ادخل أولاً على <strong>منصة الشهادات العامة</strong> التابعة للوزارة: <a href="https://moe-register.emis.gov.eg/login" target="_blank" rel="noopener noreferrer">moe-register.emis.gov.eg/login</a></li>
              <li>سجّل الدخول باستخدام <strong>البريد الإلكتروني المدرسي الموحد</strong> وكلمة المرور الخاصة بك.</li>
              <li>اضغط على خيار <strong>«التدريب على الذكاء الاصطناعي»</strong> واضغط على استلام بيانات التدريب.</li>
              <li>انسخ اسم المستخدم (Username) وكلمة المرور (Password).</li>
              <li>توجّه إلى <strong>منصة كيريو الرسمية</strong>: <a href="https://me-portal.qureo.education/login" target="_blank" rel="noopener noreferrer">me-portal.qureo.education/login</a> وسجل الدخول وابدأ التدريب.</li>
            </ol>
          </div>
          <div class="guide-step-card">
            <h3>ثانياً: الدخول لمنصة الثقافة المالية (SPRIX Learning Square)</h3>
            <ol>
              <li>افتح الرابط المباشر للمنصة في مصر: <a href="https://egy.app.spx-learning-square.com/login" target="_blank" rel="noopener noreferrer">egy.app.spx-learning-square.com/login</a></li>
              <li>أدخل كود الطالب الموحد أو البريد المدرسي الموحد المسلم لك من مسؤول التطوير التكنولوجي بالمدرسة.</li>
              <li>تابع الفصول الرقمية لمقرر الثقافة المالية والتقييمات المعتمدة.</li>
            </ol>
          </div>
        </div>
      `,
    },
    examsModal: {
      title: "نظام التقييمات الأسبوعية والشهرية",
      html: `
        <p>تُعقد التقييمات الدورية لطلاب الصفين الأول والثاني الثانوي ومتابعة الصف الثالث الثانوي وفق الضوابط الوزارية المعتمدة:</p>
        <div tabindex="0" role="region" aria-label="جدول نظام التقييمات" class="table-wrapper">
          <table class="modal-table">
            <thead><tr><th scope="col">نوع التقييم</th><th scope="col">الموعد الدوري</th><th scope="col">جهة المتابعة</th></tr></thead>
            <tbody>
              <tr><th scope="row">التقييمات الأسبوعية</th><td>أسبوعياً داخل الحصص الدراسية</td><td>معلم المادة ومشرف القسم</td></tr>
              <tr><th scope="row">الاختبارات الشهرية</th><td>نهاية كل شهر دراسي</td><td>وكيل شؤون الطلاب والامتحانات</td></tr>
              <tr><th scope="row">إعلان النتائج والإشعارات</th><td>فور اعتمادها بالمدرسة وجروب الفيسبوك</td><td>إدارة المدرسة</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    scheduleModal: {
      title: "المواعيد الزمنية لليوم الدراسي وطابور الصباح",
      html: `
        <p>مواعيد العمل الرسمية بمدرسة بني مزار الثانوية الجديدة بنين (شرق المحطة) من الأحد إلى الخميس:</p>
        <div tabindex="0" role="region" aria-label="جدول المواعيد الزمنية" class="table-wrapper">
          <table class="modal-table">
            <thead><tr><th scope="col">الفترة</th><th scope="col">التوقيت</th><th scope="col">ملاحظات الانضباط</th></tr></thead>
            <tbody>
              <tr><th scope="row">اصطفاف طابور الصباح والإذاعة</th><td>٧:٣٠ صباحاً</td><td>حضور إلزامي وتحية علم مصر</td></tr>
              <tr><th scope="row">الحصص الأولى — الرابعة</th><td>٨:٠٠ ص — ١١:١٥ ص</td><td>شرح أكاديمي وتطبيق معملي</td></tr>
              <tr><th scope="row">الفسحة والنشاط الرياضي</th><td>١١:١٥ ص — ١١:٤٥ ص</td><td>إشراف كامل في الفناء والملعب</td></tr>
              <tr><th scope="row">الحصص الخامسة — السابعة</th><td>١١:٤٥ ص — ٠٢:٠٠ م</td><td>استكمال الجدول والتقييمات</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
    honorModal: {
      title: "لوحة شرف أوائل المدرسة والمتميزين",
      html: `
        <p>تفخر مدرسة بني مزار الثانوية الجديدة بنين بتكريم أبنائها المتفوقين علمياً وأخلاقياً ورياضياً:</p>
        <div tabindex="0" role="region" aria-label="لوحة شرف المدرسة" class="table-wrapper">
          <table class="modal-table">
            <thead><tr><th scope="col">المجال</th><th scope="col">المكرمون الموثقون</th><th scope="col">التقدير</th></tr></thead>
            <tbody>
              <tr><th scope="row">مسابقات الإدارة التعليمية</th><td>أ. رضا أحمد أبو زيد والطالب أحمد علي</td><td>المركز الأول ووسام التميز</td></tr>
              <tr><th scope="row">القيادة والعطاء التربوي</th><td>الأستاذة عفاف شعبان محمد</td><td>درع الوفاء من أسرة المدرسة</td></tr>
              <tr><th scope="row">أوائل الصفوف والشهادة الثانوية</th><td>أوائل الشعب العلمية والأدبية</td><td>شهادات شرف بطابور الصباح</td></tr>
            </tbody>
          </table>
        </div>
      `,
    },
  },

  faqs: [
    {
      q: "أين تقع مدرسة بني مزار الثانوية الجديدة بنين شرق المحطة؟",
      a: `تقع المدرسة في قلب مدينة بني مزار بمحافظة المنيا، في منطقة <strong>شرق المحطة</strong> على بُعد خطوات من محطة قطار بني مزار، وتتبع إدارة بني مزار التعليمية.`,
      open: true,
    },
    {
      q: "ما هي مواعيد حضور الطلاب وطابور الصباح؟",
      a: `يبدأ الاصطفاف الصباحي اليومي لجميع الطلاب من الأحد إلى الخميس في تمام الساعة <strong>٧:٣٠ صباحاً</strong>، ويشمل مراسم تحية علم مصر والإذاعة المدرسية.`,
    },
    {
      q: "كيف يمكن لطلاب الصف الأول الثانوي استلام بيانات منصة كيريو (Qureo)؟",
      a: `يدخل الطالب أولاً إلى <a href="https://moe-register.emis.gov.eg/login" target="_blank" rel="noopener noreferrer">بوابة الشهادات العامة</a> بالبريد الموحد، ثم يختار تدريب الذكاء الاصطناعي لاستلام بيانات تسجيل الدخول لمنصة <a href="https://me-portal.qureo.education/login" target="_blank" rel="noopener noreferrer">كيريو (Qureo)</a>.`,
    },
    {
      q: "كيف يتزامن الموقع مع أحدث منشور على جروب فيسبوك المدرسة؟",
      a: `يعمل الموقع عبر نقطة <code>/api/fb-latest</code> التي تجلب أحدث منشور وتعرض المدة الزمنية الحية منذ نشره، مع إمكانية ربط تغذية RSS لجروب <a href="https://facebook.com/groups/alsanay2014/" target="_blank" rel="noopener noreferrer">alsanay2014</a> للتحديث التلقائي كل ١٥ دقيقة.`,
    },
  ],
};

// ============================================================================
// حالة التطبيق (Application State)
// ============================================================================
const APP_STATE = {
  heroIdx: 0,
  heroAutoplay: true,
  obsTimeIdx: 0,
  obsZone: "courtyard",
  obsMode: "hybrid",
  deptFilter: "all",
  portalAudience: "all",
  portalQuery: "",
  newsCat: "all",
  liveFeed: null,
  selectedPostId: null,
  activePostImgIdx: 0,
  lightboxIdx: 0,
  lightboxItems: null,
};

const STORAGE_RSS_KEY = "bmhs_custom_rss_url";
const STORAGE_PREVIEW_POST_KEY = "bmhs_custom_preview_post";

function toArabicDigits(value) {
  const map = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
  return String(value).replace(/\d/g, (d) => map[Number(d)]);
}

// ============================================================================
// توقيت بني مزار الحي (Africa/Cairo) وحالة الحصص اليومية
// ============================================================================
function getCairoNowParts() {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Cairo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
  const hour = Number(parts.hour || 0);
  const minute = Number(parts.minute || 0);
  return {
    now,
    weekdayShort: parts.weekday || "",
    totalMinutes: hour * 60 + minute,
    timeFormatted: new Intl.DateTimeFormat("ar-EG", {
      timeZone: "Africa/Cairo",
      hour: "numeric",
      minute: "2-digit",
    }).format(now),
    dateFormatted: new Intl.DateTimeFormat("ar-EG", {
      timeZone: "Africa/Cairo",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now),
  };
}

function updateLiveSchoolPulse() {
  const { weekdayShort, totalMinutes, timeFormatted, dateFormatted } = getCairoNowParts();
  const dateEl = document.getElementById("liveCurrentDate");
  const pulseEl = document.getElementById("liveSchoolPulseText");
  const bellStatusEl = document.getElementById("bellStatusNow");
  const bellListEl = document.getElementById("liveBellScheduleList");

  if (dateEl) dateEl.textContent = dateFormatted;

  const isWeekend = weekdayShort === "Fri" || weekdayShort === "Sat";
  let activePeriod = null;
  let statusText = "";

  if (isWeekend) {
    statusText = `بني مزار الآن ${timeFormatted} • عطلة نهاية الأسبوع الرسمية`;
  } else {
    activePeriod = APP_DATA.bellSchedule.find((p) => totalMinutes >= p.startMin && totalMinutes < p.endMin) || null;
    if (activePeriod) {
      statusText = `بني مزار الآن ${timeFormatted} • جاري الآن: ${activePeriod.label}`;
    } else if (totalMinutes < 450) {
      statusText = `بني مزار الآن ${timeFormatted} • موعد طابور الصباح ٧:٣٠ ص`;
    } else {
      statusText = `بني مزار الآن ${timeFormatted} • انتهى اليوم الدراسي`;
    }
  }

  if (pulseEl) pulseEl.textContent = statusText;
  if (bellStatusEl) {
    bellStatusEl.textContent = activePeriod ? `الآن: ${activePeriod.label}` : isWeekend ? "عطلة رسمية (الجمعة/السبت)" : "خارج أوقات الحصص الرسمية";
  }

  if (bellListEl) {
    bellListEl.innerHTML = APP_DATA.bellSchedule
      .map(
        (p) => `
        <li class="bell-period-row ${activePeriod?.id === p.id ? "is-active" : ""}">
          <span>${p.label}</span>
          <span>${p.time}</span>
        </li>
      `
      )
      .join("");
  }
}

// ============================================================================
// أدوات <dialog closedby="any"> + Light-Dismiss Fallback
// ============================================================================
function installDialogLightDismissFallback(dialogEl) {
  if (!dialogEl || "closedBy" in HTMLDialogElement.prototype) return;
  dialogEl.addEventListener("click", (event) => {
    if (event.target !== dialogEl) return;
    const rect = dialogEl.getBoundingClientRect();
    const inside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;
    if (!inside) dialogEl.close();
  });
}

function openInfoModal(title, bodyHtml) {
  const dialog = document.getElementById("portalInfoDialog");
  const titleEl = document.getElementById("infoDialogTitle");
  const bodyEl = document.getElementById("infoDialogBody");
  if (!dialog || !titleEl || !bodyEl) return;
  titleEl.textContent = title;
  bodyEl.innerHTML = bodyHtml;
  dialog.showModal();
}

function openLightboxCustom(items, startIdx = 0) {
  const dialog = document.getElementById("lightboxDialog");
  if (!dialog || !Array.isArray(items) || items.length === 0) return;
  APP_STATE.lightboxItems = items;
  updateLightboxView(startIdx);
  dialog.showModal();
}

function updateLightboxView(index) {
  const items = APP_STATE.lightboxItems || APP_DATA.galleryMoments;
  const imgEl = document.getElementById("lightboxImg");
  const titleEl = document.getElementById("lightboxTitle");
  const descEl = document.getElementById("lightboxDesc");
  const countEl = document.getElementById("lightboxCounter");
  if (!imgEl || !titleEl || !descEl || !countEl || items.length === 0) return;

  APP_STATE.lightboxIdx = ((index % items.length) + items.length) % items.length;
  const item = items[APP_STATE.lightboxIdx];
  imgEl.src = item.src;
  imgEl.alt = item.alt || item.title;
  titleEl.textContent = item.title;
  descEl.textContent = item.desc || "";
  countEl.textContent = `${toArabicDigits(APP_STATE.lightboxIdx + 1)} / ${toArabicDigits(items.length)}`;
}

// ============================================================================
// المسرح الافتتاحي (Hero Viewport + Auto-Rotate مع زر إيقاف/تشغيل WCAG)
// ============================================================================
let heroIntervalId = null;

function renderHeroScenes() {
  const switcher = document.getElementById("heroSceneSwitcher");
  if (!switcher) return;
  switcher.innerHTML = APP_DATA.heroScenes
    .map(
      (s, i) => `
      <button type="button" class="scene-pill ${i === APP_STATE.heroIdx ? "active" : ""}" data-hero-scene="${i}">
        <span>${s.label}</span>
      </button>
    `
    )
    .join("");

  switcher.querySelectorAll("[data-hero-scene]").forEach((btn) => {
    btn.addEventListener("click", () => setHeroScene(Number(btn.dataset.heroScene)));
  });
}

function setHeroScene(index) {
  const scenes = APP_DATA.heroScenes;
  APP_STATE.heroIdx = ((index % scenes.length) + scenes.length) % scenes.length;
  const scene = scenes[APP_STATE.heroIdx];
  const imgEl = document.getElementById("heroMainImg");
  const codeEl = document.getElementById("heroSceneCode");
  const capEl = document.getElementById("heroSceneCaption");
  const subEl = document.getElementById("heroSceneSub");

  document.querySelectorAll("[data-hero-scene]").forEach((btn, i) => {
    btn.classList.toggle("active", i === APP_STATE.heroIdx);
  });

  if (imgEl && scene) {
    imgEl.classList.add("is-swapping");
    setTimeout(() => {
      imgEl.src = scene.src;
      imgEl.alt = scene.alt;
      imgEl.style.objectPosition = scene.pos || "center center";
      imgEl.classList.remove("is-swapping");
    }, 150);
  }
  if (codeEl && scene) codeEl.textContent = scene.code;
  if (capEl && scene) capEl.textContent = scene.title;
  if (subEl && scene) subEl.textContent = scene.meta;
}

function syncHeroAutoplay() {
  if (heroIntervalId) clearInterval(heroIntervalId);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const btn = document.getElementById("heroAutoplayBtn");
  if (reducedMotion) APP_STATE.heroAutoplay = false;

  if (btn) {
    btn.textContent = APP_STATE.heroAutoplay ? "إيقاف العرض" : "تشغيل العرض";
    btn.setAttribute("aria-label", APP_STATE.heroAutoplay ? "إيقاف تقليب المشاهد التلقائي" : "تشغيل تقليب المشاهد التلقائي");
  }

  if (APP_STATE.heroAutoplay) {
    heroIntervalId = setInterval(() => {
      setHeroScene(APP_STATE.heroIdx + 1);
    }, 6500);
  }
}

// ============================================================================
// المرصد المعماري الحي ومُحاكي اليوم الدراسي (Interactive Observatory)
// ============================================================================
function renderObservatoryTicks() {
  const ticksEl = document.getElementById("obsTimeTicks");
  if (!ticksEl) return;
  ticksEl.innerHTML = APP_DATA.observatorySchedule
    .map(
      (slot) => `
      <button type="button" class="obs-tick-btn ${slot.idx === APP_STATE.obsTimeIdx ? "active" : ""}" data-obs-tick="${slot.idx}">
        ${slot.shortLabel}
      </button>
    `
    )
    .join("");

  ticksEl.querySelectorAll("[data-obs-tick]").forEach((btn) => {
    btn.addEventListener("click", () => setObservatoryTimeSlot(Number(btn.dataset.obsTick)));
  });
}

function setObservatoryTimeSlot(slotIdx) {
  const slot = APP_DATA.observatorySchedule[slotIdx] || APP_DATA.observatorySchedule[0];
  APP_STATE.obsTimeIdx = slot.idx;
  APP_STATE.obsZone = slot.zone;

  const rangeEl = document.getElementById("schoolDayScrubber");
  const timeDisplayEl = document.getElementById("obsActiveTimeDisplay");
  const sunOrb = document.getElementById("obsSunOrb");
  const skyLayer = document.getElementById("obsSkyAtmosphere");

  if (rangeEl) rangeEl.value = String(slot.idx);
  if (timeDisplayEl) timeDisplayEl.textContent = `${slot.time} — ${slot.headline}`;
  if (sunOrb) {
    sunOrb.setAttribute("cx", String(slot.sunX));
    sunOrb.setAttribute("cy", String(slot.sunY));
  }
  if (skyLayer) skyLayer.style.background = slot.skyBg;

  document.querySelectorAll("[data-obs-tick]").forEach((b) => {
    b.classList.toggle("active", Number(b.dataset.obsTick) === slot.idx);
  });

  renderObservatoryZone();
}

function setObservatoryZone(zoneKey) {
  if (!APP_DATA.observatoryZones[zoneKey]) return;
  APP_STATE.obsZone = zoneKey;
  renderObservatoryZone();
}

function renderObservatoryZone() {
  const zone = APP_DATA.observatoryZones[APP_STATE.obsZone] || APP_DATA.observatoryZones.courtyard;
  const slot = APP_DATA.observatorySchedule[APP_STATE.obsTimeIdx] || APP_DATA.observatorySchedule[0];

  document.querySelectorAll(".campus-zone-node").forEach((node) => {
    node.classList.toggle("active", node.dataset.zone === APP_STATE.obsZone);
  });
  document.querySelectorAll("[data-pick-zone]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.pickZone === APP_STATE.obsZone);
  });

  const realImg = document.getElementById("obsRealImg");
  const photoTag = document.getElementById("obsPhotoTag");
  const hudCode = document.getElementById("obsHudCode");
  const hudStatus = document.getElementById("obsHudStatus");
  const hudTitle = document.getElementById("obsHudTitle");
  const hudDesc = document.getElementById("obsHudDesc");
  const hudSpecs = document.getElementById("obsHudSpecs");

  if (realImg) {
    realImg.src = zone.img;
    realImg.alt = zone.title;
  }
  if (photoTag) photoTag.textContent = zone.imgLabel;
  if (hudCode) hudCode.textContent = `${zone.code} • ${slot.time}`;
  if (hudStatus) hudStatus.textContent = zone.status;
  if (hudTitle) hudTitle.textContent = zone.title;
  if (hudDesc) hudDesc.textContent = zone.desc;
  if (hudSpecs) {
    hudSpecs.innerHTML = zone.specs
      .map(
        (s) => `
        <div class="hud-spec-item">
          <dt>${s.k}</dt>
          <dd>${s.v}</dd>
        </div>
      `
      )
      .join("");
  }
}

function syncObservatoryToCairoTime() {
  const { totalMinutes } = getCairoNowParts();
  let slotIdx = 0;
  if (totalMinutes >= 765) slotIdx = 4;
  else if (totalMinutes >= 675) slotIdx = 3;
  else if (totalMinutes >= 580) slotIdx = 2;
  else if (totalMinutes >= 480) slotIdx = 1;
  setObservatoryTimeSlot(slotIdx);
}

// ============================================================================
// البث الحي لأحدث منشور من فيسبوك + حساب المدة الحية + الأرشيف المنفصل
// ============================================================================
function formatRelativeDuration(isoStr) {
  const postDate = new Date(isoStr);
  if (Number.isNaN(postDate.getTime())) {
    return { durationLabel: "منشور موثق", formattedDate: "تاريخ موثق", isRecent: false };
  }

  const formattedDate = new Intl.DateTimeFormat("ar-EG", {
    timeZone: "Africa/Cairo",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(postDate);

  const diffMs = Date.now() - postDate.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);

  if (diffMin >= 0 && diffMin < 2) return { durationLabel: "نُشر الآن", formattedDate, isRecent: true };
  if (diffMin >= 2 && diffMin < 60) return { durationLabel: `منذ ${toArabicDigits(diffMin)} دقيقة`, formattedDate, isRecent: true };
  if (diffHours >= 1 && diffHours < 24) {
    const label = diffHours === 1 ? "منذ ساعة واحدة" : diffHours === 2 ? "منذ ساعتين" : `منذ ${toArabicDigits(diffHours)} ساعات`;
    return { durationLabel: label, formattedDate, isRecent: true };
  }

  const now = new Date();
  const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const postMid = new Date(postDate.getFullYear(), postDate.getMonth(), postDate.getDate()).getTime();
  const diffDays = Math.floor((todayMid - postMid) / 86400000);

  if (diffDays <= 0) return { durationLabel: "نُشر اليوم", formattedDate, isRecent: true };
  if (diffDays === 1) return { durationLabel: "منذ يوم واحد", formattedDate, isRecent: true };
  if (diffDays === 2) return { durationLabel: "منذ يومين", formattedDate, isRecent: true };
  if (diffDays <= 10) return { durationLabel: `منذ ${toArabicDigits(diffDays)} أيام`, formattedDate, isRecent: true };
  if (diffDays <= 30) return { durationLabel: `منذ ${toArabicDigits(diffDays)} يوماً`, formattedDate, isRecent: true };

  const totalMonths = (now.getFullYear() - postDate.getFullYear()) * 12 + (now.getMonth() - postDate.getMonth());
  if (totalMonths < 12) {
    if (totalMonths <= 1) return { durationLabel: "منذ شهر واحد", formattedDate, isRecent: false };
    if (totalMonths === 2) return { durationLabel: "منذ شهرين", formattedDate, isRecent: false };
    return { durationLabel: `منذ ${toArabicDigits(totalMonths)} أشهر`, formattedDate, isRecent: false };
  }

  const years = Math.floor(totalMonths / 12);
  const remMonths = totalMonths % 12;
  const yLabel = years === 1 ? "سنة" : years === 2 ? "سنتين" : `${toArabicDigits(years)} سنوات`;
  if (remMonths === 0) return { durationLabel: `منذ ${yLabel}`, formattedDate, isRecent: false };
  const mLabel = remMonths === 1 ? "وشهر" : remMonths === 2 ? "وشهرين" : `و${toArabicDigits(remMonths)} أشهر`;
  return { durationLabel: `منذ ${yLabel} ${mLabel}`, formattedDate, isRecent: false };
}

async function loadLiveFacebookFeed(force = false) {
  const statusEl = document.getElementById("fbSyncStatus");
  const customRss = localStorage.getItem(STORAGE_RSS_KEY) || "";
  if (statusEl) statusEl.textContent = "جاري فحص أحدث منشور على جروب المدرسة...";

  let payload = null;
  const apiParams = new URLSearchParams();
  if (force) apiParams.set("force", "1");
  if (customRss) apiParams.set("rss", customRss);

  try {
    const res = await fetch(`/api/fb-latest${apiParams.toString() ? `?${apiParams.toString()}` : ""}`, {
      cache: force ? "no-store" : "default",
    });
    if (res.ok) payload = await res.json();
  } catch {
    // Fallback below if running purely offline/file
  }

  if (!payload || !payload.latestPost) {
    try {
      const localRes = await fetch("data/fb-feed.json");
      if (localRes.ok) {
        const localJson = await localRes.json();
        const sorted = [...(localJson.posts || [])].sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
        payload = {
          ok: true,
          serverTime: new Date().toISOString(),
          syncIntervalMinutes: localJson.syncIntervalMinutes || 15,
          syncSource: "official_store",
          groupUrl: localJson.groupUrl || APP_DATA.fbConfig.groupUrl,
          latestPost: sorted[0] || null,
          archivePosts: sorted.slice(1),
        };
      }
    } catch {
      // Ignore
    }
  }

  // دمج المنشور التجريبي المحفوظ محلياً من نافذة النشر السريع إن وجد
  const savedPreviewRaw = localStorage.getItem(STORAGE_PREVIEW_POST_KEY);
  if (savedPreviewRaw && payload) {
    try {
      const previewPost = JSON.parse(savedPreviewRaw);
      const combined = [previewPost, payload.latestPost, ...(payload.archivePosts || [])].filter(Boolean);
      payload.latestPost = combined[0];
      payload.archivePosts = combined.slice(1);
      payload.syncSource = "local_admin_preview";
    } catch {
      // Ignore invalid JSON
    }
  }

  if (!payload || !payload.latestPost) {
    if (statusEl) statusEl.textContent = "تعذر تحميل التغذية — اضغط زيارة الجروب الرسمي مباشرة.";
    return;
  }

  APP_STATE.liveFeed = payload;
  if (!APP_STATE.selectedPostId) {
    APP_STATE.selectedPostId = payload.latestPost.id;
  }
  renderFacebookFeedUI();
}

function getAllFeedPosts() {
  if (!APP_STATE.liveFeed) return [];
  return [APP_STATE.liveFeed.latestPost, ...(APP_STATE.liveFeed.archivePosts || [])].filter(Boolean);
}

function renderFacebookFeedUI() {
  const feed = APP_STATE.liveFeed;
  if (!feed || !feed.latestPost) return;

  const allPosts = getAllFeedPosts();
  const trueLatest = feed.latestPost;
  const activePost = allPosts.find((p) => p.id === APP_STATE.selectedPostId) || trueLatest;
  const isShowingLatest = activePost.id === trueLatest.id;

  // تحديث شريط التنبيه العاجل أعلى الموقع بأحدث منشور فعلي
  const latestRel = formatRelativeDuration(trueLatest.publishedAt);
  const tickerTitleEl = document.getElementById("breakingTickerTitle");
  const tickerAgeEl = document.getElementById("breakingTickerAge");
  if (tickerTitleEl) tickerTitleEl.textContent = trueLatest.title;
  if (tickerAgeEl) tickerAgeEl.textContent = latestRel.durationLabel;

  // تحديث شريط المزامنة الحية
  const statusEl = document.getElementById("fbSyncStatus");
  const checkedAt = new Intl.DateTimeFormat("ar-EG", {
    timeZone: "Africa/Cairo",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(feed.serverTime || Date.now()));

  const sourceDesc =
    feed.syncSource === "rss_live"
      ? "مزامنة RSS تلقائية حية"
      : feed.syncSource === "meta_graph_live"
        ? "مزامنة رسمية Graph API"
        : feed.syncSource === "local_admin_preview"
          ? "منشور مضاف من المعاينة السريعة"
          : "المصدر الرسمي الموثق • جاهز لربط RSS";

  if (statusEl) {
    statusEl.textContent = `${sourceDesc} • أحدث منشور: ${latestRel.durationLabel} (${latestRel.formattedDate}) • آخر فحص: ${checkedAt}`;
  }

  // رسم بطاقة المنشور النشط (الأحدث افتراضياً)
  const spotlightEl = document.getElementById("fbLatestSpotlight");
  if (spotlightEl) {
    const rel = formatRelativeDuration(activePost.publishedAt);
    const imgs = Array.isArray(activePost.images) ? activePost.images : [];
    APP_STATE.activePostImgIdx = imgs.length > 0 ? Math.min(APP_STATE.activePostImgIdx, imgs.length - 1) : 0;
    const activeImg = imgs[APP_STATE.activePostImgIdx] || null;

    const thumbsHtml =
      imgs.length > 1
        ? `<div class="spotlight-thumbs-row">${imgs
            .map(
              (im, idx) => `
              <button type="button" class="fb-thumb-btn ${idx === APP_STATE.activePostImgIdx ? "active" : ""}" data-post-img-idx="${idx}">
                <img src="${im.src}" alt="${im.alt || activePost.title}" loading="lazy" />
              </button>
            `
            )
            .join("")}</div>`
        : "";

    const mediaHtml = activeImg
      ? `
        <div class="spotlight-media-stage">
          <button type="button" class="spotlight-img-btn" id="spotlightZoomBtn" aria-label="عرض صورة المنشور بالحجم الكامل">
            <img src="${activeImg.src}" alt="${activeImg.alt || activePost.title}" />
          </button>
          <div class="spotlight-media-bar">
            <span>${activeImg.label || "مرفق المنشور"} — اضغط على الصورة للتكبير الكامل</span>
            <span>صورة ${toArabicDigits(APP_STATE.activePostImgIdx + 1)} من ${toArabicDigits(imgs.length)}</span>
          </div>
          ${thumbsHtml}
        </div>
      `
      : "";

    spotlightEl.innerHTML = `
      <div class="spotlight-head">
        <div class="spotlight-author">
          <img src="assets/images/logo.jpg" alt="شعار المدرسة" width="44" height="44" />
          <div>
            <strong>جروب مدرسة بني مزار ث بنين الرسمى</strong>
            <div class="spotlight-date-line">
              <span>${rel.formattedDate}</span>
              <span class="live-duration-tag">${rel.durationLabel}</span>
            </div>
          </div>
        </div>
        <span class="spotlight-latest-pill">${isShowingLatest ? "أحدث منشور الآن" : "منشور من الأرشيف"}</span>
      </div>

      <h3 class="spotlight-title">${activePost.title}</h3>
      <p class="spotlight-body-text">${activePost.body}</p>
      ${mediaHtml}

      <div class="spotlight-footer">
        <span>${activePost.metaStats || activePost.tag}</span>
        <div style="display:flex;gap:0.85rem;align-items:center;flex-wrap:wrap">
          ${!isShowingLatest ? `<button type="button" class="sync-config-btn" id="backToLatestBtn">العودة لأحدث منشور</button>` : ""}
          <a href="${activePost.permalink || APP_DATA.fbConfig.groupUrl}" target="_blank" rel="noopener noreferrer" class="fb-post-direct-link">
            عرض المنشور الأصلي على فيسبوك ↗
          </a>
        </div>
      </div>
    `;

    spotlightEl.querySelectorAll("[data-post-img-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        APP_STATE.activePostImgIdx = Number(btn.dataset.postImgIdx);
        renderFacebookFeedUI();
      });
    });

    document.getElementById("spotlightZoomBtn")?.addEventListener("click", () => {
      openLightboxCustom(
        imgs.map((im) => ({
          src: im.src,
          alt: im.alt || activePost.title,
          title: activePost.title,
          desc: `${rel.formattedDate} • ${rel.durationLabel}`,
        })),
        APP_STATE.activePostImgIdx
      );
    });

    document.getElementById("backToLatestBtn")?.addEventListener("click", () => {
      APP_STATE.selectedPostId = trueLatest.id;
      APP_STATE.activePostImgIdx = 0;
      renderFacebookFeedUI();
    });
  }

  // رسم عمود الأرشيف الموثق منفصلاً
  const archiveEl = document.getElementById("newsArchiveStack");
  if (archiveEl) {
    const archiveList = (feed.archivePosts || []).filter(
      (p) => APP_STATE.newsCat === "all" || p.category === APP_STATE.newsCat
    );

    if (archiveList.length === 0) {
      archiveEl.innerHTML = `<p style="font-size:0.86rem;color:var(--ink-700)">لا توجد منشورات أرشيفية في هذا التصنيف حالياً.</p>`;
    } else {
      archiveEl.innerHTML = archiveList
        .map((item) => {
          const itemRel = formatRelativeDuration(item.publishedAt);
          const thumb = item.images?.[0];
          return `
            <button type="button" class="archive-row-btn ${item.id === activePost.id ? "active" : ""}" data-select-post="${item.id}">
              ${thumb ? `<div class="archive-row-thumb"><img src="${thumb.src}" alt="${item.title}" loading="lazy" /></div>` : ""}
              <div class="archive-row-body">
                <div class="archive-row-meta">${item.tag}</div>
                <h4>${item.title}</h4>
                <span>${itemRel.formattedDate} • ${itemRel.durationLabel}</span>
              </div>
            </button>
          `;
        })
        .join("");

      archiveEl.querySelectorAll("[data-select-post]").forEach((btn) => {
        btn.addEventListener("click", () => {
          APP_STATE.selectedPostId = btn.dataset.selectPost;
          APP_STATE.activePostImgIdx = 0;
          renderFacebookFeedUI();
        });
      });
    }
  }
}

// ============================================================================
// بوصلة المنصات الـ 16 + البحث الفوري + تبويبات modern-web-guidance
// ============================================================================
function bindAccessibleTablist(containerEl, onSelect) {
  if (!containerEl) return;
  const tabs = Array.from(containerEl.querySelectorAll('[role="tab"]'));

  const activate = (tabBtn, moveFocus = false) => {
    tabs.forEach((btn) => {
      const sel = btn === tabBtn;
      btn.setAttribute("aria-selected", String(sel));
      btn.tabIndex = sel ? 0 : -1;
    });
    tabBtn.scrollIntoView({ block: "nearest", inline: "nearest" });
    if (moveFocus) tabBtn.focus();
    onSelect(tabBtn);
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", (e) => {
      let targetIdx = null;
      if (e.key === "ArrowLeft") targetIdx = (idx + 1) % tabs.length;
      else if (e.key === "ArrowRight") targetIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === "Home") targetIdx = 0;
      else if (e.key === "End") targetIdx = tabs.length - 1;
      if (targetIdx !== null) {
        e.preventDefault();
        activate(tabs[targetIdx], true);
      }
    });
  });
}

function renderPortalsMatrix() {
  const grid = document.getElementById("portalsGrid");
  if (!grid) return;

  const q = APP_STATE.portalQuery.trim().toLowerCase();
  const filtered = APP_DATA.portals.filter((p) => {
    const matchAudience = APP_STATE.portalAudience === "all" || p.audience === APP_STATE.portalAudience;
    const matchQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q);
    return matchAudience && matchQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="padding:1.25rem;background:var(--limestone-50);border:1px solid var(--hairline-light);border-radius:6px">لا توجد بوابة مطابقة لبحثك «${APP_STATE.portalQuery}».</p>`;
    return;
  }

  const featuredItems = filtered.filter((p) => p.featured);
  const directoryItems = filtered.filter((p) => !p.featured);

  const renderFeaturedCard = (p) => `
    <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="portal-spotlight tile-${p.tone}">
      <div class="portal-row-top">
        <span class="portal-badge">${p.badge}</span>
        <span class="portal-pill-go"><span>دخول</span>${SVG_ICONS.arrowOut}</span>
      </div>
      <strong class="tile-label">${p.title}</strong>
      <span class="tile-sub">${p.subtitle}</span>
    </a>
  `;

  const renderLedgerItem = (p) => {
    const inner = `
      <span class="ledger-num-tag" dir="ltr">${p.code}</span>
      <span class="ledger-main-copy">
        <strong>${p.title}</strong>
        <small>${p.subtitle}</small>
      </span>
      <span class="ledger-action-pill">
        <span>${p.modalKey ? "فتح الدليل" : p.badge}</span>
        <span class="portal-icon-arrow">${p.modalKey ? SVG_ICONS.modalOpen : SVG_ICONS.arrowOut}</span>
      </span>
    `;
    return p.modalKey
      ? `<button type="button" class="portal-ledger-row" data-open-modal="${p.modalKey}">${inner}</button>`
      : `<a href="${p.url}" target="_blank" rel="noopener noreferrer" class="portal-ledger-row">${inner}</a>`;
  };

  const parts = [];
  if (featuredItems.length > 0) parts.push(`<div class="portals-featured-grid">${featuredItems.map(renderFeaturedCard).join("")}</div>`);
  if (directoryItems.length > 0) parts.push(`<div class="portals-ledger-list">${directoryItems.map(renderLedgerItem).join("")}</div>`);
  grid.innerHTML = parts.join("");

  grid.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modalData = APP_DATA.portalModals[btn.dataset.openModal];
      if (modalData) openInfoModal(modalData.title, modalData.html);
    });
  });
}

// ============================================================================
// رسم الأقسام الثابتة + هيئة التدريس
// ============================================================================
function renderStaticSectionsFromData() {
  const metricsEl = document.getElementById("metricsRibbon");
  if (metricsEl) {
    metricsEl.innerHTML = APP_DATA.metrics
      .map(
        (m) => `
        <div class="metric-ledger-cell">
          <div class="metric-cell-top">
            <span class="metric-index-num" dir="ltr">${m.code}</span>
            <span class="metric-svg">${m.icon}</span>
          </div>
          <strong>${m.title}</strong>
          <span>${m.desc}</span>
        </div>
      `
      )
      .join("");
  }

  const visionEl = document.getElementById("visionPillarsList");
  if (visionEl) {
    visionEl.innerHTML = APP_DATA.visionPillars
      .map(
        (v) => `
        <div class="v-pillar-row">
          <span class="v-pillar-num" dir="ltr">${v.num}</span>
          <div><h4>${v.title}</h4><p>${v.desc}</p></div>
        </div>
      `
      )
      .join("");
  }

  const deputiesEl = document.getElementById("deputiesGrid");
  if (deputiesEl) {
    deputiesEl.innerHTML = APP_DATA.deputies
      .map((d) => `<div class="org-deputy-card"><span class="org-deputy-tag">${d.code}</span><strong>${d.title}</strong><span>${d.scope}</span></div>`)
      .join("");
  }

  const momentsEl = document.getElementById("momentsGalleryGrid");
  if (momentsEl) {
    momentsEl.innerHTML = APP_DATA.galleryMoments
      .map(
        (m, idx) => `
        <figure class="bento-moment ${m.span}">
          <button type="button" class="bento-moment-trigger" data-lightbox-index="${idx}" aria-label="عرض صورة ${m.title} بحجم مكبر">
            <img src="${m.src}" alt="${m.title}" width="${m.width}" height="${m.height}" loading="lazy" ${m.imgPos ? `style="object-position:${m.imgPos}"` : ""} />
            <span class="moment-ribbon ribbon-${m.ribbonTone}">${m.ribbon}</span>
            <span class="moment-caption"><strong>${m.title}</strong><small>${m.desc}</small></span>
          </button>
        </figure>
      `
      )
      .join("");

    momentsEl.querySelectorAll("[data-lightbox-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLightboxCustom(APP_DATA.galleryMoments, Number(btn.dataset.lightboxIndex));
      });
    });
  }

  const honorsEl = document.getElementById("honorsLedgerStrip");
  if (honorsEl) {
    honorsEl.innerHTML = APP_DATA.honorsHighlights
      .map((h) => `<div class="honor-ledger-card"><span>${h.badge}</span><strong>${h.title}</strong><p>${h.desc}</p></div>`)
      .join("");
  }

  const faqEl = document.getElementById("faqList");
  if (faqEl) {
    faqEl.innerHTML = APP_DATA.faqs
      .map(
        (f, i) => `
        <details class="faq-item" name="school-faq" ${f.open ? "open" : ""}>
          <summary class="faq-summary">
            <span class="faq-num-tag" dir="ltr">0${i + 1}</span>
            <span class="faq-q-text">${f.q}</span>
          </summary>
          <div class="faq-body">${f.a}</div>
        </details>
      `
      )
      .join("");
  }
}

function renderDeptTabs() {
  const tabsWrap = document.getElementById("deptTabs");
  if (!tabsWrap) return;

  tabsWrap.innerHTML = APP_DATA.deptTabs
    .map((t) => {
      const sel = t.key === APP_STATE.deptFilter;
      return `<button type="button" role="tab" id="${t.id}" class="dept-pill" data-dept="${t.key}" aria-selected="${sel}" tabindex="${sel ? "0" : "-1"}">${t.label}</button>`;
    })
    .join("");

  bindAccessibleTablist(tabsWrap, (tabBtn) => {
    APP_STATE.deptFilter = tabBtn.dataset.dept || "all";
    const grid = document.getElementById("teachersGrid");
    if (grid) grid.setAttribute("aria-labelledby", tabBtn.id);
    renderFacultyCards();
  });
}

function renderFacultyCards() {
  const grid = document.getElementById("teachersGrid");
  if (!grid) return;

  const list =
    APP_STATE.deptFilter === "all" ? APP_DATA.faculty : APP_DATA.faculty.filter((item) => item.dept === APP_STATE.deptFilter);

  grid.innerHTML = list
    .map(
      (item) => `
      <article class="faculty-card">
        <div class="faculty-card-head">
          <div class="faculty-avatar-inner" aria-hidden="true">${item.icon}</div>
          <span class="faculty-rank-pill">${item.rank}</span>
        </div>
        <h3>${item.name}</h3>
        <p class="faculty-subject">${item.subject}</p>
        <button type="button" class="faculty-more-btn" data-faculty-id="${item.id}">
          <span>تفاصيل القسم</span>${SVG_ICONS.arrowOut}
        </button>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-faculty-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const found = APP_DATA.faculty.find((f) => f.id === btn.dataset.facultyId);
      if (!found) return;
      openInfoModal(
        found.name,
        `<p><strong>الدرجة الإشرافية:</strong> ${found.rank}</p>
         <p><strong>التخصصات والمواد:</strong> ${found.subject}</p>
         <p><strong>الصفوف المستهدفة:</strong> ${found.grades}</p>
         <hr class="modal-rule" />
         <p>${found.details}</p>`
      );
    });
  });
}

// ============================================================================
// التهيئة الرئيسية
// ============================================================================
document.addEventListener("DOMContentLoaded", () => {
  updateLiveSchoolPulse();
  setInterval(updateLiveSchoolPulse, 30000);

  // تجهيز النوافذ المنبثقة
  const lightboxDialog = document.getElementById("lightboxDialog");
  const portalInfoDialog = document.getElementById("portalInfoDialog");
  const fbSyncConfigDialog = document.getElementById("fbSyncConfigDialog");
  [lightboxDialog, portalInfoDialog, fbSyncConfigDialog].forEach(installDialogLightDismissFallback);

  document.getElementById("lbPrevBtn")?.addEventListener("click", () => updateLightboxView(APP_STATE.lightboxIdx - 1));
  document.getElementById("lbNextBtn")?.addEventListener("click", () => updateLightboxView(APP_STATE.lightboxIdx + 1));
  document.addEventListener("keydown", (e) => {
    if (!lightboxDialog?.open) return;
    if (e.key === "ArrowRight") updateLightboxView(APP_STATE.lightboxIdx - 1);
    if (e.key === "ArrowLeft") updateLightboxView(APP_STATE.lightboxIdx + 1);
  });

  // البانر الرئيسي والأقسام
  renderHeroScenes();
  syncHeroAutoplay();
  document.getElementById("heroPrevBtn")?.addEventListener("click", () => setHeroScene(APP_STATE.heroIdx - 1));
  document.getElementById("heroNextBtn")?.addEventListener("click", () => setHeroScene(APP_STATE.heroIdx + 1));
  document.getElementById("heroAutoplayBtn")?.addEventListener("click", () => {
    APP_STATE.heroAutoplay = !APP_STATE.heroAutoplay;
    syncHeroAutoplay();
  });

  // الأقسام الثابتة والمنصات
  renderStaticSectionsFromData();
  renderPortalsMatrix();

  bindAccessibleTablist(document.getElementById("portalAudienceTabs"), (tabBtn) => {
    APP_STATE.portalAudience = tabBtn.dataset.audience || "all";
    renderPortalsMatrix();
  });

  document.getElementById("portalSearchInput")?.addEventListener("input", (e) => {
    APP_STATE.portalQuery = e.target.value || "";
    renderPortalsMatrix();
  });

  document.querySelectorAll('[data-open-modal="qureoGuideModal"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = APP_DATA.portalModals.qureoGuideModal;
      if (m) openInfoModal(m.title, m.html);
    });
  });

  // البث الحي لأحدث منشور من فيسبوك + تحديث دوري كل ١٥ دقيقة + تحديث العداد كل دقيقة
  if (document.getElementById("fbLatestSpotlight")) {
    loadLiveFacebookFeed(false);
    setInterval(() => {
      if (APP_STATE.liveFeed) renderFacebookFeedUI();
    }, 60000);
    setInterval(() => {
      loadLiveFacebookFeed(true);
    }, 15 * 60 * 1000);
  }

  document.getElementById("fbForceRefreshBtn")?.addEventListener("click", () => loadLiveFacebookFeed(true));

  document.querySelectorAll("#newsCatTabs .news-cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      APP_STATE.newsCat = btn.dataset.cat || "all";
      document.querySelectorAll("#newsCatTabs .news-cat-btn").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderFacebookFeedUI();
    });
  });

  // نافذة إعداد المزامنة والنشر السريع
  const rssInput = document.getElementById("rssFeedUrlInput");
  if (rssInput) rssInput.value = localStorage.getItem(STORAGE_RSS_KEY) || "";

  document.getElementById("openFbSyncConfigBtn")?.addEventListener("click", () => fbSyncConfigDialog?.showModal());

  document.getElementById("saveAndSyncRssBtn")?.addEventListener("click", async () => {
    const val = (rssInput?.value || "").trim();
    const feedback = document.getElementById("rssSyncFeedback");
    if (val && !val.startsWith("https://")) {
      if (feedback) feedback.textContent = "يرجى إدخال رابط يبدأ بـ https://";
      return;
    }
    if (val) localStorage.setItem(STORAGE_RSS_KEY, val);
    else localStorage.removeItem(STORAGE_RSS_KEY);

    if (feedback) feedback.textContent = "جاري اختبار الرابط وسحب أحدث منشور...";
    await loadLiveFacebookFeed(true);
    if (feedback) {
      feedback.textContent = val
        ? "تم ربط رابط التغذية وحفظه؛ سيتم سحب أحدث منشور تلقائياً كل ١٥ دقيقة."
        : "تم إزالة رابط التغذية المخصص والعودة للمصدر الرسمي.";
    }
  });

  document.getElementById("previewQuickPostBtn")?.addEventListener("click", () => {
    const title = document.getElementById("quickPostTitleInput")?.value.trim();
    const body = document.getElementById("quickPostBodyInput")?.value.trim();
    const img = document.getElementById("quickPostImgInput")?.value.trim();
    const link = document.getElementById("quickPostLinkInput")?.value.trim() || APP_DATA.fbConfig.groupUrl;
    const feedback = document.getElementById("quickPostFeedback");

    if (!title || !body) {
      if (feedback) feedback.textContent = "اكتب عنوان المنشور ونصه أولاً.";
      return;
    }
    const postObj = {
      id: `custom-${Date.now()}`,
      publishedAt: new Date().toISOString(),
      category: "announcements",
      isUrgent: true,
      tag: "بيان عاجل • نشر سريع",
      title,
      body,
      images: img ? [{ src: img, alt: title, label: "صورة المنشور" }] : [],
      permalink: link,
      metaStats: "معاينة حية من البوابة",
    };
    localStorage.setItem(STORAGE_PREVIEW_POST_KEY, JSON.stringify(postObj));
    APP_STATE.selectedPostId = postObj.id;
    loadLiveFacebookFeed(false);
    if (feedback) feedback.textContent = "تم تفعيل المنشور كأحدث منشور في البوابة!";
  });

  document.getElementById("copyQuickPostJsonBtn")?.addEventListener("click", async () => {
    const title = document.getElementById("quickPostTitleInput")?.value.trim() || "عنوان المنشور";
    const body = document.getElementById("quickPostBodyInput")?.value.trim() || "نص المنشور";
    const img = document.getElementById("quickPostImgInput")?.value.trim();
    const link = document.getElementById("quickPostLinkInput")?.value.trim() || APP_DATA.fbConfig.groupUrl;
    const feedback = document.getElementById("quickPostFeedback");

    const jsonSnippet = JSON.stringify(
      {
        id: `post-${new Date().toISOString().slice(0, 10)}`,
        publishedAt: new Date().toISOString(),
        category: "announcements",
        isUrgent: true,
        tag: "بيان رسمي • جروب المدرسة",
        title,
        body,
        images: img ? [{ src: img, alt: title, label: "مرفق المنشور" }] : [],
        permalink: link,
        metaStats: "منشور رسمي معتمد",
      },
      null,
      2
    );
    try {
      await navigator.clipboard.writeText(jsonSnippet);
      if (feedback) feedback.textContent = "تم نسخ كود JSON! أضفه لأعلى مصفوفة posts في data/fb-feed.json.";
    } catch {
      if (feedback) feedback.textContent = "تعذر النسخ التلقائي — تأكد من صلاحية الحافظة.";
    }
  });

  // قائمة الموبايل والتابلت
  const menuToggleBtn = document.getElementById("menuToggleBtn");
  const primaryNav = document.getElementById("primaryNav");
  const topHeader = document.getElementById("topHeader");
  const mainEl = document.querySelector("main");

  function closeMobileMenu() {
    if (!menuToggleBtn || !primaryNav) return;
    primaryNav.classList.remove("open");
    menuToggleBtn.classList.remove("is-open");
    menuToggleBtn.setAttribute("aria-expanded", "false");
    mainEl?.removeAttribute("inert");
  }

  if (menuToggleBtn && primaryNav) {
    menuToggleBtn.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      menuToggleBtn.classList.toggle("is-open", isOpen);
      menuToggleBtn.setAttribute("aria-expanded", String(isOpen));
      if (mainEl) mainEl.toggleAttribute("inert", isOpen);
    });
    primaryNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileMenu));
    document.addEventListener("click", (e) => {
      if (primaryNav.classList.contains("open") && topHeader && !topHeader.contains(e.target)) closeMobileMenu();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && primaryNav.classList.contains("open")) {
        closeMobileMenu();
        menuToggleBtn.focus();
      }
    });
    window.addEventListener(
      "resize",
      () => {
        if (window.innerWidth > 1140 && primaryNav.classList.contains("open")) closeMobileMenu();
      },
      { passive: true }
    );
  }

  // Scroll-Spy الدقيق لجميع الأقسام
  const navLinks = Array.from(document.querySelectorAll(".primary-nav .nav-link[data-section]"));
  const trackedSections = Array.from(document.querySelectorAll("section[id]"));

  function updateActiveNavOnScroll() {
    const triggerY = window.scrollY + 150;
    let activeId = "home";
    for (const sec of trackedSections) {
      if (sec.offsetTop <= triggerY) activeId = sec.id;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      activeId = "campus-reel";
    }
    navLinks.forEach((l) => {
      const isAct = l.dataset.section === activeId;
      l.classList.toggle("active", isAct);
      l.setAttribute("aria-current", isAct ? "true" : "false");
    });
  }

  window.addEventListener("scroll", updateActiveNavOnScroll, { passive: true });
  updateActiveNavOnScroll();

  // مستندات التقديم والتحويل الرسمية (04 / ADMISSIONS & DOCS)
  initAdmissionsDocs();

  // شريط وشبكة صور هيئة التدريس في أسفل الموقع (22 صورة محسّنة)
  initCampusReelMarquee();

  // زر العودة للأعلى بمؤشر التقدم الدائري
  initBackToTopRing();
});

const ADMISSIONS_DOCS = [
  {
    id: "grade1",
    tabLabel: "أولى ثانوي (مستجدين)",
    badge: "الصف الأول الثانوي العام — المنيا",
    title: "الأوراق المطلوبة لتقديم المستجدين بعد الشهادة الإعدادية",
    guideHeading: "خطوات التقديم وتسليم الملف (الصف الأول الثانوي)",
    note: "يُشترط استيفاء مجموع القبول المعتمد من مديرية التربية والتعليم بالمنيا والتسجيل الإلكتروني أولاً؛ وتُعلن المواعيد والحد الأدنى للقبول سنوياً عبر جروب المدرسة الرسمي ولوحة الإعلانات.",
    docs: [
      { id: "g1-1", text: "استمارة التقديم الإلكترونية المطبوعة من موقع تنسيق وزارة التربية والتعليم (tansiksec.emis.gov.eg) + ٣ صور منها.", req: "إلزامي" },
      { id: "g1-2", text: "أصل شهادة النجاح في الشهادة الإعدادية (بيان الدرجات المعتمد) + ٤ صور واضحة منها.", req: "إلزامي" },
      { id: "g1-3", text: "أصل شهادة الميلاد الكمبيوتر (حديثة) للطالب + ٤ صور منها.", req: "إلزامي" },
      { id: "g1-4", text: "عدد ٦ صور شخصية حديثة للطالب (مقاس ٤×٦ خلفية بيضاء) مدوّن على ظهرها الاسم رباعياً.", req: "إلزامي" },
      { id: "g1-5", text: "صورة بطاقة الرقم القومي لولي الأمر (الأب والأم) سارية ومدوّن عليها رقم الهاتف المحمول.", req: "إلزامي" },
      { id: "g1-6", text: "أصل إيصال سداد المصروفات الدراسية من مكتب البريد المصري (أو فوري) + ٣ صور منه.", req: "إلزامي" },
      { id: "g1-7", text: "ملف التقديم الكامل (حافظة بلاستيكية + طلب الالتحاق + إقرار ولي الأمر بالالتزام بالحضور واللوائح + بطاقة التأمين الصحي).", req: "إلزامي" },
      { id: "g1-8", text: "الطوابع والدمغات المقررة (طابع مهن تعليمية + طابع دعم وتنمية المشروعات التعليمية وفق فئات الإدارة).", req: "إلزامي" },
    ],
    steps: [
      "التسجيل الإلكتروني أولاً على بوابة تنسيق الثانوية العامة وطباعة استمارة القبول بالمدرسة.",
      "سداد المصروفات الدراسية المقررة بمكتب البريد المصري والاحتفاظ بأصل الإيصال وصوره.",
      "استيفاء كافة الأوراق والدمغات داخل ملف التقديم وحافظة بلاستيكية.",
      "تسليم الملف بمكتب شؤون الطلاب بمقر المدرسة بشرق المحطة بحضور ولي الأمر في المواعيد المعلنة.",
    ],
  },
  {
    id: "transfer",
    tabLabel: "التحويل (أولى / تانية / تالتة)",
    badge: "التحويل بين المدارس الثانوية العامة",
    title: "الأوراق والضوابط الرسمية للتحويل إلى المدرسة",
    guideHeading: "مسار اعتماد طلب التحويل الرسمي",
    note: "تُفحص طلبات التحويل للصف الأول الثانوي بلجان المديرية التعليمية بالمنيا، بينما تُرفع تحويلات الصفين الثاني والثالث الثانوي للجنة المركزية للتعليم الثانوي بالوزارة وفق الكتب الدورية المنظمة (غالباً خلال يوليو وأغسطس).",
    docs: [
      { id: "tr-1", text: "استمارة طلب التحويل المعتمدة (٤ نسخ مطبوعة) بعد التسجيل الإلكتروني المبدئي بالإدارة أو المديرية.", req: "إلزامي" },
      { id: "tr-2", text: "أصل بيان نجاح آخر صف دراسي اجتازه الطالب (أو بيان قيد حديث مختوم بخاتم النسر) من المدرسة والإدارة المحوّل منها.", req: "إلزامي" },
      { id: "tr-3", text: "صورة شهادة الميلاد المميكنة للطالب + صورة بطاقة الرقم القومي السارية لولي الأمر.", req: "إلزامي" },
      { id: "tr-4", text: "إيصال سداد رسوم طلب التحويل المقررة (البريد / الدفع الإلكتروني) مرفقاً بالطوابع التعليمية المقررة.", req: "إلزامي" },
      { id: "tr-5", text: "مستند سبب التحويل الموثّق (إيصال مرافق حديث أو عقد إيجار موثّق لتغيير السكن، أو بيان قيد للأخ لـ«لم الشمل»، أو حكم الولاية التعليمية).", req: "حسب السبب" },
      { id: "tr-6", text: "موافقة اللجنة المركزية المختصة (ديوان المديرية لأولى ثانوي — أو اللجنة المركزية بالوزارة لثانية وثالثة ثانوي).", req: "اعتماد نهائي" },
    ],
    steps: [
      "استيفاء طلب التحويل الإلكتروني والورقي في الفترة المعلنة بالإجازة الصيفية.",
      "اعتماد بيان النجاح أو القيد من المدرسة الحالية والإدارة التعليمية التابع لها الطالب.",
      "تقديم الملف للجنة المختصة بالمديرية (لأولى ثانوي) أو الوزارة (لثانية وثالثة ثانوي).",
      "بعد صدور الموافقة النهائية، يُسلم الملف لشؤون الطلاب بالمدرسة لقيد الطالب رسمياً.",
    ],
  },
  {
    id: "exam3",
    tabLabel: "استمارة امتحانات تالتة ثانوي",
    badge: "الشهادة الثانوية العامة",
    title: "مستندات تسليم استمارة التقدم لامتحانات الثانوية العامة",
    guideHeading: "خطوات اعتماد استمارة الامتحانات بالمدرسة",
    note: "يُرجى مراجعة بيانات الشعبة (علمي علوم / علمي رياضة / أدبي) واللغة الثانية والديانة بدقة تامة قبل الطباعة والتسليم لمكتب شؤون الطلاب.",
    docs: [
      { id: "ex-1", text: "استمارة التقديم الإلكترونية للامتحانات مطبوعة بالألوان من موقع الوزارة بعد التسجيل بالبريد المدرسي الموحد.", req: "إلزامي" },
      { id: "ex-2", text: "أصل شهادة الميلاد الكمبيوتر الحديثة للطالب + ٢ صورة منها.", req: "إلزامي" },
      { id: "ex-3", text: "عدد ٤ صور شخصية حديثة (٤×٦ خلفية بيضاء) مطابقة للصورة المرفوعة إلكترونياً ومكتوب عليها اسم الطالب.", req: "إلزامي" },
      { id: "ex-4", text: "أصل إيصال سداد رسوم التقدم لامتحانات الثانوية العامة + إيصال المصروفات وتأمين التابلت (البريد / فوري) + ٢ صورة لكل إيصال.", req: "إلزامي" },
      { id: "ex-5", text: "صورة بطاقة الرقم القومي للطالب (إن وُجدت) وصورة بطاقة ولي الأمر، داخل حافظة بلاستيكية.", req: "إلزامي" },
    ],
    steps: [
      "تفعيل البريد المدرسي الموحد وتسجيل بيانات الاستمارة الإلكترونية ومراجعتها بدقة.",
      "سداد رسوم التقدم للامتحانات والمصروفات الدراسية بمكتب البريد أو فوري.",
      "طباعة الاستمارة بالألوان والتوقيع عليها من الطالب وولي الأمر.",
      "تسليم الملف كاملاً لمكتب شؤون الطلاب بالمدرسة للمراجعة والختم قبل الموعد النهائي.",
    ],
  },
];

function initAdmissionsDocs() {
  const tabsBar = document.getElementById("admissionsTabsBar");
  const checklistEl = document.getElementById("admissionsChecklist");
  const stepsEl = document.getElementById("admStepsList");
  const copyBtn = document.getElementById("admCopyListBtn");
  const resetBtn = document.getElementById("admResetChecksBtn");
  const feedbackEl = document.getElementById("admCopyFeedback");
  if (!tabsBar || !checklistEl || !stepsEl) return;

  const STORAGE_KEY = "bmhs_admissions_checks_v1";
  let checkedMap = {};
  try {
    checkedMap = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch {
    checkedMap = {};
  }

  let activeIdx = 0;

  tabsBar.innerHTML = ADMISSIONS_DOCS.map(
    (cat, i) => `
      <button
        type="button"
        role="tab"
        class="adm-tab-btn${i === 0 ? " active" : ""}"
        data-adm-idx="${i}"
        aria-selected="${i === 0 ? "true" : "false"}"
        tabindex="${i === 0 ? "0" : "-1"}"
      >
        <span class="adm-tab-num" dir="ltr">0${i + 1}</span>
        <span>${cat.tabLabel}</span>
      </button>
    `
  ).join("");

  function updateProgress(cat) {
    const done = cat.docs.filter((d) => Boolean(checkedMap[d.id])).length;
    const total = cat.docs.length;
    const txtEl = document.getElementById("admProgressText");
    const fillEl = document.getElementById("admProgressFill");
    if (txtEl) txtEl.textContent = `${done} / ${total}`;
    if (fillEl) fillEl.style.transform = `scaleX(${total ? done / total : 0})`;
  }

  function renderCategory(idx) {
    activeIdx = Math.max(0, Math.min(ADMISSIONS_DOCS.length - 1, idx));
    const cat = ADMISSIONS_DOCS[activeIdx];

    tabsBar.querySelectorAll(".adm-tab-btn").forEach((btn, i) => {
      const sel = i === activeIdx;
      btn.classList.toggle("active", sel);
      btn.setAttribute("aria-selected", String(sel));
      btn.tabIndex = sel ? 0 : -1;
    });

    const setTxt = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setTxt("admCategoryBadge", cat.badge);
    setTxt("admPanelTitle", cat.title);
    setTxt("admGuideHeading", cat.guideHeading);
    setTxt("admOfficialNote", cat.note);
    if (feedbackEl) feedbackEl.textContent = "";

    checklistEl.innerHTML = cat.docs
      .map((doc, i) => {
        const isChecked = Boolean(checkedMap[doc.id]);
        return `
          <li class="adm-doc-item${isChecked ? " is-done" : ""}">
            <label class="adm-doc-label">
              <input type="checkbox" class="adm-doc-checkbox" data-doc-id="${doc.id}" ${isChecked ? "checked" : ""} />
              <span class="adm-doc-num" dir="ltr">0${i + 1}</span>
              <span class="adm-doc-text">${doc.text}</span>
              <span class="adm-doc-tag">${doc.req}</span>
            </label>
          </li>
        `;
      })
      .join("");

    stepsEl.innerHTML = cat.steps.map((s) => `<li>${s}</li>`).join("");
    updateProgress(cat);
  }

  tabsBar.addEventListener("click", (e) => {
    const btn = e.target.closest(".adm-tab-btn");
    if (!btn) return;
    renderCategory(Number(btn.dataset.admIdx || 0));
  });

  checklistEl.addEventListener("change", (e) => {
    const cb = e.target.closest(".adm-doc-checkbox");
    if (!cb) return;
    const id = cb.dataset.docId;
    checkedMap[id] = cb.checked;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {}
    cb.closest(".adm-doc-item")?.classList.toggle("is-done", cb.checked);
    updateProgress(ADMISSIONS_DOCS[activeIdx]);
  });

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const cat = ADMISSIONS_DOCS[activeIdx];
      const text = `${cat.title} — مدرسة بني مزار الثانوية الجديدة بنين:\n` + cat.docs.map((d, i) => `${i + 1}. ${d.text}`).join("\n");
      try {
        await navigator.clipboard.writeText(text);
        if (feedbackEl) feedbackEl.textContent = "تم نسخ قائمة المستندات بنجاح!";
      } catch {
        if (feedbackEl) feedbackEl.textContent = "تعذر النسخ التلقائي.";
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      const cat = ADMISSIONS_DOCS[activeIdx];
      cat.docs.forEach((d) => {
        delete checkedMap[d.id];
      });
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
      } catch {}
      renderCategory(activeIdx);
      if (feedbackEl) feedbackEl.textContent = "تمت إعادة ضبط العلامات.";
    });
  }

  renderCategory(0);
}

function initCampusReelMarquee() {
  const track = document.getElementById("campusReelTrack");
  const viewport = document.getElementById("campusReelViewport");
  const toggleBtn = document.getElementById("campusReelToggleBtn");
  const gridBtn = document.getElementById("campusReelGridBtn");
  if (!track || !viewport) return;

  const totalTeachers = 22;
  const photos = Array.from({ length: totalTeachers }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      src: `assets/images/teachers/teacher-${num}.jpg`,
      title: `أسرة هيئة التدريس (${num} / ${totalTeachers})`,
      desc: "معلمو وقيادات مدرسة بني مزار الثانوية الجديدة بنين — شرق المحطة",
    };
  });

  const renderGroup = (isClone) =>
    photos
      .map(
        (photo, idx) => `
        <button
          type="button"
          class="reel-photo-card"
          data-reel-index="${idx}"
          ${isClone ? 'aria-hidden="true" tabindex="-1"' : `aria-label="تكبير ${photo.title}"`}
        >
          <img src="${photo.src}" alt="${isClone ? "" : photo.title}" loading="eager" decoding="async" />
          <span class="reel-card-shine" aria-hidden="true"></span>
          <span class="reel-card-meta" dir="rtl">
            <span class="reel-card-num" dir="ltr">#${String(idx + 1).padStart(2, "0")}</span>
            <span class="reel-card-zoom">معاينة</span>
          </span>
        </button>
      `
      )
      .join("");

  track.innerHTML = `<div class="reel-marquee-group">${renderGroup(false)}</div><div class="reel-marquee-group" aria-hidden="true">${renderGroup(true)}</div>`;
  viewport.scrollLeft = 0;

  track.addEventListener("click", (e) => {
    const card = e.target.closest(".reel-photo-card");
    if (!card) return;
    const idx = Number(card.dataset.reelIndex || 0);
    openLightboxCustom(photos, idx);
  });

  if (toggleBtn) {
    const labelSpan = toggleBtn.querySelector("span:last-child");
    toggleBtn.addEventListener("click", () => {
      const paused = viewport.classList.toggle("is-paused");
      toggleBtn.classList.toggle("is-paused-state", paused);
      if (labelSpan) labelSpan.textContent = paused ? "تشغيل الحركة" : "إيقاف الحركة";
    });
  }

  if (gridBtn) {
    const gridLabel = gridBtn.querySelector("span:last-child");
    gridBtn.addEventListener("click", () => {
      const isGrid = viewport.classList.toggle("is-grid-mode");
      if (gridLabel) {
        gridLabel.textContent = isGrid ? "العودة للشريط المتحرك" : "عرض الشبكة الكاملة (٢٢)";
      }
      if (toggleBtn) toggleBtn.hidden = isGrid;
    });
  }
}

function initBackToTopRing() {
  const btn = document.getElementById("backToTopBtn");
  const circle = document.getElementById("backToTopCircle");
  if (!btn) return;

  const onScroll = () => {
    const y = window.scrollY;
    btn.hidden = y < 420;
    if (circle && y >= 420) {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (y / max) * 100));
      circle.style.strokeDashoffset = String(100 - pct);
    }
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
