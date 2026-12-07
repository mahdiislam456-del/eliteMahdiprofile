export type LanguageCode = 'en' | 'bn';

export interface LocalizedProjectCopy {
  title: string;
  subtitle: string;
  category: string;
  description: string;
  impact: string;
  architecture: string;
  features: string[];
  status: string;
}

export interface LocalizedSkillCategoryCopy {
  title: string;
  description: string;
  skills: Record<string, { experience: string; description: string }>;
}

export interface LocalizedTimelineCopy {
  period: string;
  role: string;
  organization: string;
  location: string;
  status: string;
  highlight: string;
  details: string[];
}

export interface PortfolioTranslations {
  langName: string;
  langNativeName: string;
  sections: {
    hero: string;
    projects: string;
    playground: string;
    expertise: string;
    timeline: string;
    about: string;
    footer: string;
  };
  nav: {
    brand: string;
    hireCta: string;
  };
  hero: {
    university: string;
    location: string;
    department: string;
    headlinePrefix: string;
    headlineAccentOne: string;
    headlineMiddle: string;
    headlineAccentTwo: string;
    headlineSuffix: string;
    leadPrefix: string;
    ownerName: string;
    leadSuffix: string;
    ctaProjects: string;
    ctaLab: string;
    ctaTerminal: string;
    kbdLabel: string;
    kbdNavigate: string;
    kbdContact: string;
    kbdPalette: string;
    cardHudLeft: string;
    cardHudRight: string;
    cardVerified: string;
    cardTag1: string;
    cardTag2: string;
    cardTag3: string;
    statArtifacts: string;
    statFrameworks: string;
    statLogic: string;
    statCity: string;
    statUniversity: string;
  };
  marquee: string[];
  projects: {
    kickerOne: string;
    kickerTwo: string;
    headingPrefix: string;
    headingAccent: string;
    viewDeck: string;
    viewBento: string;
    artifactWord: string;
    expandView: string;
    inspectBlueprint: string;
    repo: string;
    prevCardTitle: string;
    nextCardTitle: string;
    deckHint: string;
    systemArch: string;
    details: string;
    coreCapabilities: string;
    techStackHeading: string;
    viewSourceRepo: string;
    verifiedFooter: string;
    items: Record<string, LocalizedProjectCopy>;
  };
  studio: {
    kickerOne: string;
    kickerTwo: string;
    headingPrefix: string;
    headingAccent: string;
    lead: string;
    panelTitle: string;
    universityLabel: string;
    departmentLabel: string;
    courseCodeLabel: string;
    courseTitleLabel: string;
    studentNameLabel: string;
    studentIdLabel: string;
    instructorLabel: string;
    dateLabel: string;
    exportBtn: string;
    previewBanner: string;
    submittedBy: string;
    submittedTo: string;
    submissionDate: string;
  };
  skills: {
    kickerOne: string;
    kickerTwo: string;
    headingPrefix: string;
    headingAccent: string;
    allDisciplines: string;
    clickToInspect: string;
    categories: Record<string, LocalizedSkillCategoryCopy>;
    philosophy: [
      { title: string; body: string },
      { title: string; body: string },
      { title: string; body: string }
    ];
  };
  timeline: {
    kicker: string;
    headingPrefix: string;
    headingAccent: string;
    lead: string;
    items: LocalizedTimelineCopy[];
  };
  about: {
    kickerOne: string;
    kickerTwo: string;
    headingPrefix: string;
    headingAccent: string;
    headingSuffix: string;
    p1Prefix: string;
    p1Suffix: string;
    p2: string;
    p3: string;
    ctaHire: string;
    ctaGithub: string;
    card1Title: string;
    card1Body: string;
    card2Title: string;
    card2Body: string;
    card3Title: string;
    card3Body: string;
    specLocationLabel: string;
    specLocationVal: string;
    specFocusLabel: string;
    specFocusVal: string;
    specStatusLabel: string;
    specStatusVal: string;
  };
  footer: {
    kickerOne: string;
    kickerTwo: string;
    headingPrefix: string;
    headingAccent: string;
    lead: string;
    ctaContact: string;
    ctaEmail: string;
    colLocation: string;
    colProfiles: string;
    colFocus: string;
    colPrefs: string;
    focusLines: [string, string, string];
    muted: string;
    audioOn: string;
    top: string;
    copyright: string;
    engineeredWith: string;
    craftedIn: string;
  };
  contact: {
    kicker: string;
    headingPrefix: string;
    headingAccent: string;
    copy: string;
    copied: string;
    submittedTitle: string;
    submittedBody: string;
    sendAnother: string;
    inquiryTypeLabel: string;
    inquiryTypes: [string, string, string, string];
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    basedIn: string;
  };
  palette: {
    placeholder: string;
    noResults: string;
    groups: {
      sections: string;
      languages: string;
      themes: string;
      actions: string;
    };
    jumpToPrefix: string;
    sectionWord: string;
    inView: string;
    active: string;
    switchToEnglish: string;
    switchToEnglishDetail: string;
    switchToBengali: string;
    switchToBengaliDetail: string;
    toggleLangLabel: string;
    toggleLangDetail: string;
    openContact: string;
    openContactDetail: string;
    openTerminal: string;
    openTerminalDetail: string;
    enableAudio: string;
    muteAudio: string;
    currentlyMuted: string;
    soundActive: string;
    returnTop: string;
    returnTopDetail: string;
    footerNavigate: string;
    footerExecute: string;
    footerClose: string;
    themeLabel: string;
    languageLabel: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, PortfolioTranslations> = {
  en: {
    langName: 'English',
    langNativeName: 'English',
    sections: {
      hero: 'Overview',
      projects: 'Projects',
      playground: 'Studio Lab',
      expertise: 'Expertise',
      timeline: 'Trajectory',
      about: 'About',
      footer: 'Contact',
    },
    nav: {
      brand: 'MAHDI ISLAM CHOWDHURY',
      hireCta: 'Hire Mahdi',
    },
    hero: {
      university: 'Metropolitan University',
      location: 'Sylhet, Bangladesh',
      department: 'CS & Engineering',
      headlinePrefix: 'Building rigorous software with ',
      headlineAccentOne: 'curiosity',
      headlineMiddle: ' and ',
      headlineAccentTwo: 'systems-first',
      headlineSuffix: ' precision.',
      leadPrefix: 'I am ',
      ownerName: 'Mahdi Islam Chowdhury',
      leadSuffix:
        '. I architect full-stack applications, desktop engineering suites, and exploratory ML models—transforming theoretical computer science into concrete, resilient tools that people actually use.',
      ctaProjects: 'Explore Selected Works',
      ctaLab: 'Launch Studio Lab',
      ctaTerminal: 'Terminal',
      kbdLabel: 'Keyboard navigation:',
      kbdNavigate: '↑ ↓ Navigate Sections',
      kbdContact: 'Press C to Contact',
      kbdPalette: '⌘K Command Dock',
      cardHudLeft: 'ENG · PROFILE',
      cardHudRight: 'MU / 2024–NOW',
      cardVerified: 'VERIFIED',
      cardTag1: 'Systems',
      cardTag2: 'Full-Stack',
      cardTag3: 'ML Explorer',
      statArtifacts: 'Major Software Artifacts',
      statFrameworks: 'Core Languages & Frameworks',
      statLogic: 'Custom-Built Systems Logic',
      statCity: 'SYLHET',
      statUniversity: 'Metropolitan University',
    },
    marquee: [
      'DYNAMIC QR ATTENDANCE',
      'SPECTRUM DP',
      'RUNTIME SURVIVOR',
      'SYSTEMS ARCHITECTURE',
      'FULL-STACK ENGINEERING',
      'ALGORITHMIC DESIGN',
      'MACHINE LEARNING LABS',
    ],
    projects: {
      kickerOne: 'Portfolio Artifacts',
      kickerTwo: 'Selected Systems',
      headingPrefix: 'Architected for ',
      headingAccent: 'Real Impact.',
      viewDeck: '3D Card Deck',
      viewBento: 'Bento Grid',
      artifactWord: 'Artifact',
      expandView: 'Expand View',
      inspectBlueprint: 'Inspect Blueprint',
      repo: 'Repo',
      prevCardTitle: 'Previous Card (Left Arrow)',
      nextCardTitle: 'Next Card (Right Arrow)',
      deckHint: '← → or drag cards',
      systemArch: 'System Architecture',
      details: 'Details',
      coreCapabilities: 'Core Engineering Capabilities',
      techStackHeading: 'Technical Stack & Dependencies',
      viewSourceRepo: 'View Source Repository',
      verifiedFooter: 'Verified Artifact · Metropolitan University',
      items: {
        'qr-attendance': {
          title: 'DYNAMIC QR ATTENDANCE',
          subtitle: 'EduFlow Student & Faculty Academic Presence Engine',
          category: 'Enterprise Academic Portal',
          description:
            'A full-cycle institutional student portal and automated attendance verification suite. Features dynamic rotating QR code authentication for fraud prevention, real-time course enrollment secret codes, attendance health metrics, leave/absence request workflows, and interactive calendar histories.',
          impact:
            'Eliminated proxy attendance and manual roster logging with cryptographic dynamic QR check-ins.',
          architecture:
            'Client-server authentication pipeline with signed token payloads embedded in time-expiring QR matrices. Real-time state synchronization tracks active classroom presence.',
          features: [
            'Dynamic rotating QR validation with time-window authorization to prevent attendance spoofing',
            'Student & Teacher split portal with secret course access keys and enrollment management',
            'Automated attendance health radar tracking Present, Late, and Absent percentiles against 80% exam eligibility thresholds',
            'Integrated medical leave and absence application engine with file attachment and instructor review status',
          ],
          status: 'Production',
        },
        'spectrum-dp': {
          title: 'SPECTRUM DP',
          subtitle:
            'STRATUM-DP: Autonomous Trading Engine & Dynamic Programming Simulation',
          category: 'Algorithmic Simulation & Finance',
          description:
            'An autonomous trading simulation engine powered by dynamic programming algorithms. Features real-time market terminal streaming (SPX-VOL500), space-optimized 1D Knapsack yield maximization, sub-millisecond execution latency benchmarks, and volatility shock stress testing.',
          impact:
            'Achieved 0.041ms swap execution latency with O(W) space-optimized dynamic programming knapsack heuristics.',
          architecture:
            'High-frequency state machine pairing live market order books with an O(W) DP optimization pipeline, recalculating yield frontiers on every market tick.',
          features: [
            'Live institutional benchmark feed with interactive volatility index & trigger threshold swap line',
            'Space-optimized 1D Dynamic Programming knapsack solver for optimal yield portfolio allocation',
            'Real-time volatility shock and bull recovery interactive simulators with sub-millisecond tick execution',
            'Comprehensive risk telemetry tracking portfolio yield, swapping latency (0.041ms), and volatility nominal thresholds',
          ],
          status: 'Active',
        },
        'runtime-survivor': {
          title: 'RUNTIME SURVIVOR',
          subtitle: 'Algorithmic Combat & Time Complexity Sandbox Arena',
          category: 'Interactive Sandbox & Gamified Engine',
          description:
            'An interactive developer sandbox and survival combat arena where software performance directly drives gameplay survival. Players must diagnose CPU bottlenecks, replace naive O(N²) bubble sorts with O(N log N) routines in a live code editor, and deploy patches before waves breach the core.',
          impact:
            'Gamified theoretical Big-O complexity analysis into live interactive debugging and profiling.',
          architecture:
            'Client-side execution sandbox using abstract syntax tree inspection and runtime timing hooks to evaluate algorithmic complexity against simulated combat clocks.',
          features: [
            'Integrated in-browser code editor with Python 3 execution and automated test harness validation',
            'Real-time Big-O complexity analyzer and CPU cycle bottleneck diagnostics under active wave incursions',
            'Interactive 60 FPS arena simulation with automaton steering, buffer radar, and EMP grid refreshes',
            'Multi-wave scaling difficulty (Easy, Normal, Nightmare) with automated scoring and patch deployment',
          ],
          status: 'Production',
        },
      },
    },
    studio: {
      kickerOne: 'Artifact 01 Live Simulation',
      kickerTwo: 'Interactive Studio Lab',
      headingPrefix: 'Experience ',
      headingAccent: 'Auto Cover Gen.',
      lead: "Test the interactive layout engine behind Mahdi's university document generator right here. Customize course details, switch presets, and preview real-time print styling.",
      panelTitle: 'Document Parameters',
      universityLabel: 'University',
      departmentLabel: 'Department',
      courseCodeLabel: 'Course Code',
      courseTitleLabel: 'Course Title',
      studentNameLabel: 'Student Name',
      studentIdLabel: 'Student ID',
      instructorLabel: 'Course Instructor',
      dateLabel: 'Submission Date',
      exportBtn: 'Export Vector Document',
      previewBanner: 'LAB ASSIGNMENT REPORT',
      submittedBy: 'Submitted By',
      submittedTo: 'Submitted To',
      submissionDate: 'Date of Submission',
    },
    skills: {
      kickerOne: 'Technical Capabilities',
      kickerTwo: 'Mastery Matrix',
      headingPrefix: 'Full-Spectrum ',
      headingAccent: 'Engineering.',
      allDisciplines: 'All Disciplines',
      clickToInspect: 'Click skill to inspect',
      categories: {
        'low-level': {
          title: 'Systems & Fundamentals',
          description:
            'Foundational computer science, memory management, and structured algorithms.',
          skills: {
            'C / C++': {
              experience: '2+ Years',
              description:
                'Memory allocation, pointer arithmetic, struct modeling, STL containers, and algorithmic efficiency.',
            },
            'Data Structures & Algorithms': {
              experience: '2+ Years',
              description:
                'Trees, Graphs, Dynamic Programming, Sorting algorithms, and algorithmic complexity analysis.',
            },
            'Object-Oriented Programming': {
              experience: '2+ Years',
              description:
                'Solid encapsulation, inheritance hierarchies, polymorphism, design patterns, and clean code principles.',
            },
          },
        },
        'apps-ml': {
          title: 'Applications & Intelligence',
          description:
            'Enterprise logic, desktop GUI engines, and data intelligence.',
          skills: {
            Java: {
              experience: '2+ Years',
              description:
                'Enterprise OOP, JDBC connections, JavaFX desktop components, multithreading, and collections framework.',
            },
            Python: {
              experience: '2+ Years',
              description:
                'Automation, scripting, Qt GUI integration, backend data pipelines, and mathematical scripting.',
            },
            'Machine Learning': {
              experience: '1+ Years',
              description:
                'Scikit-learn modeling, dataset preprocessing, regression, classification, and neural fundamentals.',
            },
          },
        },
        'web-stack': {
          title: 'Modern Web Engineering',
          description:
            'Fluid, modern frontend architectures and reactive web interfaces.',
          skills: {
            'React & Vite': {
              experience: '2+ Years',
              description:
                'Hooks, functional components, state machines, custom hooks, and lightning-fast Vite build tooling.',
            },
            'JavaScript / TypeScript': {
              experience: '2+ Years',
              description:
                'ESNext, async/await, strict static typing, event delegation, DOM APIs, and Canvas pipelines.',
            },
            'Tailwind CSS & Motion': {
              experience: '2+ Years',
              description:
                'Fluid responsive design, dark mode tokens, micro-interactions, spring physics, and CSS grid math.',
            },
            'Node.js & REST APIs': {
              experience: '1+ Years',
              description:
                'Server runtime, Express.js middleware, HTTP routing, JSON validation, and endpoint design.',
            },
          },
        },
        database: {
          title: 'Databases & Storage',
          description:
            'Normalized schemas, indexing, and durable persistence architectures.',
          skills: {
            'MySQL & PostgreSQL': {
              experience: '2+ Years',
              description:
                'Relational schema design, complex joins, primary/foreign key constraints, and transactional consistency.',
            },
            SQLite: {
              experience: '2+ Years',
              description:
                'Embedded persistence for desktop applications, WAL mode configuration, and lightweight zero-config storage.',
            },
            MongoDB: {
              experience: '1+ Years',
              description:
                'Document modeling, BSON queries, aggregation pipelines, and schema-flexible web persistence.',
            },
          },
        },
      },
      philosophy: [
        {
          title: '01. Systems First',
          body: 'Understanding the underlying runtime—memory allocation in C++, threading in Python, or reconciliation in React—before building high-level abstractions.',
        },
        {
          title: '02. Pragmatic Solving',
          body: 'Engineering tools that eliminate friction in the physical world, like cryptographic dynamic QR portals and automated classroom operations.',
        },
        {
          title: '03. Relational Rigor',
          body: 'Structuring database models with strong relational integrity, ACID guarantees, and zero-defect query paths across MySQL, PostgreSQL, and SQLite.',
        },
      ],
    },
    timeline: {
      kicker: 'Academic Progression & Milestones',
      headingPrefix: 'The Engineering ',
      headingAccent: 'Trajectory.',
      lead: 'A continuous pursuit of foundational theory, independent project development, and future enterprise scale.',
      items: [
        {
          period: '2024 — Present',
          role: 'Computer Science & Engineering Student',
          organization: 'Metropolitan University',
          location: 'Sylhet, Bangladesh',
          status: 'Currently Enrolled',
          highlight:
            'Rigorous academic curriculum covering systems programming, advanced data structures, and database engineering.',
          details: [
            'Core coursework in C/C++, Java OOP, Database Management Systems, and Software Engineering.',
            'Active contributor to student technical toolings, including the automated university cover page engine.',
            'Collaborating on academic team assignments, peer problem solving, and software design.',
          ],
        },
        {
          period: '2024 — Present',
          role: 'Full-Stack & Systems Project Builder',
          organization: 'Independent Engineering',
          location: 'Sylhet / Remote',
          status: 'Active Builder',
          highlight:
            'Designing and deploying practical utilities that solve concrete day-to-day problems.',
          details: [
            'Built Dynamic QR Attendance (EduFlow Portal) to eliminate proxy attendance with cryptographic time-expiring QR check-ins.',
            'Architected Spectrum DP (Stratum Autonomous Trading), achieving 0.041ms swap execution latency with 1D dynamic programming knapsack algorithms.',
            'Engineered Runtime Survivor, an interactive combat sandbox arena gamifying time complexity analysis and real-time CPU profiling.',
          ],
        },
        {
          period: 'Future Milestone',
          role: 'Lead Software Engineer / Systems Architect',
          organization: 'Top-Tier Tech Engineering',
          location: 'Global / Enterprise Scale',
          status: 'Aspiring Horizon',
          highlight:
            'Aiming to build resilient, high-throughput distributed systems and world-class developer products.',
          details: [
            'Focusing on high-concurrency architecture, distributed infrastructure, and machine learning integration.',
            'Committed to relentless engineering craft, clean abstractions, and user-centric software.',
          ],
        },
      ],
    },
    about: {
      kickerOne: 'About the Builder',
      kickerTwo: 'Methodology & Context',
      headingPrefix: 'A builder shaped by ',
      headingAccent: 'curiosity',
      headingSuffix: ', relentless practice, and systems ambition.',
      p1Prefix: 'I am ',
      p1Suffix:
        ', a computer science student at Metropolitan University in Sylhet, Bangladesh. I believe software engineering is at its best when it solves tangible human problems without unnecessary friction.',
      p2: 'My engineering repertoire spans foundational memory and algorithmic analysis in C and C++, enterprise object hierarchies in Java, full-stack reactive applications in React and Vite, Python desktop consoles in Qt, and normalized relational databases across MySQL and SQLite.',
      p3: 'Every project I build is motivated by a real obstacle: automating university cover page formatting to save hundreds of students hours of tedious alignment, or building a high-speed attendance console to eliminate paper roll-call latency.',
      ctaHire: 'Initiate Conversation',
      ctaGithub: 'Inspect GitHub Profile',
      card1Title: 'Academic Base',
      card1Body:
        'Metropolitan University, Sylhet. Dedicated to mastering algorithms, data structures, and computer organization from first principles.',
      card2Title: 'Key Production Artifacts',
      card2Body:
        'Dynamic QR Attendance (EduFlow Portal), Spectrum DP (Autonomous Trading Simulation), and Runtime Survivor (Algorithmic Combat Arena).',
      card3Title: 'Long-Term Aspiration',
      card3Body:
        'Aiming to join top-tier software engineering teams, architecting distributed systems and high-throughput developer platforms.',
      specLocationLabel: 'Location:',
      specLocationVal: 'Sylhet, Bangladesh',
      specFocusLabel: 'Focus Areas:',
      specFocusVal: 'Systems / Full-Stack / ML',
      specStatusLabel: 'Status:',
      specStatusVal: 'Available for Opportunities',
    },
    footer: {
      kickerOne: 'Next Horizon',
      kickerTwo: 'Collaboration',
      headingPrefix: "Let's Engineer the Next ",
      headingAccent: 'Frontier.',
      lead: 'Open for software engineering internships, technical research, and systems development.',
      ctaContact: 'Initiate Contact',
      ctaEmail: 'Direct Email',
      colLocation: 'Location',
      colProfiles: 'Profiles',
      colFocus: 'Core Focus',
      colPrefs: 'Preferences',
      focusLines: [
        'Systems & Architecture',
        'Full-Stack Web (React/Vite)',
        'Machine Learning Labs',
      ],
      muted: 'Muted',
      audioOn: 'Audio On',
      top: 'Top',
      copyright: 'MAHDI ISLAM CHOWDHURY. ALL RIGHTS RESERVED.',
      engineeredWith: 'Engineered with React 19 & Tailwind CSS',
      craftedIn: 'Crafted in Sylhet',
    },
    contact: {
      kicker: 'Direct Communication · Shortcut C',
      headingPrefix: "Let's Build ",
      headingAccent: 'Together.',
      copy: 'Copy',
      copied: 'Copied',
      submittedTitle: 'Inquiry Prepared',
      submittedBody:
        'Your default mail client has been opened. You can also connect directly via Instagram or Facebook below.',
      sendAnother: 'Send another message',
      inquiryTypeLabel: 'Inquiry Type',
      inquiryTypes: [
        'Engineering Internship',
        'Full-Stack Project',
        'Research Collaboration',
        'General Inquiry',
      ],
      nameLabel: 'Your Name',
      namePlaceholder: 'Alex Rivera',
      emailLabel: 'Email Address',
      emailPlaceholder: 'alex@company.com',
      messageLabel: 'Project Details',
      messagePlaceholder: 'Share timeline, goals, or scope...',
      submitBtn: 'Transmit Inquiry',
      basedIn: 'Sylhet, Bangladesh · Metropolitan University',
    },
    palette: {
      placeholder:
        'Jump to section, switch language, change theme, or run an action...',
      noResults: 'No matching commands for',
      groups: {
        sections: 'Sections',
        languages: 'Language (i18n)',
        themes: 'Themes',
        actions: 'Actions',
      },
      jumpToPrefix: 'Jump to',
      sectionWord: 'Section',
      inView: 'In view',
      active: 'Active',
      switchToEnglish: 'English (EN)',
      switchToEnglishDetail: 'Display portfolio in English',
      switchToBengali: 'বাংলা (Bengali)',
      switchToBengaliDetail: 'সকল সেকশন ও তথ্য বাংলায় দেখুন',
      toggleLangLabel: 'Toggle Language (EN / বাংলা)',
      toggleLangDetail: 'Switch immediately between English and Bengali',
      openContact: 'Open Contact Drawer',
      openContactDetail: 'Send inquiry or view direct email',
      openTerminal: 'Open Developer Terminal',
      openTerminalDetail: 'Interactive CLI console',
      enableAudio: 'Enable Tactile Audio',
      muteAudio: 'Mute Tactile Audio',
      currentlyMuted: 'Currently muted',
      soundActive: 'Sound feedback active',
      returnTop: 'Return to Top',
      returnTopDetail: 'Scroll back to Hero overview',
      footerNavigate: '↑↓ Navigate',
      footerExecute: '↵ Execute',
      footerClose: 'Esc Close',
      themeLabel: 'Theme:',
      languageLabel: 'Lang:',
    },
  },
  bn: {
    langName: 'Bengali',
    langNativeName: 'বাংলা',
    sections: {
      hero: 'পরিচিতি',
      projects: 'প্রকল্পসমূহ',
      playground: 'স্টুডিও ল্যাব',
      expertise: 'দক্ষতা',
      timeline: 'অভিজ্ঞতার ধারা',
      about: 'আমার সম্পর্কে',
      footer: 'যোগাযোগ',
    },
    nav: {
      brand: 'মাহদী চৌধুরী',
      hireCta: 'কাজে যুক্ত করুন',
    },
    hero: {
      university: 'মেট্রোপলিটন ইউনিভার্সিটি',
      location: 'সিলেট, বাংলাদেশ',
      department: 'সিএসই বিভাগ',
      headlinePrefix: 'সিস্টেম-ফার্স্ট নিখুঁততা ও ',
      headlineAccentOne: 'কৌতূহল',
      headlineMiddle: ' দিয়ে ',
      headlineAccentTwo: 'নির্ভরযোগ্য',
      headlineSuffix: ' সফটওয়্যার নির্মাণ।',
      leadPrefix: 'আমি ',
      ownerName: 'মাহদী ইসলাম চৌধুরী',
      leadSuffix:
        '। আমি ফুল-স্ট্যাক ওয়েব অ্যাপ্লিকেশন, ডেস্কটপ ইঞ্জিনিয়ারিং স্যুইট এবং মেশিন লার্নিং মডেল ডিজাইন করি—তাত্ত্বিক কম্পিউটার সায়েন্সকে বাস্তব, টেকসই ও ব্যবহারযোগ্য টুলে রূপান্তর করাই আমার কাজ।',
      ctaProjects: 'নির্বাচিত কাজ দেখুন',
      ctaLab: 'স্টুডিও ল্যাব চালু করুন',
      ctaTerminal: 'টার্মিনাল',
      kbdLabel: 'কীবোর্ড নেভিগেশন:',
      kbdNavigate: '↑ ↓ সেকশন পরিবর্তন',
      kbdContact: 'যোগাযোগ করতে C চাপুন',
      kbdPalette: '⌘K কমান্ড ডক',
      cardHudLeft: 'প্রোফাইল · ইঞ্জিনিয়ার',
      cardHudRight: 'এমইউ / ২০২৪–বর্তমান',
      cardVerified: 'যাচাইকৃত',
      cardTag1: 'সিস্টেমস',
      cardTag2: 'ফুল-স্ট্যাক',
      cardTag3: 'এমএল গবেষক',
      statArtifacts: 'প্রধান সফটওয়্যার আর্টিফ্যাক্ট',
      statFrameworks: 'মূল ভাষা ও ফ্রেমওয়ার্ক',
      statLogic: 'স্বতন্ত্র সিস্টেম লজিক',
      statCity: 'সিলেট',
      statUniversity: 'মেট্রোপলিটন ইউনিভার্সিটি',
    },
    marquee: [
      'ডায়নামিক কিউআর অ্যাটেনডেন্স',
      'স্পেকট্রাম ডিপি',
      'রানটাইম সারভাইভর',
      'সিস্টেমস আর্কিটেকচার',
      'ফুল-স্ট্যাক ইঞ্জিনিয়ারিং',
      'অ্যালগরিদমিক ডিজাইন',
      'মেশিন লার্নিং ল্যাব',
    ],
    projects: {
      kickerOne: 'পোর্টফোলিও আর্টিফ্যাক্ট',
      kickerTwo: 'নির্বাচিত সিস্টেম',
      headingPrefix: 'বাস্তব প্রভাবের জন্য ',
      headingAccent: 'নির্মিত।',
      viewDeck: 'থ্রিডি কার্ড ডেক',
      viewBento: 'বেনটো গ্রিড',
      artifactWord: 'আর্টিফ্যাক্ট',
      expandView: 'বড় করে দেখুন',
      inspectBlueprint: 'ব্লুপ্রিন্ট দেখুন',
      repo: 'রিপো',
      prevCardTitle: 'আগের কার্ড (বাম তীর)',
      nextCardTitle: 'পরের কার্ড (ডান তীর)',
      deckHint: '← → অথবা কার্ড টেনে সরান',
      systemArch: 'সিস্টেম আর্কিটেকচার',
      details: 'বিস্তারিত',
      coreCapabilities: 'মূল ইঞ্জিনিয়ারিং সক্ষমতা',
      techStackHeading: 'টেকনোলজি স্ট্যাক ও ডিপেনডেন্সি',
      viewSourceRepo: 'সোর্স রিপোজিটরি দেখুন',
      verifiedFooter: 'যাচাইকৃত আর্টিফ্যাক্ট · মেট্রোপলিটন ইউনিভার্সিটি',
      items: {
        'qr-attendance': {
          title: 'DYNAMIC QR ATTENDANCE',
          subtitle: 'এডুফ্লো শিক্ষার্থী ও শিক্ষক উপস্থিতি যাচাই সিস্টেম',
          category: 'এন্টারপ্রাইজ একাডেমিক পোর্টাল',
          description:
            'একটি পূর্ণাঙ্গ প্রাতিষ্ঠানিক শিক্ষার্থী পোর্টাল ও স্বয়ংক্রিয় উপস্থিতি যাচাই স্যুইট। জালিয়াতি রোধে এতে রয়েছে সময়-ভিত্তিক পরিবর্তনশীল ডায়নামিক কিউআর অথেনটিকেশন, কোর্স এনরোলমেন্ট সিক্রেট কোড, উপস্থিতির স্বাস্থ্য পরিসংখ্যান এবং ছুটির আবেদন ও অনুমোদন ওয়ার্কফ্লো।',
          impact:
            'ক্রিপ্টোগ্রাফিক ডায়নামিক কিউআর চেক-ইনের মাধ্যমে প্রক্সি উপস্থিতি ও ম্যানুয়াল খাতা-কলম লগিং দূর করেছে।',
          architecture:
            'সময়-সীমাবদ্ধ কিউআর ম্যাট্রিক্সে স্বাক্ষরিত টোকেন পেলোডসহ ক্লায়েন্ট-সার্ভার অথেনটিকেশন পাইপলাইন, যা রিয়েল-টাইম স্টেট সিঙ্ক্রোনাইজেশনের মাধ্যমে শ্রেণিকক্ষের উপস্থিতি ট্র্যাক করে।',
          features: [
            'উপস্থিতি জালিয়াতি রোধে নির্দিষ্ট সময়সীমা-ভিত্তিক পরিবর্তনশীল ডায়নামিক কিউআর ভ্যালিডেশন',
            'সিক্রেট কোর্স অ্যাক্সেস কী ও এনরোলমেন্ট ম্যানেজমেন্টসহ শিক্ষার্থী ও শিক্ষকের পৃথক পোর্টাল',
            '৮০% পরীক্ষার যোগ্যতা সীমার বিপরীতে প্রেজেন্ট, লেট ও অ্যাবসেন্ট শতাংশ ট্র্যাকিং রাডার',
            'ফাইল সংযুক্তি ও শিক্ষকের পর্যালোচনা স্ট্যাটাসসহ সমন্বিত মেডিকেল ছুটি ও অনুপস্থিতি আবেদন ইঞ্জিন',
          ],
          status: 'প্রোডাকশন',
        },
        'spectrum-dp': {
          title: 'SPECTRUM DP',
          subtitle:
            'STRATUM-DP: স্বয়ংক্রিয় ট্রেডিং ইঞ্জিন ও ডায়নামিক প্রোগ্রামিং সিমুলেশন',
          category: 'অ্যালগরিদমিক সিমুলেশন ও ফিন্যান্স',
          description:
            'ডায়নামিক প্রোগ্রামিং অ্যালগরিদম দ্বারা চালিত একটি স্বয়ংক্রিয় ট্রেডিং সিমুলেশন ইঞ্জিন। এতে রিয়েল-টাইম মার্কেট টার্মিনাল স্ট্রিমিং (SPX-VOL500), O(W) স্পেস-অপ্টিমাইজড 1D ন্যাপস্যাক ইয়েল্ড ম্যাক্সিমাইজেশন, সাব-মিলিসেকেন্ড এক্সিকিউশন ল্যাটেন্সি এবং ভোলাটিলিটি শক স্ট্রেস টেস্টিং রয়েছে।',
          impact:
            'O(W) স্পেস-অপ্টিমাইজড ডায়নামিক প্রোগ্রামিং ন্যাপস্যাক হিউরিস্টিকসের মাধ্যমে ০.০৪১ মিলিসেকেন্ডে সোয়াপ এক্সিকিউশন ল্যাটেন্সি অর্জন করেছে।',
          architecture:
            'লাইভ মার্কেট অর্ডার বুকের সাথে O(W) ডায়নামিক প্রোগ্রামিং অপ্টিমাইজেশন পাইপলাইন যুক্ত করে প্রতিটি মার্কেট টিকে পোর্টফোলিও ইয়েল্ড পুনর্গণনাকারী হাই-ফ্রিকোয়েন্সি স্টেট মেশিন।',
          features: [
            'ইন্টারেক্টিভ ভোলাটিলিটি ইনডেক্স ও ট্রিগার থ্রেশহোল্ড সোয়াপ লাইনসহ লাইভ ইনস্টিটিউশনাল বেঞ্চমার্ক ফিড',
            'সর্বোত্তম পোর্টফোলিও বণ্টনের জন্য স্পেস-অপ্টিমাইজড 1D ডায়নামিক প্রোগ্রামিং ন্যাপস্যাক সলভার',
            'সাব-মিলিসেকেন্ড টিক এক্সিকিউশনসহ রিয়েল-টাইম ভোলাটিলিটি শক ও বুল রিকভারি সিমুলেটর',
            'পোর্টফোলিও ইয়েল্ড, সোয়াপিং ল্যাটেন্সি (0.041ms) ও ঝুঁকি সীমা ট্র্যাক করার পূর্ণাঙ্গ রিস্ক টেলিমেট্রি',
          ],
          status: 'সক্রিয়',
        },
        'runtime-survivor': {
          title: 'RUNTIME SURVIVOR',
          subtitle: 'অ্যালগরিদমিক কমব্যাট ও টাইম কমপ্লেক্সিটি স্যান্ডবক্স অ্যারেনা',
          category: 'ইন্টারেক্টিভ স্যান্ডবক্স ও গেমিফায়েড ইঞ্জিন',
          description:
            'একটি ইন্টারেক্টিভ ডেভেলপার স্যান্ডবক্স ও সারভাইভাল কমব্যাট অ্যারেনা যেখানে সফটওয়্যারের পারফরম্যান্স সরাসরি গেমে টিকে থাকা নির্ধারণ করে। এখানে লাইভ কোড এডিটরে সিপিইউ বটলনেক খুঁজে O(N²) বাবল সর্টকে O(N log N) অ্যালগরিদমে রূপান্তর করে শত্রু তরঙ্গ ঠেকাতে হয়।',
          impact:
            'তাত্ত্বিক Big-O টাইম কমপ্লেক্সিটি বিশ্লেষণকে সরাসরি লাইভ ডিবাগিং ও প্রোফাইলিং গেমপ্লেতে রূপান্তর করেছে।',
          architecture:
            'অ্যাবস্ট্র্যাক্ট সিনট্যাক্স ট্রি (AST) বিশ্লেষণ ও রানটাইম টাইমিং হুক ব্যবহার করে সিমুলেটেড কমব্যাট ক্লকের বিপরীতে অ্যালগরিদমিক জটিলতা পরিমাপকারী ক্লায়েন্ট-সাইড এক্সিকিউশন স্যান্ডবক্স।',
          features: [
            'পাইথন ৩ এক্সিকিউশন ও স্বয়ংক্রিয় টেস্ট হার্নেস ভ্যালিডেশনসহ বিল্ট-ইন ব্রাউজার কোড এডিটর',
            'সক্রিয় ওয়েভ আক্রমণের মধ্যে রিয়েল-টাইম Big-O কমপ্লেক্সিটি অ্যানালাইজার ও সিপিইউ সাইকেল ডায়াগনস্টিকস',
            'অটোম্যাটন স্টিয়ারিং, বাফার রাডার ও ইএমপি গ্রিড রিফ্রেশসহ ৬০ এফপিএস অ্যারেনা সিমুলেশন',
            'স্বয়ংক্রিয় স্কোরিং ও প্যাচ ডিপ্লয়মেন্টসহ বহুমাত্রিক কঠিনতা স্তর (Easy, Normal, Nightmare)',
          ],
          status: 'প্রোডাকশন',
        },
      },
    },
    studio: {
      kickerOne: 'আর্টিফ্যাক্ট ০১ লাইভ সিমুলেশন',
      kickerTwo: 'ইন্টারেক্টিভ স্টুডিও ল্যাব',
      headingPrefix: 'পরীক্ষা করুন ',
      headingAccent: 'অটো কভার জেনারেটর।',
      lead: 'মাহদীর বিশ্ববিদ্যালয় ডকুমেন্ট জেনারেটরের পেছনের লেআউট ইঞ্জিন এখানে সরাসরি চালিয়ে দেখুন। কোর্সের তথ্য পরিবর্তন করুন, প্রিসেট বদলান এবং রিয়েল-টাইম প্রিন্ট প্রিভিউ দেখুন।',
      panelTitle: 'ডকুমেন্টের তথ্য',
      universityLabel: 'বিশ্ববিদ্যালয়',
      departmentLabel: 'বিভাগ',
      courseCodeLabel: 'কোর্স কোড',
      courseTitleLabel: 'কোর্সের নাম',
      studentNameLabel: 'শিক্ষার্থীর নাম',
      studentIdLabel: 'শিক্ষার্থী আইডি',
      instructorLabel: 'কোর্স শিক্ষক',
      dateLabel: 'জমাদানের তারিখ',
      exportBtn: 'ভেক্টর ডকুমেন্ট এক্সপোর্ট করুন',
      previewBanner: 'ল্যাব অ্যাসাইনমেন্ট রিপোর্ট',
      submittedBy: 'জমাদানকারী',
      submittedTo: 'যার নিকট জমা',
      submissionDate: 'জমাদানের তারিখ',
    },
    skills: {
      kickerOne: 'প্রযুক্তিগত সক্ষমতা',
      kickerTwo: 'দক্ষতার ম্যাট্রিক্স',
      headingPrefix: 'সর্বাঙ্গীণ ',
      headingAccent: 'ইঞ্জিনিয়ারিং।',
      allDisciplines: 'সব ক্ষেত্র',
      clickToInspect: 'বিস্তারিত দেখতে ক্লিক করুন',
      categories: {
        'low-level': {
          title: 'সিস্টেম ও মৌলিক ভিত্তি',
          description:
            'মৌলিক কম্পিউটার সায়েন্স, মেমোরি ম্যানেজমেন্ট ও স্ট্রাকচার্ড অ্যালগরিদম।',
          skills: {
            'C / C++': {
              experience: '২+ বছর',
              description:
                'মেমোরি অ্যালোকেশন, পয়েন্টার অ্যারিথমেটিক, স্ট্রাক্ট মডেলিং, এসটিএল কন্টেইনার ও অ্যালগরিদমিক দক্ষতা।',
            },
            'Data Structures & Algorithms': {
              experience: '২+ বছর',
              description:
                'ট্রি, গ্রাফ, ডায়নামিক প্রোগ্রামিং, সর্টিং অ্যালগরিদম ও টাইম-স্পেস কমপ্লেক্সিটি বিশ্লেষণ।',
            },
            'Object-Oriented Programming': {
              experience: '২+ বছর',
              description:
                'এনক্যাপসুলেশন, ইনহেরিট্যান্স, পলিমরফিজম, ডিজাইন প্যাটার্ন এবং পরিচ্ছন্ন কোড আর্কিটেকচার।',
            },
          },
        },
        'apps-ml': {
          title: 'অ্যাপ্লিকেশন ও ইন্টেলিজেন্স',
          description:
            'এন্টারপ্রাইজ লজিক, ডেস্কটপ জিইউআই ইঞ্জিন এবং ডেটা ইন্টেলিজেন্স।',
          skills: {
            Java: {
              experience: '২+ বছর',
              description:
                'এন্টারপ্রাইজ ওওপি, জেডিবিসি সংযোগ, জাভাএফএক্স ডেস্কটপ কম্পোনেন্ট ও মাল্টিথ্রেডিং।',
            },
            Python: {
              experience: '২+ বছর',
              description:
                'অটোমেশন, স্ক্রিপ্টিং, Qt ডেস্কটপ জিইউআই, ব্যাকএন্ড ডেটা পাইপলাইন ও গাণিতিক স্ক্রিপ্টিং।',
            },
            'Machine Learning': {
              experience: '১+ বছর',
              description:
                'সাইকিট-লার্ন মডেলিং, ডেটা প্রিপ্রসেসিং, রিগ্রেশন, ক্লাসিফিকেশন ও নিউরাল ফান্ডামেন্টালস।',
            },
          },
        },
        'web-stack': {
          title: 'আধুনিক ওয়েব ইঞ্জিনিয়ারিং',
          description:
            'সাবলীল, আধুনিক ফ্রন্টএন্ড আর্কিটেকচার ও রিয়্যাক্টিভ ওয়েব ইন্টারফেস।',
          skills: {
            'React & Vite': {
              experience: '২+ বছর',
              description:
                'হুকস, ফাংশনাল কম্পোনেন্ট, স্টেট মেশিন, কাস্টম হুক এবং দ্রুতগতির ভাইট বিল্ড টুলিং।',
            },
            'JavaScript / TypeScript': {
              experience: '২+ বছর',
              description:
                'ESNext, async/await, স্ট্রিক্ট স্ট্যাটিক টাইপিং, DOM API এবং ক্যানভাস পাইপলাইন।',
            },
            'Tailwind CSS & Motion': {
              experience: '২+ বছর',
              description:
                'রেসপনসিভ ডিজাইন, ডার্ক মোড টোকেন, মাইক্রো-ইন্টারেকশন, স্প্রিং ফিজিক্স ও সিএসএস গ্রিড।',
            },
            'Node.js & REST APIs': {
              experience: '১+ বছর',
              description:
                'সার্ভার রানটাইম, Express.js মিডলওয়্যার, HTTP রাউটিং ও JSON ভ্যালিডেশন।',
            },
          },
        },
        database: {
          title: 'ডেটাবেজ ও স্টোরেজ',
          description:
            'নরমালাইজড স্কিমা, ইনডেক্সিং ও নির্ভরযোগ্য ডেটা সংরক্ষণ ব্যবস্থা।',
          skills: {
            'MySQL & PostgreSQL': {
              experience: '২+ বছর',
              description:
                'রিলেশনাল স্কিমা ডিজাইন, জটিল জয়েন, প্রাইমারি/ফরেন কী কনস্ট্রেইন্ট ও ACID ট্রানজ্যাকশন।',
            },
            SQLite: {
              experience: '২+ বছর',
              description:
                'ডেস্কটপ অ্যাপের জন্য এমবেডেড স্টোরেজ, WAL মোড কনফিগারেশন ও জিরো-কনফিগ ডেটাবেজ।',
            },
            MongoDB: {
              experience: '১+ বছর',
              description:
                'ডকুমেন্ট মডেলিং, BSON কোয়েরি, অ্যাগ্রিগেশন পাইপলাইন ও নমনীয় ওয়েব স্টোরেজ।',
            },
          },
        },
      },
      philosophy: [
        {
          title: '০১. সিস্টেম ফার্স্ট',
          body: 'উচ্চ-স্তরের অ্যাবস্ট্রাকশন তৈরির আগে অন্তর্নিহিত রানটাইম—যেমন C++-এ মেমোরি, Python-এ থ্রেডিং বা React-এ রিকনসিলিয়েশন—গভীরভাবে বোঝা।',
        },
        {
          title: '০২. বাস্তব সমাধান',
          body: 'বাস্তব জীবনের জটিলতা কমানোর মতো টুল তৈরি করা, যেমন ক্রিপ্টোগ্রাফিক ডায়নামিক কিউআর পোর্টাল ও স্বয়ংক্রিয় ক্লাসরুম সিস্টেম।',
        },
        {
          title: '০৩. রিলেশনাল নিখুঁততা',
          body: 'MySQL, PostgreSQL ও SQLite-এ শক্তিশালী রিলেশনাল ইন্টেগ্রিটি, ACID নিশ্চয়তা ও ত্রুটিহীন কোয়েরি পাথসহ ডেটাবেজ মডেলিং।',
        },
      ],
    },
    timeline: {
      kicker: 'একাডেমিক অগ্রগতি ও মাইলফলক',
      headingPrefix: 'ইঞ্জিনিয়ারিং ',
      headingAccent: 'যাত্রার ধারা।',
      lead: 'মৌলিক তত্ত্ব, স্বাধীন প্রকল্প নির্মাণ এবং ভবিষ্যতের এন্টারপ্রাইজ স্কেলের নিরন্তর অন্বেষণ।',
      items: [
        {
          period: '২০২৪ — বর্তমান',
          role: 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং শিক্ষার্থী',
          organization: 'মেট্রোপলিটন ইউনিভার্সিটি',
          location: 'সিলেট, বাংলাদেশ',
          status: 'বর্তমানে অধ্যয়নরত',
          highlight:
            'সিস্টেম প্রোগ্রামিং, অ্যাডভান্সড ডেটা স্ট্রাকচার এবং ডেটাবেজ ইঞ্জিনিয়ারিং-ভিত্তিক নিবিড় একাডেমিক পাঠ্যক্রম।',
          details: [
            'C/C++, Java OOP, ডেটাবেজ ম্যানেজমেন্ট সিস্টেম ও সফটওয়্যার ইঞ্জিনিয়ারিং-এ মূল কোর্সওয়ার্ক।',
            'বিশ্ববিদ্যালয় অটোমেটেড কভার পেজ ইঞ্জিনসহ শিক্ষার্থীদের সহায়ক টেকনিক্যাল টুল নির্মাণে সক্রিয় অবদান।',
            'একাডেমিক দলীয় প্রজেক্ট, পিয়ার প্রবলেম সলভিং ও সফটওয়্যার ডিজাইনে যৌথ কাজ।',
          ],
        },
        {
          period: '২০২৪ — বর্তমান',
          role: 'ফুল-স্ট্যাক ও সিস্টেমস প্রজেক্ট নির্মাতা',
          organization: 'স্বাধীন ইঞ্জিনিয়ারিং',
          location: 'সিলেট / রিমোট',
          status: 'সক্রিয় নির্মাতা',
          highlight:
            'দৈনন্দিন বাস্তব সমস্যার সমাধানে কার্যকর সফটওয়্যার ইউটিলিটি ডিজাইন ও ডিপ্লয়মেন্ট।',
          details: [
            'প্রক্সি উপস্থিতি বন্ধ করতে ক্রিপ্টোগ্রাফিক টাইম-এক্সপায়ারিং কিউআর চেক-ইনসহ Dynamic QR Attendance (EduFlow Portal) নির্মাণ।',
            '1D ডায়নামিক প্রোগ্রামিং ন্যাপস্যাক অ্যালগরিদমে ০.০৪১ms ল্যাটেন্সিসহ Spectrum DP (Stratum Autonomous Trading) আর্কিটেক্ট করা।',
            'টাইম কমপ্লেক্সিটি ও রিয়েল-টাইম সিপিইউ প্রোফাইলিং শেখার জন্য Runtime Survivor ইন্টারেক্টিভ কমব্যাট স্যান্ডবক্স তৈরি।',
          ],
        },
        {
          period: 'ভবিষ্যৎ লক্ষ্য',
          role: 'লিড সফটওয়্যার ইঞ্জিনিয়ার / সিস্টেমস আর্কিটেক্ট',
          organization: 'শীর্ষস্থানীয় টেক ইঞ্জিনিয়ারিং',
          location: 'গ্লোবাল / এন্টারপ্রাইজ স্কেল',
          status: 'ভবিষ্যৎ দিগন্ত',
          highlight:
            'উচ্চ-থ্রুপুট ডিস্ট্রিবিউটেড সিস্টেম এবং বিশ্বমানের ডেভেলপার প্রোডাক্ট নির্মাণের লক্ষ্য।',
          details: [
            'হাই-কনকারেন্সি আর্কিটেকচার, ডিস্ট্রিবিউটেড অবকাঠামো ও মেশিন লার্নিং সমন্বয়ের ওপর গুরুত্বারোপ।',
            'নিখুঁত ইঞ্জিনিয়ারিং মান, পরিচ্ছন্ন অ্যাবস্ট্রাকশন ও ব্যবহারকারী-কেন্দ্রিক সফটওয়্যারের প্রতি অঙ্গীকারবদ্ধ।',
          ],
        },
      ],
    },
    about: {
      kickerOne: 'নির্মাতা পরিচিতি',
      kickerTwo: 'দৃষ্টিভঙ্গি ও প্রেক্ষাপট',
      headingPrefix: 'কৌতূহল, নিরলস চর্চা এবং সিস্টেম চিন্তায় গড়ে ওঠা ',
      headingAccent: 'একজন নির্মাতা',
      headingSuffix: '।',
      p1Prefix: 'আমি ',
      p1Suffix:
        ', সিলেটের মেট্রোপলিটন ইউনিভার্সিটির কম্পিউটার সায়েন্সের একজন শিক্ষার্থী। আমি বিশ্বাস করি সফটওয়্যার ইঞ্জিনিয়ারিং তখনই সার্থক হয় যখন তা অযথা জটিলতা ছাড়াই মানুষের বাস্তব সমস্যার সমাধান করে।',
      p2: 'আমার কাজের পরিসর বিস্তৃত C ও C++-এ মেমোরি ও অ্যালগরিদমিক বিশ্লেষণ, Java-তে এন্টারপ্রাইজ অবজেক্ট আর্কিটেকচার, React ও Vite-এ আধুনিক ফুল-স্ট্যাক ওয়েব অ্যাপ, Qt-তে Python ডেস্কটপ স্যুইট এবং MySQL ও SQLite-এ নরমালাইজড রিলেশনাল ডেটাবেজ পর্যন্ত।',
      p3: 'আমার প্রতিটি প্রকল্পের পেছনে রয়েছে একটি বাস্তব প্রয়োজনের গল্প—শত শত শিক্ষার্থীর সময় বাঁচাতে বিশ্ববিদ্যালয়ের কভার পেজ ফরম্যাটিং স্বয়ংক্রিয় করা কিংবা কাগজের হাজিরার ঝামেলা দূর করতে দ্রুতগতির কিউআর উপস্থিতি পোর্টাল তৈরি করা।',
      ctaHire: 'আলোচনা শুরু করুন',
      ctaGithub: 'গিটহাব প্রোফাইল দেখুন',
      card1Title: 'একাডেমিক ভিত্তি',
      card1Body:
        'মেট্রোপলিটন ইউনিভার্সিটি, সিলেট। মৌলিক নীতি থেকে অ্যালগরিদম, ডেটা স্ট্রাকচার ও কম্পিউটার আর্কিটেকচার আয়ত্তে নিবেদিত।',
      card2Title: 'প্রধান প্রোডাকশন আর্টিফ্যাক্ট',
      card2Body:
        'ডায়নামিক কিউআর অ্যাটেনডেন্স (EduFlow), স্পেকট্রাম ডিপি (স্বয়ংক্রিয় ট্রেডিং সিমুলেশন) এবং রানটাইম সারভাইভর (অ্যালগরিদমিক অ্যারেনা)।',
      card3Title: 'দীর্ঘমেয়াদী লক্ষ্য',
      card3Body:
        'শীর্ষস্থানীয় সফটওয়্যার ইঞ্জিনিয়ারিং দলে যুক্ত হয়ে ডিস্ট্রিবিউটেড সিস্টেম ও উচ্চ-সক্ষম ডেভেলপার প্ল্যাটফর্ম নির্মাণ করা।',
      specLocationLabel: 'অবস্থান:',
      specLocationVal: 'সিলেট, বাংলাদেশ',
      specFocusLabel: 'মূল ক্ষেত্র:',
      specFocusVal: 'সিস্টেমস / ফুল-স্ট্যাক / এমএল',
      specStatusLabel: 'অবস্থা:',
      specStatusVal: 'নতুন সুযোগের জন্য উন্মুক্ত',
    },
    footer: {
      kickerOne: 'পরবর্তী দিগন্ত',
      kickerTwo: 'যৌথ উদ্যোগ',
      headingPrefix: 'চলুন তৈরি করি পরবর্তী ',
      headingAccent: 'প্রযুক্তি।',
      lead: 'সফটওয়্যার ইঞ্জিনিয়ারিং ইন্টার্নশিপ, প্রযুক্তিগত গবেষণা ও সিস্টেম ডেভেলপমেন্টের জন্য উন্মুক্ত।',
      ctaContact: 'যোগাযোগ করুন',
      ctaEmail: 'সরাসরি ইমেইল',
      colLocation: 'অবস্থান',
      colProfiles: 'প্রোফাইলসমূহ',
      colFocus: 'প্রধান ক্ষেত্র',
      colPrefs: 'পছন্দসমূহ',
      focusLines: [
        'সিস্টেমস ও আর্কিটেকচার',
        'ফুল-স্ট্যাক ওয়েব (React/Vite)',
        'মেশিন লার্নিং ল্যাব',
      ],
      muted: 'মিউট',
      audioOn: 'সাউন্ড চালু',
      top: 'শীর্ষে',
      copyright: 'মাহদী ইসলাম চৌধুরী। সর্বস্বত্ব সংরক্ষিত।',
      engineeredWith: 'React 19 ও Tailwind CSS দিয়ে নির্মিত',
      craftedIn: 'সিলেটে তৈরি',
    },
    contact: {
      kicker: 'সরাসরি যোগাযোগ · শর্টকাট C',
      headingPrefix: 'একসাথে ',
      headingAccent: 'গড়ে তুলি।',
      copy: 'কপি',
      copied: 'কপি হয়েছে',
      submittedTitle: 'বার্তা প্রস্তুত হয়েছে',
      submittedBody:
        'আপনার ডিফল্ট ইমেইল অ্যাপ খোলা হয়েছে। চাইলে নিচের Instagram বা Facebook-এর মাধ্যমেও সরাসরি যোগাযোগ করতে পারেন।',
      sendAnother: 'আরেকটি বার্তা পাঠান',
      inquiryTypeLabel: 'আগ্রহের ধরন',
      inquiryTypes: [
        'ইঞ্জিনিয়ারিং ইন্টার্নশিপ',
        'ফুল-স্ট্যাক প্রজেক্ট',
        'গবেষণা সহযোগিতা',
        'সাধারণ জিজ্ঞাসা',
      ],
      nameLabel: 'আপনার নাম',
      namePlaceholder: 'আপনার পূর্ণ নাম',
      emailLabel: 'ইমেইল ঠিকানা',
      emailPlaceholder: 'you@company.com',
      messageLabel: 'প্রজেক্টের বিবরণ',
      messagePlaceholder: 'সময়সীমা, লক্ষ্য বা বিস্তারিত লিখুন...',
      submitBtn: 'বার্তা পাঠান',
      basedIn: 'সিলেট, বাংলাদেশ · মেট্রোপলিটন ইউনিভার্সিটি',
    },
    palette: {
      placeholder:
        'সেকশনে যান, ভাষা পরিবর্তন করুন, থিম বদলান বা অ্যাকশন চালান...',
      noResults: 'কোনো কমান্ড পাওয়া যায়নি:',
      groups: {
        sections: 'সেকশনসমূহ',
        languages: 'ভাষা (i18n)',
        themes: 'থিমসমূহ',
        actions: 'দ্রুত অ্যাকশন',
      },
      jumpToPrefix: 'যান:',
      sectionWord: 'সেকশন',
      inView: 'চলমান',
      active: 'সক্রিয়',
      switchToEnglish: 'English (EN)',
      switchToEnglishDetail: 'সম্পূর্ণ পোর্টফোলিও ইংরেজিতে দেখুন',
      switchToBengali: 'বাংলা (Bengali)',
      switchToBengaliDetail: 'সকল সেকশন ও তথ্য বাংলায় দেখুন',
      toggleLangLabel: 'ভাষা পরিবর্তন করুন (EN / বাংলা)',
      toggleLangDetail: 'English এবং বাংলা ভাষার মধ্যে তাৎক্ষণিক পরিবর্তন করুন',
      openContact: 'যোগাযোগ ড্রয়ার খুলুন',
      openContactDetail: 'বার্তা পাঠান বা সরাসরি ইমেইল দেখুন',
      openTerminal: 'ডেভেলপার টার্মিনাল খুলুন',
      openTerminalDetail: 'ইন্টারেক্টিভ CLI কনসোল',
      enableAudio: 'ইউআই সাউন্ড চালু করুন',
      muteAudio: 'ইউআই সাউন্ড মিউট করুন',
      currentlyMuted: 'বর্তমানে মিউট করা',
      soundActive: 'সাউন্ড ফিডব্যাক সক্রিয়',
      returnTop: 'শুরুতে ফিরে যান',
      returnTopDetail: 'হিরো সেকশনে স্ক্রল করুন',
      footerNavigate: '↑↓ নির্বাচন',
      footerExecute: '↵ চালু করুন',
      footerClose: 'Esc বন্ধ',
      themeLabel: 'থিম:',
      languageLabel: 'ভাষা:',
    },
  },
};
