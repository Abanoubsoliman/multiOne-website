export type Lang = 'en' | 'ar';

/**
 * All site copy in one place. English is the source of truth; Arabic must mirror its keys.
 * Content follows the company's own published material (themultione.com). No invented numbers.
 */
const en = {
  nav: {
    home: 'Home',
    smartHome: 'Smart Home',
    smartOffice: 'Smart Office',
    services: 'Services',
    about: 'About',
    contact: 'Contact',
    demo: 'Demo',
    cta: 'Get a quote',
    menu: 'Menu',
    close: 'Close menu',
    switchTo: 'العربية',
    switchLabel: 'Switch to Arabic',
  },
  hero: {
    eyebrow: 'Automation & Networking · Cairo · Dubai',
    l1: 'Unleash the power of',
    l2: 'your home.',
    sub: 'The MultiOne is the one stop shop for all your automation and networking needs, for residential and commercial clients. Delivered on time, exactly to your requirements, with after-sales support tailored to you.',
    c1: 'Start your project',
    c2: 'Try the live demo',
    scroll: 'Scroll',
  },
  facts: {
    offices: 'Offices: Cairo & Dubai',
    lines: 'Solution lines',
    app: 'App to run it all',
  },
  marqueeWords: ['Home networking', 'Lighting control', 'Shutter control', 'Garden irrigation', 'Security systems', 'Commercial networking', 'KNX', 'Fibaro', 'Hikvision', 'Dahua', 'Mobile app'],
  promise: {
    eyebrow: 'Our promise',
    title: 'On time. As specified. Supported after.',
    items: [
      { t: 'On time', d: 'We pride ourselves on delivering every project on schedule.' },
      { t: 'As per your requirements', d: 'Every solution is built around what you actually asked for.' },
      { t: 'After-sales support', d: 'Custom tailored assistance for each client, so everything keeps running smoothly.' },
    ],
  },
  split: {
    eyebrow: 'Two worlds, one team',
    home: {
      t: 'Smart Home',
      d: 'Lighting scenes, climate, shutters, audio, security and intercom, controlled from wall panels, phone and voice.',
      c: 'Explore Smart Home',
    },
    office: {
      t: 'Smart Office',
      d: 'Meeting room automation, occupancy based energy savings, access control and building-wide monitoring.',
      c: 'Explore Smart Office',
    },
  },
  demo: {
    eyebrow: 'Experience it for yourself',
    title: 'Run a smart home from this page.',
    sub: 'A simplified demo of what the mobile app controls. Pick a room, then play with lights, shutters, climate, security and irrigation.',
    note: 'Simplified demo. It does not show the full capability or exact interface of the product.',
    rooms: { living: 'Living Room', kitchen: 'Kitchen', bedroom: 'Bedroom', office: 'Office', garden: 'Garden' },
    lights: 'Lights',
    shutters: 'Shutters',
    climate: 'Climate',
    security: 'Security',
    irrigation: 'Irrigation',
    on: 'On',
    off: 'Off',
    armed: 'Armed',
    disarmed: 'Disarmed',
    open: 'Open',
    closed: 'Closed',
    running: 'Running',
    idle: 'Idle',
    scenes: 'Scenes',
    sceneNames: { morning: 'Morning', movie: 'Movie', away: 'Away', night: 'Night' },
    welcome: 'Welcome home',
  },
  about2: {
    eyebrow: 'More about us',
    cards: [
      { k: 'Our vision', t: 'Be capable of more with our solutions', img: 'dashboard' },
      { k: 'Our mission', t: 'Feature-rich solutions, effortless smart living', img: 'lock-app' },
      { k: 'We offer', t: 'Residential', img: 'living' },
      { k: 'We offer', t: 'Commercial', img: 'office' },
    ],
  },
  faq: {
    eyebrow: 'FAQs',
    title: 'Simple and clear answers.',
    items: [
      {
        q: 'What services does The MultiOne provide?',
        a: 'We offer tailored networking and automation solutions for residential and commercial clients, including home networking, lighting and shutter control, garden irrigation, security systems, and commercial-grade networking infrastructure.',
      },
      {
        q: 'Can I control all my smart devices from one place?',
        a: 'Yes. All our automation solutions are designed to be simple and user-friendly. You can control multiple devices through a single mobile app, whether you are at home or away.',
      },
      {
        q: 'Do you provide after-sales support?',
        a: 'Yes. Each solution comes with custom tailored assistance to make sure everything continues running smoothly.',
      },
      {
        q: 'Can you work on a home that is already finished?',
        a: 'Often yes. Where re-cabling is not possible we combine wireless devices with the wired system, so you still get one app and one point of support.',
      },
    ],
  },
  process: {
    eyebrow: 'How we work',
    title: 'From first call to a building that responds.',
    steps: [
      { t: 'Consult', d: 'We listen, walk the site and define what the building should do.' },
      { t: 'Design', d: 'Schematics, topology, bill of quantities and a clear scope.' },
      { t: 'Install', d: 'Clean cabling, panels and devices installed by our own technicians.' },
      { t: 'Program', d: 'Programming, scenes, logic and visualization tuned on site.' },
      { t: 'Support', d: 'Training, documentation and ongoing maintenance.' },
    ],
  },
  tech: {
    eyebrow: 'Technology we integrate',
    title: 'Trusted brands, open protocols.',
    sub: 'We specify devices from manufacturers we can still support years after handover.',
  },
  cta: {
    title: 'Have a building in mind?',
    sub: 'Tell us about your villa, office or project. We reply within one working day.',
    c: 'Talk to our team',
  },
  services: {
    eyebrow: 'Services',
    title: 'Automation and networking, under one roof.',
    sub: 'Tailored solutions for residential and commercial clients.',
    items: [
      { t: 'Home networking', d: 'Reliable wired and Wi-Fi networks designed for streaming, work and every connected device in the house.' },
      { t: 'Lighting control', d: 'Scenes, dimming and schedules for every room, controlled from the wall, the app or automatically.' },
      { t: 'Shutter control', d: 'Motorised shutters and blinds that follow your schedule, the sun and your scenes.' },
      { t: 'Garden irrigation', d: 'Automated watering zones with schedules you control from the same app.' },
      { t: 'Security systems', d: 'Cameras, access control and alarms integrated with the rest of your automation.' },
      { t: 'Commercial-grade networking', d: 'Structured networking infrastructure for offices and commercial spaces.' },
    ],
  },
  home: {
    eyebrow: 'Smart Home',
    title: 'A home that already knows what you want.',
    sub: 'Walk in, and the lights, shades and climate are already right. Leave, and everything powers down.',
    features: [
      { t: 'Lighting scenes', d: 'Dimming, colour temperature and one-touch scenes for every room and every mood.' },
      { t: 'Climate & shading', d: 'Comfort by zone, shutters that follow the sun, and air conditioning integrated with the system.' },
      { t: 'Security & access', d: 'Cameras, door stations and alarm logic reacting together.' },
      { t: 'Audio & video', d: 'Multi-room audio and clean AV distribution with no cable clutter.' },
      { t: 'Voice & app control', d: 'Wall touch panels, mobile app and voice assistants.' },
      { t: 'Energy savings', d: 'Presence and schedule based control that lowers the bill.' },
    ],
    faqTitle: 'Questions we hear often',
    faq: [
      { q: 'Does it work without internet?', a: 'Yes. Local control keeps running on the bus. Internet is only needed for remote access.' },
      { q: 'Can you add it to an existing home?', a: 'Often yes. We combine wireless and wired devices where re-cabling is not possible.' },
      { q: 'Which brands do you use?', a: 'We work with certified devices from several manufacturers and integrate Fibaro where it fits.' },
    ],
  },
  office: {
    eyebrow: 'Smart Office',
    title: 'Workplaces that save energy and time.',
    sub: 'Automation that adapts to who is in the room, and reports what the building uses.',
    features: [
      { t: 'Meeting room automation', d: 'One touch for lighting, blinds, display and air conditioning.' },
      { t: 'Occupancy & daylight control', d: 'Lighting and cooling that follow presence and sunlight.' },
      { t: 'Access control', d: 'Cards, mobile and biometric access with logs and schedules.' },
      { t: 'Monitoring & reporting', d: 'See consumption by floor, zone and system.' },
      { t: 'CCTV integration', d: 'IP cameras tied into alarms and access events.' },
      { t: 'Scalable by design', d: 'Start with one floor, grow to the whole building.' },
    ],
    faqTitle: 'Questions we hear from offices',
    faq: [
      { q: 'Can we start with one floor and expand later?', a: 'Yes. Systems are sized for the building, so a later floor is an extension rather than a rebuild.' },
      { q: 'Will it work with our existing network?', a: 'Usually. We review the current infrastructure first and tell you what has to change before quoting.' },
      { q: 'Do you hand over documentation?', a: 'Yes. You get the as-built drawings and the project files, so another integrator is never a dead end.' },
    ],
  },
  about: {
    eyebrow: 'About The MultiOne',
    title: 'Automation and networking, done properly.',
    p1: 'The MultiOne is the one stop shop for automation and networking, for residential and commercial clients, with offices in Cairo and Dubai.',
    p2: 'We keep design, supply, programming and commissioning in one team, so what is agreed on paper is what works on site.',
    vision: { t: 'Vision', d: 'Buildings that are comfortable, efficient and simple to live and work in.' },
    mission: { t: 'Mission', d: 'Deliver reliable, standards based automation, documented and supported for the long run.' },
    values: [
      { t: 'On time', d: 'Delivered on schedule, as agreed.' },
      { t: 'As specified', d: 'Clear scope, clear pricing, no surprises.' },
      { t: 'Open standards', d: 'Open protocols over closed ecosystems.' },
      { t: 'Support', d: 'We stay after the project goes live.' },
    ],
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Let’s talk about your project.',
    sub: 'Tell us about the site and what you want the building to do. We reply within one working day.',
    name: 'Full name',
    email: 'Email',
    phone: 'Phone',
    subject: 'Subject',
    message: 'Tell us about the project',
    send: 'Send message',
    sending: 'Sending…',
    ok: 'Message sent. We will contact you soon.',
    err: 'Could not send from the page. Your email app will open instead so the message is not lost.',
    required: 'Required',
    optional: 'optional',
    address: 'Address',
    hours: 'Working hours',
    hoursValue: 'Saturday to Thursday, 9:00 to 18:00',
    cairo: 'Cairo, Egypt',
    dubai: 'Dubai, UAE',
    instagram: 'Instagram',
    map: 'Open in Maps',
    formNote: 'We use your details only to answer your enquiry.',
    direct: 'Prefer to write or call directly?',
  },
  footer: {
    tag: 'One stop shop for automation and networking.',
    explore: 'Explore',
    services: 'Services',
    contact: 'Contact',
    rights: 'All rights reserved.',
    privacy: 'Privacy',
    terms: 'Terms',
  },
  notFound: {
    title: 'This page is not wired up.',
    sub: 'The link may be old, or the page moved. Everything else is one tap away.',
    cta: 'Back to home',
  },
  legal: {
    privacy: {
      title: 'Privacy Policy',
      intro: 'This site is a brochure for our services. It collects as little as possible.',
      sections: [
        {
          h: 'What we collect',
          p: [
            'If you use the contact form we receive the name, email address, phone number, subject and message you type.',
            'Nothing else is collected. The site sets no advertising or analytics cookies and does not build a profile of you.',
          ],
        },
        {
          h: 'How we use it',
          p: ['Only to answer your enquiry and, if you ask for one, to prepare a quotation. We do not sell or rent your details.'],
        },
        {
          h: 'Who processes it',
          p: [
            'The contact form is delivered by EmailJS, a form delivery service, to our mailbox. The site is hosted by our hosting provider.',
            'Both process the data on our instructions so the message can reach us.',
          ],
        },
        {
          h: 'How long we keep it',
          p: ['Enquiry emails stay in our mailbox while the enquiry or project is active, then are archived or deleted.'],
        },
        {
          h: 'Your choices',
          p: ['Write to us at the address below to ask what we hold about you, to correct it, or to have it deleted.'],
        },
        {
          h: 'Contact',
          p: ['For any privacy question, email us or call the Cairo office. The details are on the contact page.'],
        },
      ],
    },
    terms: {
      title: 'Terms of Use',
      intro: 'These terms cover use of this website. They are not a contract for works.',
      sections: [
        {
          h: 'About this site',
          p: ['This site describes our services. Using it does not create a contract between you and The MultiOne.'],
        },
        {
          h: 'Information only',
          p: [
            'Descriptions, images and examples here are for guidance. The scope, devices and price of any project are set only in a written quotation we issue and you accept.',
          ],
        },
        {
          h: 'Quotations and scope',
          p: ['A quotation is valid for the period stated on it. Anything not listed in it is not included.'],
        },
        {
          h: 'Content and trademarks',
          p: [
            'The MultiOne name, logo and the text of this site belong to us. Manufacturer names and logos belong to their owners and are shown to identify the brands we work with.',
            'Some photographs on this site are licensed stock images, not photographs of our projects.',
          ],
        },
        {
          h: 'Liability',
          p: [
            'We keep this site accurate and available as far as we reasonably can, but we do not promise it will be uninterrupted or free of error.',
          ],
        },
        {
          h: 'Changes and contact',
          p: ['We may update these terms. The date at the top shows the current version. Questions: use the contact page.'],
        },
      ],
    },
  },
  common: {
    learnMore: 'Learn more',
    updated: 'Last updated',
  },
};

export type Dict = typeof en;

const ar: Dict = {
  nav: {
    home: 'الرئيسية',
    smartHome: 'البيت الذكي',
    smartOffice: 'المكتب الذكي',
    services: 'خدماتنا',
    about: 'من نحن',
    contact: 'تواصل معنا',
    demo: 'جرّب بنفسك',
    cta: 'اطلب عرض سعر',
    menu: 'القائمة',
    close: 'اقفل القائمة',
    switchTo: 'English',
    switchLabel: 'التبديل للإنجليزية',
  },
  hero: {
    eyebrow: 'أتمتة وشبكات · القاهرة · دبي',
    l1: 'اكتشف قوة',
    l2: 'بيتك.',
    sub: 'ذا ملتي وان هي مكانك الواحد لكل احتياجات الأتمتة والشبكات للعملاء السكنيين والتجاريين. تسليم في الميعاد وبالظبط حسب طلبك، مع دعم بعد البيع مفصّل لكل عميل.',
    c1: 'ابدأ مشروعك',
    c2: 'جرّب الديمو',
    scroll: 'اسحب',
  },
  facts: {
    offices: 'مكاتب: القاهرة ودبي',
    lines: 'خطوط حلول',
    app: 'تطبيق واحد يتحكم في كل حاجة',
  },
  marqueeWords: ['شبكات المنازل', 'التحكم في الإضاءة', 'التحكم في الستائر', 'ري الحدائق', 'أنظمة الأمان', 'شبكات تجارية', 'KNX', 'Fibaro', 'Hikvision', 'Dahua', 'تطبيق موبايل'],
  promise: {
    eyebrow: 'وعدنا',
    title: 'في الميعاد. زي المطلوب. ودعم بعد التسليم.',
    items: [
      { t: 'في الميعاد', d: 'بنفتخر بتسليم كل مشروع في موعده.' },
      { t: 'حسب متطلباتك', d: 'كل حل بيتبني حوالين اللي طلبته فعلا.' },
      { t: 'دعم بعد البيع', d: 'مساعدة مفصّلة لكل عميل علشان كل حاجة تفضل شغالة بسلاسة.' },
    ],
  },
  split: {
    eyebrow: 'عالمين، فريق واحد',
    home: {
      t: 'البيت الذكي',
      d: 'سيناريوهات إضاءة وتكييف وستائر وصوت وأمان وإنتركم، من لوحات الحائط والموبايل والصوت.',
      c: 'اكتشف البيت الذكي',
    },
    office: {
      t: 'المكتب الذكي',
      d: 'أتمتة غرف الاجتماعات، توفير طاقة حسب التواجد، التحكم في الدخول ومراقبة المبنى كله.',
      c: 'اكتشف المكتب الذكي',
    },
  },
  demo: {
    eyebrow: 'جرّبها بنفسك',
    title: 'شغّل بيت ذكي من الصفحة دي.',
    sub: 'ديمو مبسّط للي بيتحكم فيه تطبيق الموبايل. اختار أوضة وجرّب الإضاءة والستائر والتكييف والأمان والري.',
    note: 'ديمو مبسّط. مش بيعرض كل إمكانيات المنتج ولا شكل الواجهة الفعلي.',
    rooms: { living: 'الليفينج', kitchen: 'المطبخ', bedroom: 'أوضة النوم', office: 'المكتب', garden: 'الحديقة' },
    lights: 'الإضاءة',
    shutters: 'الستائر',
    climate: 'التكييف',
    security: 'الأمان',
    irrigation: 'الري',
    on: 'شغال',
    off: 'مقفول',
    armed: 'مفعّل',
    disarmed: 'متوقف',
    open: 'مفتوحة',
    closed: 'مقفولة',
    running: 'شغال',
    idle: 'متوقف',
    scenes: 'سيناريوهات',
    sceneNames: { morning: 'الصباح', movie: 'سينما', away: 'خروج', night: 'ليل' },
    welcome: 'أهلا في بيتك',
  },
  about2: {
    eyebrow: 'أكتر عننا',
    cards: [
      { k: 'رؤيتنا', t: 'كن قادرا على أكتر بحلولنا', img: 'dashboard' },
      { k: 'مهمتنا', t: 'حلول غنية بالمميزات، وحياة ذكية من غير تعب', img: 'lock-app' },
      { k: 'بنقدّم', t: 'سكني', img: 'living' },
      { k: 'بنقدّم', t: 'تجاري', img: 'office' },
    ],
  },
  faq: {
    eyebrow: 'الأسئلة الشائعة',
    title: 'إجابات بسيطة وواضحة.',
    items: [
      {
        q: 'إيه الخدمات اللي بتقدمها ذا ملتي وان؟',
        a: 'بنقدّم حلول شبكات وأتمتة مفصّلة للعملاء السكنيين والتجاريين، منها شبكات المنازل والتحكم في الإضاءة والستائر وري الحدائق وأنظمة الأمان والبنية التحتية للشبكات التجارية.',
      },
      {
        q: 'أقدر أتحكم في كل أجهزتي الذكية من مكان واحد؟',
        a: 'أيوه. كل حلولنا مصممة تكون بسيطة وسهلة. تتحكم في أجهزة كتير من تطبيق موبايل واحد، وإنت في البيت أو بعيد عنه.',
      },
      {
        q: 'بتقدموا دعم بعد البيع؟',
        a: 'أيوه. كل حل جاي مع دعم مفصّل علشان كل حاجة تفضل شغالة بسلاسة.',
      },
      {
        q: 'ينفع تشتغلوا في بيت خلص خلاص؟',
        a: 'في حالات كتير أيوه. لو إعادة التمديد مش ممكنة بنجمع أجهزة لاسلكية مع النظام السلكي، ويفضل عندك تطبيق واحد ونقطة دعم واحدة.',
      },
    ],
  },
  process: {
    eyebrow: 'بنشتغل إزاي',
    title: 'من أول مكالمة لمبنى بيستجيب.',
    steps: [
      { t: 'استشارة', d: 'بنسمعك وبننزل الموقع ونحدد المبنى المفروض يعمل إيه.' },
      { t: 'تصميم', d: 'مخططات وتوبولوجي وجدول كميات ونطاق شغل واضح.' },
      { t: 'تركيب', d: 'تمديدات نضيفة ولوحات وأجهزة بفنيينا.' },
      { t: 'برمجة', d: 'برمجة وسيناريوهات ومنطق وواجهة تحكم تتظبط في الموقع.' },
      { t: 'دعم', d: 'تدريب وتوثيق وصيانة مستمرة.' },
    ],
  },
  tech: {
    eyebrow: 'التقنيات اللي بنكاملها',
    title: 'ماركات موثوقة وبروتوكولات مفتوحة.',
    sub: 'بنختار أجهزة من مصنّعين نقدر ندعمها سنين بعد التسليم.',
  },
  cta: {
    title: 'عندك مبنى في بالك؟',
    sub: 'قولنا عن الفيلا أو المكتب أو المشروع. بنرد في خلال يوم عمل.',
    c: 'كلم فريقنا',
  },
  services: {
    eyebrow: 'الخدمات',
    title: 'أتمتة وشبكات تحت سقف واحد.',
    sub: 'حلول مفصّلة للعملاء السكنيين والتجاريين.',
    items: [
      { t: 'شبكات المنازل', d: 'شبكات سلكية وWi-Fi موثوقة مصممة للمشاهدة والشغل وكل جهاز متصل في البيت.' },
      { t: 'التحكم في الإضاءة', d: 'سيناريوهات وتعتيم وجداول لكل أوضة، من الحيطة أو التطبيق أو تلقائيا.' },
      { t: 'التحكم في الستائر', d: 'ستائر وشيش بمحركات بتتبع جدولك والشمس وسيناريوهاتك.' },
      { t: 'ري الحدائق', d: 'مناطق ري أوتوماتيك بجداول بتتحكم فيها من نفس التطبيق.' },
      { t: 'أنظمة الأمان', d: 'كاميرات وتحكم في الدخول وإنذار متكاملين مع باقي الأتمتة.' },
      { t: 'شبكات تجارية', d: 'بنية تحتية منظمة للشبكات في المكاتب والأماكن التجارية.' },
    ],
  },
  home: {
    eyebrow: 'البيت الذكي',
    title: 'بيت عارف إنت عايز إيه قبل ما تقول.',
    sub: 'تدخل تلاقي الإضاءة والستائر والتكييف مظبوطين. تخرج، كل حاجة بتقفل لوحدها.',
    features: [
      { t: 'سيناريوهات الإضاءة', d: 'تعتيم ودرجة لون وسيناريو بلمسة واحدة لكل أوضة ولكل مزاج.' },
      { t: 'التكييف والستائر', d: 'راحة حسب المنطقة وستائر بتتبع الشمس وتكييف متكامل مع النظام.' },
      { t: 'الأمان والدخول', d: 'كاميرات وإنتركم وإنذار بيتفاعلوا مع بعض.' },
      { t: 'الصوت والصورة', d: 'صوت في كل الأوض وتوزيع AV من غير كابلات ملخبطة.' },
      { t: 'تحكم بالصوت والتطبيق', d: 'لوحات لمس وتطبيق موبايل ومساعدات صوتية.' },
      { t: 'توفير الطاقة', d: 'تحكم حسب التواجد والجداول بيقلل الفاتورة.' },
    ],
    faqTitle: 'أسئلة بتتكرر',
    faq: [
      { q: 'بيشتغل من غير إنترنت؟', a: 'أيوه. التحكم المحلي بيفضل شغال. الإنترنت للتحكم عن بعد بس.' },
      { q: 'ينفع نضيفه لبيت شغال؟', a: 'في أغلب الأحيان أيوه. بنجمع بين أجهزة سلكية ولاسلكية لما إعادة التمديد مش ممكنة.' },
      { q: 'بتستخدموا أنهي ماركات؟', a: 'بنشتغل بأجهزة معتمدة من أكتر من مصنّع وبنكامل Fibaro لما يناسب.' },
    ],
  },
  office: {
    eyebrow: 'المكتب الذكي',
    title: 'أماكن شغل بتوفر طاقة ووقت.',
    sub: 'أتمتة بتتأقلم مع اللي في الأوضة وبتقولك المبنى بيستهلك إيه.',
    features: [
      { t: 'أتمتة غرف الاجتماعات', d: 'لمسة واحدة للإضاءة والستائر والشاشة والتكييف.' },
      { t: 'تحكم بالتواجد والإضاءة الطبيعية', d: 'إضاءة وتكييف بيتبعوا التواجد وضوء الشمس.' },
      { t: 'التحكم في الدخول', d: 'كروت وموبايل وبصمة مع سجلات وجداول.' },
      { t: 'مراقبة وتقارير', d: 'شوف الاستهلاك لكل دور ومنطقة ونظام.' },
      { t: 'تكامل الكاميرات', d: 'كاميرات IP مربوطة بالإنذار وأحداث الدخول.' },
      { t: 'قابل للتوسع', d: 'ابدأ بدور واحد وكبّر للمبنى كله.' },
    ],
    faqTitle: 'أسئلة بتتكرر من المكاتب',
    faq: [
      { q: 'ينفع نبدأ بدور واحد ونوسّع بعدين؟', a: 'أيوه. بنحسب النظام على المبنى كله، فالدور الجديد يبقى توسعة مش إعادة بناء.' },
      { q: 'هيشتغل مع الشبكة اللي عندنا؟', a: 'في الغالب أيوه. بنراجع البنية الحالية الأول ونقولك محتاج يتغير إيه قبل ما نعمل عرض سعر.' },
      { q: 'بتسلّموا توثيق؟', a: 'أيوه. بتاخد المخططات النهائية وملفات المشروع، فمش هتبقى مربوط بمقاول واحد.' },
    ],
  },
  about: {
    eyebrow: 'عن ذا ملتي وان',
    title: 'أتمتة وشبكات، متعملة صح.',
    p1: 'ذا ملتي وان هي مكانك الواحد للأتمتة والشبكات، للعملاء السكنيين والتجاريين، بمكاتب في القاهرة ودبي.',
    p2: 'التصميم والتوريد والبرمجة والتشغيل في فريق واحد، فاللي بيتفق عليه على الورق هو اللي بيشتغل في الموقع.',
    vision: { t: 'الرؤية', d: 'مباني مريحة وموفرة وسهلة في المعيشة والشغل.' },
    mission: { t: 'المهمة', d: 'أتمتة موثوقة على معايير مفتوحة، موثّقة ومدعومة على المدى الطويل.' },
    values: [
      { t: 'في الميعاد', d: 'تسليم في الموعد زي ما اتفقنا.' },
      { t: 'زي المطلوب', d: 'نطاق واضح وسعر واضح ومن غير مفاجآت.' },
      { t: 'معايير مفتوحة', d: 'بروتوكولات مفتوحة بدل الأنظمة المقفولة.' },
      { t: 'الدعم', d: 'بنفضل معاك بعد التشغيل.' },
    ],
  },
  contact: {
    eyebrow: 'تواصل معنا',
    title: 'تعالى نتكلم عن مشروعك.',
    sub: 'احكيلنا عن الموقع والمبنى المفروض يعمل إيه. بنرد في خلال يوم عمل.',
    name: 'الاسم',
    email: 'الإيميل',
    phone: 'الموبايل',
    subject: 'الموضوع',
    message: 'احكيلنا عن المشروع',
    send: 'ابعت الرسالة',
    sending: 'جاري الإرسال…',
    ok: 'الرسالة وصلت. هنتواصل معاك قريب.',
    err: 'مقدرناش نبعت من الصفحة. هيفتح عندك تطبيق الإيميل علشان الرسالة متضيعش.',
    required: 'مطلوب',
    optional: 'اختياري',
    address: 'العنوان',
    hours: 'مواعيد العمل',
    hoursValue: 'السبت للخميس، 9 ص إلى 6 م',
    cairo: 'القاهرة، مصر',
    dubai: 'دبي، الإمارات',
    instagram: 'إنستجرام',
    map: 'افتح على الخريطة',
    formNote: 'بنستخدم بياناتك للرد على استفسارك بس.',
    direct: 'تفضل تكتب أو تكلم على طول؟',
  },
  footer: {
    tag: 'مكانك الواحد للأتمتة والشبكات.',
    explore: 'استكشف',
    services: 'الخدمات',
    contact: 'تواصل',
    rights: 'جميع الحقوق محفوظة.',
    privacy: 'الخصوصية',
    terms: 'الشروط',
  },
  notFound: {
    title: 'الصفحة دي مش موجودة.',
    sub: 'يمكن اللينك قديم أو الصفحة اتنقلت. باقي الموقع على بعد ضغطة.',
    cta: 'ارجع للرئيسية',
  },
  legal: {
    privacy: {
      title: 'سياسة الخصوصية',
      intro: 'الموقع ده تعريف بخدماتنا، وبيجمع أقل قدر ممكن من البيانات.',
      sections: [
        {
          h: 'بنجمع إيه',
          p: [
            'لو استخدمت فورم التواصل بيوصلنا الاسم والإيميل والموبايل والموضوع والرسالة اللي كتبتها.',
            'مفيش حاجة تانية بتتجمع. الموقع مش بيحط كوكيز إعلانات ولا تحليلات ولا بيبني بروفايل عنك.',
          ],
        },
        {
          h: 'بنستخدمها في إيه',
          p: ['للرد على استفسارك بس، ولو طلبت عرض سعر نجهزه. مش بنبيع بياناتك ولا بنأجرها.'],
        },
        {
          h: 'مين بيعالجها',
          p: [
            'فورم التواصل بيوصل عن طريق EmailJS، وهي خدمة توصيل فورمات، للبريد بتاعنا. والموقع مستضاف عند مزود الاستضافة.',
            'الاتنين بيعالجوا البيانات بتعليماتنا علشان الرسالة توصلنا.',
          ],
        },
        {
          h: 'بنحتفظ بيها قد إيه',
          p: ['إيميلات الاستفسارات بتفضل في بريدنا طول ما الاستفسار أو المشروع شغال، وبعدها بتتأرشف أو بتتمسح.'],
        },
        {
          h: 'اختياراتك',
          p: ['ابعتلنا على العنوان تحت تسأل عن البيانات اللي عندنا عنك، أو تصححها، أو تطلب مسحها.'],
        },
        {
          h: 'تواصل',
          p: ['لأي سؤال عن الخصوصية ابعتلنا إيميل أو كلم مكتب القاهرة. البيانات موجودة في صفحة التواصل.'],
        },
      ],
    },
    terms: {
      title: 'شروط الاستخدام',
      intro: 'الشروط دي بتنظم استخدام الموقع بس، ومش عقد تنفيذ شغل.',
      sections: [
        {
          h: 'عن الموقع',
          p: ['الموقع بيعرّف بخدماتنا. استخدامه مش بيعمل عقد بينك وبين ذا ملتي وان.'],
        },
        {
          h: 'معلومات للتعريف',
          p: ['الوصف والصور والأمثلة هنا للتوضيح. نطاق أي مشروع وأجهزته وسعره بيتحددوا في عرض سعر مكتوب بنصدره وإنت بتقبله.'],
        },
        {
          h: 'عروض الأسعار والنطاق',
          p: ['عرض السعر صالح للمدة المكتوبة فيه. وأي حاجة مش مذكورة فيه مش داخلة في النطاق.'],
        },
        {
          h: 'المحتوى والعلامات',
          p: [
            'اسم ذا ملتي وان واللوجو ونصوص الموقع بتاعتنا. أسماء ولوجوهات المصنّعين بتاعة أصحابها وبتظهر للتعريف بالماركات اللي بنشتغل بيها.',
            'بعض الصور في الموقع صور مرخّصة من مكتبات صور، ومش صور لمشاريعنا.',
          ],
        },
        {
          h: 'المسؤولية',
          p: ['بنحافظ على دقة الموقع وتوفره في حدود المعقول، بس مش بنضمن إنه يشتغل من غير انقطاع أو من غير أخطاء.'],
        },
        {
          h: 'التغييرات والتواصل',
          p: ['ممكن نحدّث الشروط دي. التاريخ فوق بيوضح النسخة الحالية. لأي سؤال استخدم صفحة التواصل.'],
        },
      ],
    },
  },
  common: {
    learnMore: 'اعرف أكتر',
    updated: 'آخر تحديث',
  },
};

export const dict: Record<Lang, Dict> = { en, ar };
