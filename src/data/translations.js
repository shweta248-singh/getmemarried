import { PANEL_TRANSLATIONS } from './panelTranslations.js';

export const LANGUAGES = [
  { code: 'en', label: 'English', shortLabel: 'EN', nativeLabel: 'English' },
  { code: 'hi', label: 'Hindi', shortLabel: 'HI', nativeLabel: 'हिन्दी' },
];

export const TRANSLATIONS = {
  en: {
    brand: {
      tagline: 'Journey Towards Forever',
    },
    nav: {
      home: 'Home',
      about: 'About',
      howItWorks: 'How It Works',
      services: 'Our Services',
      contact: 'Contact',
      login: 'Login',
      getStarted: 'Get Started',
      signOut: 'Sign Out',
      previewSuffix: 'Preview',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: 'A JOURNEY TOWARDS FOREVER',
      titleLine1: 'More Than a Match.',
      typewriterPhrases: [
        'A Lifetime Together.',
        'A Sacred Promise.',
        'A Shared Destiny.',
        'A Journey of Forever.',
      ],
      description:
        'Discover meaningful connections, build genuine relationships, and take your journey towards marriage with confidence.',
      primaryCta: 'Begin Your Journey',
      secondaryCta: 'Discover How It Works',
      pillars: [
        { value: 'Marriage-First', label: 'Intentional Community' },
        { value: 'GetMe Engage', label: 'Structured Commitment' },
        { value: 'Guardian & Verified', label: 'Guided Peace of Mind' },
      ],
      scrollCue: 'Explore the Journey',
    },
    philosophy: {
      eyebrow: 'Our Philosophy',
      title: 'Designed for Lifelong Commitment, Never Casual Swiping',
      lead: 'Modern dating apps reward endless scrolling and fleeting attention. GetMeMarried is built on a quieter, more enduring promise: every introduction is an intentional step toward marriage.',
      quote:
        'Marriage begins with clarity of heart, respect for family, and a calm space to truly know one another.',
      cta: 'Read Our Story & Ethos',
      pathwayLabel: 'The Complete 10-Stage Marriage Pathway',
      stages: [
        'Register',
        'Build Profile',
        'Discover',
        'Like',
        'Match',
        'Communicate',
        'GetMe Engage',
        'Guardian Assignment',
        'Verification',
        'Marriage Journey',
      ],
      pillars: [
        {
          title: 'Intentional By Design',
          description:
            'Every member joins with marriage in mind. No endless swiping, ambiguous intentions, or casual distractions.',
        },
        {
          title: 'Values Before Algorithms',
          description:
            'We evaluate family ethos, life vision, emotional readiness, and cultural harmony alongside personal compatibility.',
        },
        {
          title: 'Guided Every Step',
          description:
            'From initial discovery to family introductions and GetMe Engage, our structured path keeps both partners aligned.',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'How It Works',
      title: 'A Structured Journey From First Introduction to Marriage',
      subtitle:
        'Six purposeful chapters designed to nurture trust, encourage honest conversations, and guide compatible partners toward a lasting union.',
      cta: 'Create Your Profile Today',
      steps: [
        {
          step: '01',
          title: 'Create Your Profile',
          description:
            'Share your story, core values, family outlook, and future aspirations through a thoughtful onboarding profile.',
        },
        {
          step: '02',
          title: 'Discover Compatible Partners',
          description:
            'Explore curated introductions tailored to marriage readiness, lifestyle compatibility, and shared principles.',
        },
        {
          step: '03',
          title: 'Connect and Communicate',
          description:
            'Express mutual interest with Likes, unlock a Match, and converse in a respectful, distraction-free space.',
        },
        {
          step: '04',
          title: 'GetMe Engage',
          description:
            'Formalize mutual commitment when both partners are ready to explore marriage seriously together.',
        },
        {
          step: '05',
          title: 'Guardian Guidance',
          description:
            'Partner with an assigned Guardian for empathetic counselling, milestone clarity, and steady relationship guidance.',
        },
        {
          step: '06',
          title: 'Move Towards Marriage',
          description:
            'Complete identity verification and transition confidently toward family blessings and your wedding celebration.',
        },
      ],
    },
    why: {
      eyebrow: 'Our Services & Promise',
      title: 'Why Discerning Families & Adults Trust GetMeMarried',
      subtitle:
        'Every detail of our platform—from intentional matchmaking to Guardian guidance and identity verification—is crafted to protect your time, values, and privacy.',
      benefits: [
        {
          title: 'Marriage-Focused Matchmaking',
          description:
            'Built exclusively for adults seeking lifelong partnership, eliminating casual ambiguity from day one.',
        },
        {
          title: 'Meaningful Connections',
          description:
            'Compatibility insights centered on life goals, communication style, family harmony, and shared values.',
        },
        {
          title: 'Trusted Guardian Support',
          description:
            'Experienced relationship Guardians guide conversations, encourage reflection, and monitor healthy progression.',
        },
        {
          title: 'Structured Engagement Process',
          description:
            'Our signature GetMe Engage milestone gives couples clarity and confidence before involving families.',
        },
        {
          title: 'Verification Support',
          description:
            'Dedicated Verification Team checks foster authenticity, trust, and peace of mind for every serious member.',
        },
        {
          title: 'Privacy and Safety',
          description:
            'Discreet profile controls, respectful communication standards, and rigorous moderation protect your dignity.',
        },
      ],
    },
    guardian: {
      eyebrow: 'Guardian Support',
      title: 'Warm, Seasoned Guidance When Conversations Matter Most',
      leadPrefix: 'Once two members step into ',
      leadStrong: 'GetMe Engage',
      leadSuffix:
        ', GetMeMarried pairs them with a dedicated Guardian—an experienced, empathetic relationship advisor who helps turn promising chemistry into marriage-ready clarity.',
      note: 'Guardians are vetted platform advisors—never public self-registered accounts—so every couple receives impartial, confidential care.',
      badgeLabel: 'Stage 08 • Guardian Assignment',
      badgeText:
        'Counselling check-ins, shared readiness milestones & compassionate transition toward family introductions.',
      features: [
        {
          title: 'Compassionate Counselling',
          description:
            'Structured check-ins help couples explore expectations around career, finances, family, and shared life.',
        },
        {
          title: 'Relationship Guidance',
          description:
            'Neutral, seasoned perspective to navigate thoughtful questions and strengthen mutual understanding.',
        },
        {
          title: 'Progress Monitoring',
          description:
            'Clear milestone tracking from GetMe Engage through verification readiness so momentum never stalls.',
        },
      ],
    },
    stories: {
      eyebrow: 'Success Stories',
      title: 'Journeys That Blossomed Into Forever',
      subtitle:
        'A glimpse into how structured matchmaking, GetMe Engage, and Guardian care help couples step into marriage with confidence. Stories shown below are illustrative sample profiles.',
      demoTag: 'Sample Demonstration Story',
      items: [
        {
          id: 'story-1',
          coupleName: 'Aarav & Meera',
          location: 'Mumbai & Bengaluru • Married 2025',
          quote:
            'We were both exhausted by apps built for endless chatting. GetMeMarried gave us space to speak honestly about life and family—and our Guardian helped bridge every thoughtful conversation.',
          milestone: 'Matched → GetMe Engage in 4 months → Married',
        },
        {
          id: 'story-2',
          coupleName: 'Rohan & Ananya',
          location: 'Delhi & Jaipur • Married 2025',
          quote:
            'Knowing both our profiles were verified and our intentions aligned changed everything. Entering GetMe Engage felt natural, dignified, and deeply reassuring for both our families.',
          milestone: 'Matched → Guardian Guided → Married',
        },
        {
          id: 'story-3',
          coupleName: 'Vikram & Kavya',
          location: 'Hyderabad & Chennai • Married 2026',
          quote:
            'Our Guardian asked the gentle, important questions we didn’t know how to raise early on. By the time our parents met, we already felt grounded as a team.',
          milestone: 'Discovered → Verified → Married',
        },
      ],
    },
    testimonials: {
      eyebrow: 'Testimonials',
      title: 'Words From Those Seeking Forever',
      subtitle:
        'Reflections from members and couples on experiencing calm, respectful, marriage-focused matchmaking.',
      items: [
        {
          id: 't1',
          name: 'Nandini S.',
          role: 'Architect, Pune (Sample Member)',
          quote:
            'Finally, a matchmaking experience that treats marriage with grace and seriousness. The profile prompts spark real conversations instead of small talk.',
        },
        {
          id: 't2',
          name: 'Siddharth & Priya K.',
          role: 'Engaged via GetMe Engage (Sample Couple)',
          quote:
            'Having a Guardian during our GetMe Engage stage brought warmth and structure. Our families felt confident knowing we walked through key milestones thoughtfully.',
        },
        {
          id: 't3',
          name: 'Dr. Kabir M.',
          role: 'Physician, New Delhi (Sample Member)',
          quote:
            'Verification and privacy controls made all the difference for me. Every introduction felt curated, respectful, and genuinely aligned with my life stage.',
        },
        {
          id: 't4',
          name: 'Ishita R.',
          role: 'Product Lead, Bengaluru (Sample Member)',
          quote:
            'The pace here is calm and intentional. Instead of juggling dozens of superficial chats, I built one authentic connection rooted in trust.',
        },
      ],
    },
    faq: {
      eyebrow: 'Frequently Asked Questions',
      title: 'Clarity Before You Begin',
      subtitle:
        'Answers to common questions about registration eligibility, matching, Guardian support, verification, and member privacy.',
      items: [
        {
          id: 'faq-1',
          question: 'Who is GetMeMarried designed for?',
          answer:
            'GetMeMarried is exclusively for adults aged 18 and above who are genuinely seeking a committed, marriage-oriented relationship. Every public registrant joins as a Dater and creates a thoughtful profile centered on values, readiness, and life goals.',
        },
        {
          id: 'faq-2',
          question: 'How does the GetMeMarried journey differ from dating apps?',
          answer:
            'Unlike casual swiping apps, GetMeMarried guides members through a clear, dignified progression: Register, Build Profile, Discover, Like, Match, Communicate, GetMe Engage, Guardian Assignment, Verification, and your Marriage Journey.',
        },
        {
          id: 'faq-3',
          question: 'What is GetMe Engage and when does a Guardian join?',
          answer:
            'When two matched partners decide to focus exclusively on exploring marriage together, they enter GetMe Engage. At that stage, a dedicated Guardian is assigned to offer supportive relationship counselling, structured prompts, and steady milestone guidance.',
        },
        {
          id: 'faq-4',
          question: 'How does Verification work on the platform?',
          answer:
            'Our dedicated Verification Team reviews member authenticity and identity documentation during key trust milestones so that individuals and families can move forward with complete confidence. (Note: In this frontend preview, verification workflows are represented with demonstration interfaces.)',
        },
        {
          id: 'faq-5',
          question: 'Can anyone register as a Guardian, Verification Team member, or Admin?',
          answer:
            'No. Public registration is strictly reserved for Daters aged 18+. Guardian, Verification Team, and Super Admin roles are vetted internal platform roles provisioned separately to safeguard community trust.',
        },
        {
          id: 'faq-6',
          question: 'How is my privacy protected?',
          answer:
            'Your personal contact details remain private, profiles are never exposed to casual public browsing without intent, and communication only opens after mutual interest. You remain in control of what you share at every stage.',
        },
      ],
    },
    ctaBanner: {
      eyebrow: 'Take Your First Step',
      title: 'Your Journey Towards a Meaningful Marriage Starts Here',
      text: 'Join an intentional community built on trust, thoughtful introductions, Guardian support, and lasting commitment.',
      primary: 'Begin Your Journey',
      secondary: 'Contact Our Team',
    },
    footer: {
      description:
        'A dignified, marriage-focused matchmaking sanctuary uniting intentional discovery, GetMe Engage milestones, Guardian guidance, and trusted verification.',
      trustPill: 'Adults 18+ • Marriage-Focused Community',
      quickNav: 'Quick Navigation',
      platform: 'Platform',
      concierge: 'Concierge & Contact',
      links: {
        home: 'Home',
        about: 'About Us',
        howItWorks: 'How It Works',
        services: 'Our Services',
        stories: 'Success Stories',
        contact: 'Contact Us',
        register: 'Begin Your Journey',
        login: 'Member Login',
        guardianSupport: 'Guardian Support',
        faq: 'Frequently Asked Questions',
        privacy: 'Privacy Policy',
        terms: 'Terms & Conditions',
      },
      address: 'Heritage Tower, Suite 402, Mumbai & Bengaluru (Demo Address)',
      phone: '+91 (000) 000-0000 (Placeholder)',
      demoNote:
        'Frontend preview build — contact details and interactive member flows use sample data.',
      copyright: 'GetMeMarried. All rights reserved.',
    },
    legal: {
      privacy: {
        title: 'Privacy Policy (Preview Summary)',
        updated: 'Effective Date: December 2026 • Frontend Preview Notice',
        sections: [
          {
            heading: '1. Intentional Visibility',
            body: 'GetMeMarried is built for serious marriage-minded adults. Personal contact information (phone number and email address) is never displayed publicly on member discovery profiles.',
          },
          {
            heading: '2. Role-Based Access',
            body: 'Only authorized Verification Team members and assigned Guardians—operating under strict privacy guidelines—access milestone progress when you progress into GetMe Engage and verification.',
          },
          {
            heading: '3. Frontend Demonstration Status',
            body: 'This release is a frontend-only preview. Any demonstration registration or login details entered are stored solely in your local browser session and are not transmitted to a backend database.',
          },
        ],
      },
      terms: {
        title: 'Terms & Conditions (Preview Summary)',
        updated: 'Effective Date: December 2026 • Frontend Preview Notice',
        sections: [
          {
            heading: '1. Eligibility (18+ Requirement)',
            body: 'Members must be at least 18 years of age and legally eligible to seek marriage. Public registration is strictly limited to the Dater role.',
          },
          {
            heading: '2. Respectful Conduct & Authenticity',
            body: 'Members commit to representing themselves truthfully, maintaining respectful communication, and honoring the marriage-focused ethos of the community.',
          },
          {
            heading: '3. Guardian & Verification Milestones',
            body: 'Guardian counselling and identity verification are structured support pillars designed to promote safety and alignment, without replacing personal or family judgment.',
          },
        ],
      },
    },
    about: {
      eyebrow: 'About GetMeMarried',
      title: 'Restoring Grace, Structure, and Trust to Modern Matchmaking',
      subtitle:
        'We founded GetMeMarried around a timeless conviction: finding a life partner deserves depth, sincerity, and human support—not swipe fatigue.',
      purposeEyebrow: 'Our Purpose',
      purposeTitle: 'Why We Built a Guided Marriage Ecosystem',
      purposeP1:
        'Traditional matrimony sites often feel transactional, while mainstream dating apps leave marriage-minded adults navigating mixed intentions alone. GetMeMarried bridges both worlds with warmth and dignity.',
      purposeP2:
        'From your very first profile prompt to mutual matching, GetMe Engage, Guardian-guided conversations, and verification, every stage is thoughtfully sequenced so two people can evaluate true compatibility before lifelong vows.',
      pathwayHighlight:
        '10 intentional stages: Register → Build Profile → Discover → Like → Match → Communicate → GetMe Engage → Guardian Assignment → Verification → Marriage Journey.',
      ecosystemEyebrow: 'Our Ecosystem',
      ecosystemTitle: 'Four Distinct Roles Protecting Every Journey',
      ecosystemSubtitle:
        'Only adults aged 18+ join publicly as Daters. Guardian, Verification Team, and Super Admin roles are strictly internal to preserve trust and neutrality.',
      ctaPrimary: 'Begin Your Journey as a Member',
      ctaSecondary: 'Have Questions? Contact Us',
      roles: [
        {
          role: 'Dater',
          access: 'Public Registration (18+)',
          description:
            'Adults genuinely seeking marriage. Daters build value-led profiles, discover compatible partners, mutually match, communicate respectfully, and initiate GetMe Engage.',
        },
        {
          role: 'Guardian',
          access: 'Vetted Advisor Role (Internal)',
          description:
            'Experienced relationship mentors assigned once a couple enters GetMe Engage. Guardians provide empathetic counselling, relationship guidance, and milestone monitoring.',
        },
        {
          role: 'Verification Team',
          access: 'Trust Operations (Internal)',
          description:
            'Dedicated trust specialists who verify member authenticity and documentation at key commitment checkpoints so couples and families advance with certainty.',
        },
        {
          role: 'Super Admin',
          access: 'Governance & Oversight (Internal)',
          description:
            'Oversees platform integrity, Guardian assignments, safety escalations, and operational quality across the entire matchmaking ecosystem.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact Concierge',
      title: "We're Here to Guide Every Question",
      subtitle:
        'Whether you are exploring membership for yourself or seeking clarity on GetMe Engage and Guardian support, our team welcomes your message.',
      directTitle: 'Direct Channels',
      directLead:
        'Our concierge team responds thoughtfully to all membership, privacy, and family guidance inquiries.',
      cards: [
        { title: 'Email Concierge', value: 'concierge@getmemarried.example' },
        { title: 'Advisory Desk (Placeholder)', value: '+91 (000) 000-0000' },
        { title: 'Consultation Lounges (Demo)', value: 'Heritage Tower, Suite 402, Mumbai & Bengaluru' },
        { title: 'Concierge Hours', value: 'Monday – Saturday • 9:30 AM – 6:30 PM IST' },
      ],
      formTitle: 'Send a Message',
      formSubtitle: 'All fields marked with * are required.',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g., Ananya Sharma',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'Phone Number (Optional)',
      phonePlaceholder: '+91 98000 00000',
      topicLabel: 'Inquiry Topic *',
      topicPlaceholder: 'Select a topic...',
      topics: {
        membership: 'Membership & Onboarding',
        guardian: 'GetMe Engage & Guardian Support',
        verification: 'Verification & Trust',
        privacy: 'Privacy & Safety',
        general: 'General Inquiry',
      },
      messageLabel: 'Your Message *',
      messagePlaceholder: 'Tell us how our team can support your journey...',
      submitBtn: 'Send Message',
      submittingBtn: 'Submitting Inquiry...',
      successTitle: 'Message Received (Frontend Preview)',
      successBody: 'Thank you,',
      successRecorded: 'Your demonstration inquiry has been recorded locally with reference',
      successNote:
        'Note: Backend email delivery and CRM tickets will be connected once the MERN API is integrated.',
      sendAnother: 'Send Another Inquiry',
    },
    auth: {
      login: {
        eyebrow: 'Welcome Back',
        asideTitle: 'Continue Your Journey Towards Forever',
        asideText:
          'Sign in to review thoughtful introductions, resume conversations, or check your GetMe Engage and verification milestones.',
        asideBullets: [
          'Private, marriage-focused communication environment',
          'Structured GetMe Engage & Guardian guidance flow',
          'Dedicated Verification Team trust standards',
        ],
        asideFooter:
          'Frontend Preview Build: Authentication uses a local browser demonstration session until backend APIs are connected.',
        heading: 'Member Login',
        subheading: 'Enter your registered email and password to continue.',
        demoNotice:
          'Frontend Preview: Creates a simulated local session without a server connection.',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        passwordLabel: 'Password',
        passwordPlaceholder: 'Enter your password',
        remember: 'Keep preview session active',
        forgot: 'Forgot password?',
        forgotNotice:
          'Password reset links will be dispatched via email once the backend server is connected.',
        submit: 'Sign In',
        submitting: 'Signing In...',
        switchPrompt: 'New to GetMeMarried?',
        switchAction: 'Begin Your Journey',
        activeTitle: 'Preview Session Active',
        activeBody: 'You are signed in to the frontend demonstration session as',
        roleLabel: 'Role',
        stageLabel: 'Current Stage',
        modeLabel: 'Mode',
        modeValue: 'Frontend Preview',
        exploreHome: 'Explore Home Page',
        signOutPreview: 'Sign Out Preview',
      },
      otp: {
        eyebrow: 'Two-Step Email Security',
        regAsideTitle: 'Confirm Your Member Identity',
        loginAsideTitle: 'Protecting Your Marriage Journey',
        regAsideText:
          'Verifying your email ensures every GetMeMarried profile belongs to a genuine, reachable adult ready for marriage.',
        loginAsideText:
          'For your privacy and safety, every sign-in sends a fresh 6-digit verification code to your email.',
        bullets: [
          'Codes expire automatically after 5 minutes',
          'Protected against brute-force & replay attacks',
          'Never share your OTP with anyone',
        ],
        asideFooter: 'Encrypted verification handled securely by the GetMeMarried backend.',
        regHeading: 'Verify Your Email',
        loginHeading: 'Two-Factor Login OTP',
        subheading:
          'Enter the 6-digit verification code dispatched to your inbox to continue to your dashboard.',
        emailLabel: 'Registered Email Address',
        changeEmail: 'Change email',
        codeLabel: '6-Digit Verification Code',
        verifyingBtn: 'Verifying Code...',
        verifyRegBtn: 'Verify Email & Activate Account',
        verifyLoginBtn: 'Verify OTP & Sign In',
        expiryNote: 'Code expires in 5 minutes',
        sendingResend: 'Sending new OTP...',
        resendIn: (sec) => `Resend OTP in ${sec}s`,
        resendBtn: 'Resend OTP',
        backToReg: 'Back to Registration',
        backToLogin: 'Back to Login',
        spamNote: 'Check spam folder if not visible in 1 minute',
      },
      forgotPassword: {
        eyebrow: 'Account Recovery',
        asideTitle: 'Restore Secure Access to Your Profile',
        asideText:
          'We verify ownership via a 6-digit email OTP before permitting a password update, and revoke older active sessions automatically.',
        asideFooter: 'Always choose a unique 8+ character password with uppercase and numbers.',
        heading: 'Forgot Password',
        step1Sub: 'Enter your registered email address to receive a reset OTP.',
        step2Sub: (email) => `Enter the 6-digit OTP sent to ${email}.`,
        step3Sub: 'Set a new password for your GetMeMarried account.',
        step4Sub: 'Password recovery complete.',
        emailLabel: 'Registered Email Address',
        sendingOtp: 'Sending Reset OTP...',
        sendOtp: 'Send Reset OTP',
        otpLabel: '6-Digit Reset OTP',
        verifyingOtp: 'Verifying OTP...',
        verifyOtp: 'Verify Reset OTP',
        resendOtp: 'Resend Reset OTP',
        resendIn: (sec) => `Resend OTP in ${sec}s`,
        changeEmail: 'Change Email',
        newPassLabel: 'New Password',
        confirmPassLabel: 'Confirm New Password',
        updatingPass: 'Updating Password...',
        updatePass: 'Update Password',
        doneTitle: 'Password Updated',
        doneBody: 'You can now sign in with your new password and complete email OTP verification.',
        goToLogin: 'Go to Member Login',
        backToLogin: 'Back to Member Login',
      },
      register: {
        eyebrow: 'A JOURNEY TOWARDS FOREVER',
        asideTitleLead: 'Begin With Clarity &',
        asideTitleAccent: 'Purpose',
        asideTitle: 'Begin With Clarity & Purpose',
        asideText:
          'Public registration welcomes adults aged 18+ seeking a serious path toward marriage. Every registrant joins exclusively as a Dater.',
        trustPillars: [
          'Verified and Meaningful Connections',
          'Guidance Throughout your Marriage Journey',
          'Privacy & Secure Profile Information',
        ],
        trustFooter: 'Your trust is our priority',
        asideBullets: [
          '18+ age verification calculated directly from your date of birth',
          'Guardian, Verification Team & Admin roles are strictly internal and never selectable publicly',
          'Guided progression from profile creation to GetMe Engage',
        ],
        asideFooter:
          'Your email and phone number remain confidential and are never exposed on public discovery profiles.',
        heading: 'Create Your Member Account',
        subheading: 'Join GetMeMarried as a Dater (18+ only) and take the first step towards forever.',
        stepper: ['Personal Details', 'Account Security', 'Confirmation'],
        personalInfoHeading: 'Personal Information',
        securityHeading: 'Account Security',
        demoNotice:
          'Frontend Preview: Validates locally in-browser; backend persistence will be added later.',
        firstNameLabel: 'First Name *',
        firstNamePlaceholder: 'e.g., Aarav',
        lastNameLabel: 'Last Name *',
        lastNamePlaceholder: 'e.g., Mehta',
        emailLabel: 'Email Address *',
        emailPlaceholder: 'you@example.com',
        phoneLabel: 'Phone Number *',
        phonePlaceholder: '+91 98000 00000',
        genderLabel: 'Gender *',
        genderPlaceholder: 'Select gender...',
        genderOptions: [
          { value: 'Woman', label: 'Woman' },
          { value: 'Man', label: 'Man' },
          { value: 'Prefer not to say', label: 'Prefer not to say' },
        ],
        dobLabel: 'Date of Birth (18+ Only) *',
        ageEligible: (age) => `Age: ${age} years (Eligible 18+)`,
        ageUnderage: (age) => `Age: ${age} years (Must be 18+)`,
        passwordLabel: 'Password *',
        passwordPlaceholder: 'Create a strong password',
        confirmPasswordLabel: 'Confirm Password *',
        confirmPasswordPlaceholder: 'Re-enter your password',
        passwordRules: {
          len: '8+ chars',
          upper: 'Uppercase',
          lower: 'Lowercase',
          num: '1 number',
        },
        termsPrefix: 'I confirm I am at least 18 years old, seeking marriage sincerely, and accept the',
        termsAnd: 'and',
        submit: 'Begin Your Journey',
        submitting: 'Creating Preview Account...',
        switchPrompt: 'Already have an account?',
        switchAction: 'Sign In',
        welcomePrefix: 'Welcome,',
        welcomeBody:
          'Your frontend demonstration registration is complete. In the full platform, your next step is Build Profile.',
        memberName: 'Member Name',
        assignedRole: 'Assigned Public Role',
        calculatedAge: 'Calculated Age',
        ageVerifiedSuffix: 'years (18+ Verified)',
        returnHome: 'Return to Home',
        registerAnother: 'Register Another Demo Profile',
      },
    },
    notFound: {
      eyebrow: '404 • Page Not Found',
      title: 'This Chapter Does Not Exist',
      body: 'The page you are looking for may have moved or is not part of the public GetMeMarried experience.',
      cta: 'Return to Home',
    },
    validation: {
      firstNameRequired: 'First name is required.',
      firstNameMin: 'First name must be at least 2 characters.',
      lastNameRequired: 'Last name is required.',
      lastNameMin: 'Last name must be at least 2 characters.',
      emailRequired: 'Email address is required.',
      emailInvalid: 'Please enter a valid email address.',
      phoneRequired: 'Phone number is required.',
      phoneInvalid: 'Please enter a valid phone number (8 to 15 digits).',
      passwordRequired: 'Password is required.',
      passwordMin: 'Password must be at least 8 characters long.',
      passwordLoginMin: 'Password must be at least 6 characters.',
      passwordUpper: 'Include at least one uppercase letter.',
      passwordLower: 'Include at least one lowercase letter.',
      passwordNum: 'Include at least one number.',
      confirmRequired: 'Please confirm your password.',
      confirmMismatch: 'Passwords do not match.',
      genderRequired: 'Please select your gender.',
      dobRequired: 'Date of birth is required.',
      dobInvalid: 'Please enter a valid date of birth.',
      dobUnder18: 'You must be at least 18 years old to register on GetMeMarried.',
      termsRequired: 'Please acknowledge our Terms of Service and Privacy Policy.',
      contactNameRequired: 'Full name is required.',
      contactTopicRequired: 'Please select an inquiry topic.',
      contactMessageRequired: 'Please enter your message.',
      contactMessageMin: 'Please provide at least 20 characters so our team can help.',
    },
    panels: PANEL_TRANSLATIONS.en,
  },

  hi: {
    brand: {
      tagline: 'सदा साथ का सफ़र',
    },
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      howItWorks: 'यह कैसे काम करता है',
      services: 'हमारी सेवाएँ',
      contact: 'संपर्क करें',
      login: 'लॉगिन',
      getStarted: 'शुरू करें',
      signOut: 'लॉगआउट',
      previewSuffix: 'प्रीव्यू',
      themeToDark: 'डार्क मोड चालू करें',
      themeToLight: 'लाइट मोड चालू करें',
      languageLabel: 'भाषा चुनें',
    },
    hero: {
      eyebrow: 'सदा साथ की एक पवित्र यात्रा',
      titleLine1: 'सिर्फ़ एक मैच नहीं,',
      typewriterPhrases: [
        'उम्र भर का साथ।',
        'एक पवित्र वचन।',
        'सपनों का संगम।',
        'विश्वास का बंधन।',
      ],
      description:
        'सार्थक रिश्ते खोजें, सच्चा विश्वास बनाएं और पूरे आत्मविश्वास के साथ विवाह की दिशा में अपना सफ़र तय करें।',
      primaryCta: 'अपनी यात्रा शुरू करें',
      secondaryCta: 'जानें यह कैसे काम करता है',
      pillars: [
        { value: 'विवाह-केंद्रित', label: 'गंभीर और सार्थक समुदाय' },
        { value: 'GetMe Engage', label: 'सुव्यवस्थित प्रतिबद्धता' },
        { value: 'गार्जियन व वेरिफाइड', label: 'सुरक्षित मार्गदर्शन' },
      ],
      scrollCue: 'यात्रा देखें',
    },
    philosophy: {
      eyebrow: 'हमारा दर्शन',
      title: 'आजीवन विवाह के लिए निर्मित, दिखावटी डेटिंग के लिए नहीं',
      lead: 'आधुनिक डेटिंग ऐप्स अंतहीन स्वाइपिंग को बढ़ावा देते हैं। GetMeMarried एक शांत और गहरे वादे पर बना है: यहाँ हर परिचय विवाह की दिशा में एक सार्थक कदम है।',
      quote:
        'विवाह की शुरुआत मन की स्पष्टता, परिवार के सम्मान और एक-दूसरे को सच्चाई से समझने से होती है।',
      cta: 'हमारी कहानी और उद्देश्य पढ़ें',
      pathwayLabel: 'विवाह यात्रा के संपूर्ण 10 चरण',
      stages: [
        'पंजीकरण',
        'प्रोफ़ाइल बनाएं',
        'खोजें',
        'लाइक',
        'मैच',
        'संवाद',
        'GetMe Engage',
        'गार्जियन नियुक्ति',
        'सत्यापन',
        'विवाह यात्रा',
      ],
      pillars: [
        {
          title: 'स्पष्ट उद्देश्य के साथ',
          description:
            'हर सदस्य विवाह के गंभीर लक्ष्य के साथ जुड़ता है—बिना समय बर्बादी या अनिश्चितता के।',
        },
        {
          title: 'एल्गोरिद्म से पहले संस्कार',
          description:
            'हम व्यक्तिगत पसंद के साथ पारिवारिक मूल्य, जीवन दृष्टिकोण और भावनात्मक परिपक्वता को प्राथमिकता देते हैं।',
        },
        {
          title: 'हर कदम पर मार्गदर्शन',
          description:
            'प्रारंभिक परिचय से लेकर परिवार की मुलाकात और GetMe Engage तक हर चरण सुव्यवस्थित है।',
        },
      ],
    },
    howItWorks: {
      eyebrow: 'यह कैसे काम करता है',
      title: 'प्रथम परिचय से विवाह तक एक सुव्यवस्थित यात्रा',
      subtitle:
        'विश्वास बढ़ाने, ईमानदार संवाद को प्रोत्साहित करने और उपयुक्त जीवनसाथी को विवाह तक पहुँचाने के छह सार्थक चरण।',
      cta: 'आज ही अपनी प्रोफ़ाइल बनाएं',
      steps: [
        {
          step: '01',
          title: 'अपनी प्रोफ़ाइल बनाएं',
          description: 'एक विचारशील प्रोफ़ाइल के माध्यम से अपने मूल्य, पारिवारिक दृष्टिकोण और भविष्य के लक्ष्य साझा करें।',
        },
        {
          step: '02',
          title: 'उपयुक्त साथी खोजें',
          description: 'विवाह की तैयारी, जीवनशैली और साझा सिद्धांतों के अनुरूप चुनिंदा परिचय देखें।',
        },
        {
          step: '03',
          title: 'जुड़ें और संवाद करें',
          description: 'लाइक के ज़रिए रुचि व्यक्त करें, मैच अनलॉक करें और सम्मानजनक माहौल में बातचीत करें।',
        },
        {
          step: '04',
          title: 'GetMe Engage',
          description: 'जब दोनों साथी विवाह की गंभीर शुरुआत के लिए तैयार हों, तो आपसी प्रतिबद्धता तय करें।',
        },
        {
          step: '05',
          title: 'गार्जियन मार्गदर्शन',
          description: 'संवेदनशील परामर्श और रिश्ते की स्पष्टता के लिए एक अनुभवी गार्जियन का सहयोग प्राप्त करें।',
        },
        {
          step: '06',
          title: 'विवाह की ओर बढ़ें',
          description: 'पहचान सत्यापन पूरा करें और परिवार के आशीर्वाद के साथ विवाह उत्सव की ओर कदम बढ़ाएं।',
        },
      ],
    },
    why: {
      eyebrow: 'हमारी सेवाएँ और वचन',
      title: 'समझदार परिवार और वयस्क GetMeMarried पर भरोसा क्यों करते हैं',
      subtitle:
        'उद्देश्यपूर्ण मैचमेकिंग से लेकर गार्जियन परामर्श और सत्यापन तक हर सुविधा आपके समय, मूल्यों और गोपनीयता की रक्षा करती है।',
      benefits: [
        {
          title: 'विवाह-केंद्रित मैचमेकिंग',
          description: 'केवल जीवनसाथी की तलाश कर रहे वयस्कों के लिए निर्मित, पहले दिन से पूर्ण स्पष्टता।',
        },
        {
          title: 'सार्थक संबंध',
          description: 'जीवन के लक्ष्य, संवाद शैली, पारिवारिक सामंजस्य और साझा संस्कारों पर आधारित मेल।',
        },
        {
          title: 'विश्वसनीय गार्जियन सहयोग',
          description: 'अनुभवी गार्जियन बातचीत को सही दिशा देते हैं और स्वस्थ प्रगति पर ध्यान रखते हैं।',
        },
        {
          title: 'सुव्यवस्थित एंगेजमेंट प्रक्रिया',
          description: 'GetMe Engage चरण जोड़ों को परिवार को शामिल करने से पहले स्पष्टता और आत्मविश्वास देता है।',
        },
        {
          title: 'सत्यापन सहायता',
          description: 'समर्पित वेरिफिकेशन टीम हर गंभीर सदस्य के लिए प्रामाणिकता और भरोसा सुनिश्चित करती है।',
        },
        {
          title: 'गोपनीयता और सुरक्षा',
          description: 'संवेदनशील प्रोफ़ाइल नियंत्रण और सख्त सुरक्षा मानक आपकी गरिमा बनाए रखते हैं।',
        },
      ],
    },
    guardian: {
      eyebrow: 'गार्जियन सहयोग',
      title: 'जब बातचीत सबसे महत्वपूर्ण हो, तब अनुभवी मार्गदर्शन',
      leadPrefix: 'जैसे ही दो सदस्य ',
      leadStrong: 'GetMe Engage',
      leadSuffix:
        ' में प्रवेश करते हैं, GetMeMarried उन्हें एक समर्पित गार्जियन से जोड़ता है—जो आपसी समझ को विवाह की स्पष्टता में बदलने में मदद करते हैं।',
      note: 'गार्जियन केवल मंच द्वारा नियुक्त विश्वसनीय सलाहकार होते हैं—सार्वजनिक पंजीकरण भूमिका नहीं—ताकि हर जोड़े को निष्पक्ष और गोपनीय देखभाल मिले।',
      badgeLabel: 'चरण 08 • गार्जियन नियुक्ति',
      badgeText: 'परामर्श जांच, साझा तैयारी के मील के पत्थर और पारिवारिक परिचय की ओर सहज बदलाव।',
      features: [
        {
          title: 'सहानुभूतिपूर्ण परामर्श',
          description: 'करियर, वित्त, परिवार और साझा जीवन से जुड़ी अपेक्षाओं को समझने में मदद।',
        },
        {
          title: 'रिश्तों का मार्गदर्शन',
          description: 'संतुलित और अनुभवी दृष्टिकोण जो महत्वपूर्ण प्रश्नों पर संवाद सरल बनाता है।',
        },
        {
          title: 'प्रगति की निगरानी',
          description: 'GetMe Engage से सत्यापन तक हर चरण की स्पष्ट ट्रैकिंग ताकि सफ़र सुचारु रहे।',
        },
      ],
    },
    stories: {
      eyebrow: 'सफल कहानियाँ',
      title: 'सफ़र जो सदा के बंधन में खिल उठे',
      subtitle:
        'सुव्यवस्थित मैचमेकिंग, GetMe Engage और गार्जियन सहयोग से जुड़ी कुछ उदाहरण कहानियाँ। नीचे दिए गए प्रोफ़ाइल केवल प्रदर्शन के लिए हैं।',
      demoTag: 'उदाहरण प्रदर्शन कहानी',
      items: [
        {
          id: 'story-1',
          coupleName: 'आरव और मीरा',
          location: 'मुंबई और बेंगलुरु • विवाह 2025',
          quote:
            'अंतहीन चैटिंग वाले ऐप्स से हम थक चुके थे। GetMeMarried ने हमें जीवन और परिवार पर ईमानदारी से बात करने का शांत मंच दिया।',
          milestone: 'मैच → 4 माह में GetMe Engage → विवाह',
        },
        {
          id: 'story-2',
          coupleName: 'रोहन और अनन्या',
          location: 'दिल्ली और जयपुर • विवाह 2025',
          quote:
            'यह जानकर कि दोनों प्रोफ़ाइल सत्यापित हैं और उद्देश्य समान हैं, हमारे दोनों परिवारों को गहरा भरोसा मिला।',
          milestone: 'मैच → गार्जियन मार्गदर्शन → विवाह',
        },
        {
          id: 'story-3',
          coupleName: 'विक्रम और काव्या',
          location: 'हैदराबाद और चेन्नई • विवाह 2026',
          quote:
            'हमारे गार्जियन ने वे महत्वपूर्ण सवाल सहजता से उठाए जो हम शुरुआत में पूछने में झिझक रहे थे।',
          milestone: 'खोज → सत्यापित → विवाह',
        },
      ],
    },
    testimonials: {
      eyebrow: 'प्रशंसापत्र',
      title: 'जीवनसाथी की तलाश करने वालों के अनुभव',
      subtitle: 'शांत, सम्मानजनक और विवाह-केंद्रित अनुभव पर सदस्यों के विचार।',
      items: [
        {
          id: 't1',
          name: 'नंदिनी एस.',
          role: 'आर्किटेक्ट, पुणे (उदाहरण सदस्य)',
          quote:
            'अंततः एक ऐसा मंच जो विवाह को पूरी गरिमा और गंभीरता से देखता है। प्रोफ़ाइल प्रश्न सच्चे संवाद की शुरुआत करते हैं।',
        },
        {
          id: 't2',
          name: 'सिद्धार्थ और प्रिया के.',
          role: 'GetMe Engage द्वारा सगाई (उदाहरण जोड़ा)',
          quote:
            'GetMe Engage के दौरान गार्जियन का साथ पाना हमारे और परिवारों के लिए बेहद आश्वस्त करने वाला रहा।',
        },
        {
          id: 't3',
          name: 'डॉ. कबीर एम.',
          role: 'चिकित्सक, नई दिल्ली (उदाहरण सदस्य)',
          quote:
            'सत्यापन और गोपनीयता नियंत्रण मेरे लिए सबसे महत्वपूर्ण थे। हर परिचय सम्मानजनक और मेरे जीवन चरण के अनुरूप था।',
        },
        {
          id: 't4',
          name: 'इशिता आर.',
          role: 'प्रोडक्ट लीड, बेंगलुरु (उदाहरण सदस्य)',
          quote:
            'यहाँ की गति शांत और उद्देश्यपूर्ण है। सतही बातचीत के बजाय मैंने भरोसे पर टिका एक सच्चा रिश्ता बनाया।',
        },
      ],
    },
    faq: {
      eyebrow: 'अक्सर पूछे जाने वाले प्रश्न',
      title: 'शुरू करने से पहले पूरी स्पष्टता',
      subtitle: 'पंजीकरण पात्रता, मैचिंग, गार्जियन सहयोग, सत्यापन और गोपनीयता से जुड़े प्रमुख प्रश्न।',
      items: [
        {
          id: 'faq-1',
          question: 'GetMeMarried किसके लिए बनाया गया है?',
          answer:
            'GetMeMarried विशेष रूप से 18 वर्ष और उससे अधिक आयु के उन वयस्कों के लिए है जो गंभीरता से विवाह की तलाश में हैं। प्रत्येक सार्वजनिक पंजीकरणकर्ता केवल Dater के रूप में जुड़ता है।',
        },
        {
          id: 'faq-2',
          question: 'GetMeMarried डेटिंग ऐप्स से कैसे अलग है?',
          answer:
            'यहाँ अनियंत्रित स्वाइपिंग नहीं होती। यह मंच आपको 10 स्पष्ट चरणों में ले जाता है: पंजीकरण, प्रोफ़ाइल, खोज, लाइक, मैच, संवाद, GetMe Engage, गार्जियन, सत्यापन और विवाह यात्रा।',
        },
        {
          id: 'faq-3',
          question: 'GetMe Engage क्या है और गार्जियन कब जुड़ते हैं?',
          answer:
            'जब दो मैच हुए साथी विशेष रूप से विवाह के लिए आगे बढ़ने का निर्णय लेते हैं, तब वे GetMe Engage में प्रवेश करते हैं और एक गार्जियन मार्गदर्शन के लिए नियुक्त होते हैं।',
        },
        {
          id: 'faq-4',
          question: 'प्लेटफ़ॉर्म पर सत्यापन (Verification) कैसे काम करता है?',
          answer:
            'हमारी समर्पित Verification Team प्रमुख चरणों पर सदस्य की प्रामाणिकता और पहचान दस्तावेजों की समीक्षा करती है। (इस फ्रंटएंड प्रीव्यू में यह प्रक्रिया डेमो इंटरफ़ेस के रूप में दिखाई गई है।)',
        },
        {
          id: 'faq-5',
          question: 'क्या कोई भी गार्जियन, वेरिफिकेशन टीम या एडमिन के रूप में पंजीकरण कर सकता है?',
          answer:
            'नहीं। सार्वजनिक पंजीकरण केवल 18+ आयु के Daters के लिए है। Guardian, Verification Team और Super Admin आंतरिक और सत्यापित भूमिकाएँ हैं।',
        },
        {
          id: 'faq-6',
          question: 'मेरी गोपनीयता कैसे सुरक्षित रहती है?',
          answer:
            'आपका ईमेल और फ़ोन नंबर निजी रहता है, और संवाद केवल आपसी रुचि (Match) के बाद ही शुरू होता है।',
        },
      ],
    },
    ctaBanner: {
      eyebrow: 'पहला कदम बढ़ाएं',
      title: 'सार्थक विवाह की आपकी यात्रा यहीं से शुरू होती है',
      text: 'भरोसे, विचारशील परिचय, गार्जियन सहयोग और स्थायी प्रतिबद्धता पर बने समुदाय से जुड़ें।',
      primary: 'अपनी यात्रा शुरू करें',
      secondary: 'हमारी टीम से संपर्क करें',
    },
    footer: {
      description:
        'एक गरिमामय, विवाह-केंद्रित मंच जो उद्देश्यपूर्ण खोज, GetMe Engage, गार्जियन मार्गदर्शन और विश्वसनीय सत्यापन को जोड़ता है।',
      trustPill: '18+ वयस्क • विवाह-केंद्रित समुदाय',
      quickNav: 'त्वरित नेविगेशन',
      platform: 'प्लेटफ़ॉर्म',
      concierge: 'सहायता और संपर्क',
      links: {
        home: 'होम',
        about: 'हमारे बारे में',
        howItWorks: 'यह कैसे काम करता है',
        services: 'हमारी सेवाएँ',
        stories: 'सफल कहानियाँ',
        contact: 'संपर्क करें',
        register: 'अपनी यात्रा शुरू करें',
        login: 'सदस्य लॉगिन',
        guardianSupport: 'गार्जियन सहयोग',
        faq: 'अक्सर पूछे जाने वाले प्रश्न',
        privacy: 'गोपनीयता नीति',
        terms: 'नियम एवं शर्तें',
      },
      address: 'हेरिटेज टॉवर, सुइट 402, मुंबई एवं बेंगलुरु (डेमो पता)',
      phone: '+91 (000) 000-0000 (प्लेसहोल्डर)',
      demoNote: 'फ्रंटएंड प्रीव्यू बिल्ड — संपर्क विवरण और इंटरैक्टिव प्रवाह नमूना डेटा पर आधारित हैं।',
      copyright: 'GetMeMarried. सर्वाधिकार सुरक्षित।',
    },
    legal: {
      privacy: {
        title: 'गोपनीयता नीति (प्रीव्यू सारांश)',
        updated: 'प्रभावी तिथि: दिसंबर 2026 • फ्रंटएंड प्रीव्यू सूचना',
        sections: [
          {
            heading: '1. सुरक्षित दृश्यता',
            body: 'व्यक्तिगत संपर्क विवरण (फ़ोन नंबर और ईमेल) कभी भी सार्वजनिक प्रोफ़ाइल पर प्रदर्शित नहीं किए जाते।',
          },
          {
            heading: '2. भूमिका-आधारित पहुँच',
            body: 'GetMe Engage और सत्यापन के दौरान केवल अधिकृत Verification Team और नियुक्त गार्जियन ही प्रगति देख सकते हैं।',
          },
          {
            heading: '3. फ्रंटएंड डेमो स्थिति',
            body: 'यह संस्करण केवल फ्रंटएंड प्रीव्यू है; दर्ज डेटा केवल आपके ब्राउज़र सत्र में स्थानीय रूप से रहता है।',
          },
        ],
      },
      terms: {
        title: 'नियम एवं शर्तें (प्रीव्यू सारांश)',
        updated: 'प्रभावी तिथि: दिसंबर 2026 • फ्रंटएंड प्रीव्यू सूचना',
        sections: [
          {
            heading: '1. पात्रता (18+ नियम)',
            body: 'सदस्यों की आयु कम से कम 18 वर्ष होनी चाहिए। सार्वजनिक पंजीकरण केवल Dater भूमिका के लिए सीमित है।',
          },
          {
            heading: '2. सम्मानजनक आचरण',
            body: 'सभी सदस्य सत्यनिष्ठा, सम्मानजनक संवाद और मंच के विवाह-केंद्रित सिद्धांतों का पालन करते हैं।',
          },
          {
            heading: '3. गार्जियन एवं सत्यापन चरण',
            body: 'गार्जियन परामर्श और पहचान सत्यापन सुरक्षा और स्पष्टता बढ़ाने के लिए सहायक स्तंभ हैं।',
          },
        ],
      },
    },
    about: {
      eyebrow: 'GetMeMarried के बारे में',
      title: 'आधुनिक मैचमेकिंग में गरिमा, संरचना और विश्वास की वापसी',
      subtitle:
        'जीवनसाथी की खोज में गहराई, ईमानदारी और मानवीय सहयोग होना चाहिए—यही हमारा मूल विश्वास है।',
      purposeEyebrow: 'हमारा उद्देश्य',
      purposeTitle: 'हमने एक मार्गदर्शित विवाह तंत्र क्यों बनाया',
      purposeP1:
        'पारंपरिक वैवाहिक वेबसाइटें अक्सर यांत्रिक लगती हैं, जबकि सामान्य डेटिंग ऐप्स में गंभीर उद्देश्य की कमी होती है। GetMeMarried दोनों के बीच एक आत्मीय और सुरक्षित सेतु है।',
      purposeP2:
        'प्रोफ़ाइल बनाने से लेकर मैच, GetMe Engage, गार्जियन संवाद और सत्यापन तक हर चरण सोच-समझकर तैयार किया गया है।',
      pathwayHighlight:
        '10 सार्थक चरण: पंजीकरण → प्रोफ़ाइल → खोज → लाइक → मैच → संवाद → GetMe Engage → गार्जियन → सत्यापन → विवाह यात्रा।',
      ecosystemEyebrow: 'हमारा तंत्र',
      ecosystemTitle: 'हर यात्रा की सुरक्षा करने वाली चार विशिष्ट भूमिकाएँ',
      ecosystemSubtitle:
        'सार्वजनिक रूप से केवल 18+ वयस्क Dater के रूप में जुड़ते हैं। Guardian, Verification Team और Super Admin पूरी तरह आंतरिक भूमिकाएँ हैं।',
      ctaPrimary: 'सदस्य के रूप में यात्रा शुरू करें',
      ctaSecondary: 'कोई प्रश्न है? संपर्क करें',
      roles: [
        {
          role: 'Dater',
          access: 'सार्वजनिक पंजीकरण (18+)',
          description: 'विवाह के इच्छुक वयस्क जो प्रोफ़ाइल बनाते हैं, उपयुक्त साथी खोजते हैं और GetMe Engage शुरू करते हैं।',
        },
        {
          role: 'Guardian',
          access: 'नियुक्त सलाहकार (आंतरिक)',
          description: 'GetMe Engage के बाद जोड़ों को परामर्श, संवाद मार्गदर्शन और प्रगति सहयोग प्रदान करते हैं।',
        },
        {
          role: 'Verification Team',
          access: 'विश्वास संचालन (आंतरिक)',
          description: 'प्रमुख चरणों पर सदस्य पहचान और दस्तावेजों की प्रामाणिकता की पुष्टि करती है।',
        },
        {
          role: 'Super Admin',
          access: 'शासन और निगरानी (आंतरिक)',
          description: 'मंच की गुणवत्ता, गार्जियन नियुक्ति और सुरक्षा मानकों की देखरेख करता है।',
        },
      ],
    },
    contact: {
      eyebrow: 'संपर्क सहायता',
      title: 'हम आपके हर प्रश्न के मार्गदर्शन के लिए यहाँ हैं',
      subtitle:
        'सदस्यता, GetMe Engage या गार्जियन सहयोग के बारे में किसी भी जानकारी के लिए हमें लिखें।',
      directTitle: 'सीधे संपर्क माध्यम',
      directLead: 'हमारी टीम सदस्यता, गोपनीयता और पारिवारिक मार्गदर्शन से जुड़े सभी प्रश्नों का उत्तर देती है।',
      cards: [
        { title: 'ईमेल सहायता', value: 'concierge@getmemarried.example' },
        { title: 'परामर्श डेस्क (प्लेसहोल्डर)', value: '+91 (000) 000-0000' },
        { title: 'परामर्श कक्ष (डेमो)', value: 'हेरिटेज टॉवर, सुइट 402, मुंबई एवं बेंगलुरु' },
        { title: 'कार्य समय', value: 'सोमवार – शनिवार • सुबह 9:30 – शाम 6:30 IST' },
      ],
      formTitle: 'संदेश भेजें',
      formSubtitle: '* चिह्नित सभी फ़ील्ड आवश्यक हैं।',
      nameLabel: 'पूरा नाम *',
      namePlaceholder: 'उदा., अनन्या शर्मा',
      emailLabel: 'ईमेल पता *',
      emailPlaceholder: 'you@example.com',
      phoneLabel: 'फ़ोन नंबर (वैकल्पिक)',
      phonePlaceholder: '+91 98000 00000',
      topicLabel: 'विषय चुनें *',
      topicPlaceholder: 'एक विषय चुनें...',
      topics: {
        membership: 'सदस्यता और ऑनबोर्डिंग',
        guardian: 'GetMe Engage और गार्जियन सहयोग',
        verification: 'सत्यापन और सुरक्षा',
        privacy: 'गोपनीयता नीति',
        general: 'सामान्य पूछताछ',
      },
      messageLabel: 'आपका संदेश *',
      messagePlaceholder: 'बताएं कि हमारी टीम आपकी कैसे सहायता कर सकती है...',
      submitBtn: 'संदेश भेजें',
      submittingBtn: 'संदेश भेजा जा रहा है...',
      successTitle: 'संदेश प्राप्त हुआ (फ्रंटएंड प्रीव्यू)',
      successBody: 'धन्यवाद,',
      successRecorded: 'आपका डेमो अनुरोध स्थानीय रूप से इस संदर्भ संख्या के साथ दर्ज हुआ है:',
      successNote: 'नोट: MERN बैकएंड जुड़ने के बाद वास्तविक ईमेल और टिकट प्रणाली सक्रिय होगी।',
      sendAnother: 'एक और संदेश भेजें',
    },
    auth: {
      login: {
        eyebrow: 'पुनः स्वागत है',
        asideTitle: 'सदा साथ की अपनी यात्रा जारी रखें',
        asideText: 'सुझाए गए परिचय देखने, संवाद जारी रखने या अपने GetMe Engage चरण की जांच करने के लिए साइन इन करें।',
        asideBullets: [
          'निजी और विवाह-केंद्रित संवाद वातावरण',
          'सुव्यवस्थित GetMe Engage और गार्जियन मार्गदर्शन',
          'समर्पित सत्यापन टीम के सुरक्षा मानक',
        ],
        asideFooter: 'फ्रंटएंड प्रीव्यू: बैकएंड API जुड़ने तक लॉगिन स्थानीय ब्राउज़र सत्र का उपयोग करता है।',
        heading: 'सदस्य लॉगिन',
        subheading: 'आगे बढ़ने के लिए अपना ईमेल और पासवर्ड दर्ज करें।',
        demoNotice: 'फ्रंटएंड प्रीव्यू: सर्वर कनेक्शन के बिना स्थानीय डेमो सत्र बनाता है।',
        emailLabel: 'ईमेल पता',
        emailPlaceholder: 'you@example.com',
        passwordLabel: 'पासवर्ड',
        passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
        remember: 'प्रीव्यू सत्र सक्रिय रखें',
        forgot: 'पासवर्ड भूल गए?',
        forgotNotice: 'बैकएंड सर्वर जुड़ने के बाद पासवर्ड रीसेट लिंक ईमेल द्वारा भेजे जाएंगे।',
        submit: 'साइन इन करें',
        submitting: 'साइन इन हो रहा है...',
        switchPrompt: 'GetMeMarried पर नए हैं?',
        switchAction: 'अपनी यात्रा शुरू करें',
        activeTitle: 'प्रीव्यू सत्र सक्रिय है',
        activeBody: 'आप फ्रंटएंड डेमो सत्र में साइन इन हैं:',
        roleLabel: 'भूमिका',
        stageLabel: 'वर्तमान चरण',
        modeLabel: 'मोड',
        modeValue: 'फ्रंटएंड प्रीव्यू',
        exploreHome: 'होम पेज देखें',
        signOutPreview: 'प्रीव्यू साइन आउट',
      },
      otp: {
        eyebrow: 'दो-चरणीय ईमेल सुरक्षा',
        regAsideTitle: 'अपनी सदस्य पहचान की पुष्टि करें',
        loginAsideTitle: 'आपकी विवाह यात्रा की सुरक्षा',
        regAsideText:
          'ईमेल सत्यापन सुनिश्चित करता है कि GetMeMarried पर प्रत्येक प्रोफ़ाइल एक वास्तविक वयस्क सदस्य की है।',
        loginAsideText:
          'आपकी गोपनीयता और सुरक्षा के लिए, प्रत्येक लॉगिन पर आपके ईमेल पर एक नया 6-अंकीय कोड भेजा जाता है।',
        bullets: [
          'सत्यापन कोड 5 मिनट में स्वतः समाप्त हो जाते हैं',
          'अतिरिक्त प्रयासों और दुरुपयोग से सुरक्षित',
          'अपना OTP कभी किसी के साथ साझा न करें',
        ],
        asideFooter: 'GetMeMarried बैकएंड द्वारा एन्क्रिप्टेड और सुरक्षित सत्यापन।',
        regHeading: 'अपना ईमेल सत्यापित करें',
        loginHeading: 'दो-चरणीय लॉगिन OTP',
        subheading: 'डैशबोर्ड पर जाने के लिए अपने इनबॉक्स में भेजा गया 6-अंकीय सत्यापन कोड दर्ज करें।',
        emailLabel: 'पंजीकृत ईमेल पता',
        changeEmail: 'ईमेल बदलें',
        codeLabel: '6-अंकीय सत्यापन कोड',
        verifyingBtn: 'कोड सत्यापित हो रहा है...',
        verifyRegBtn: 'ईमेल सत्यापित करें और खाता सक्रिय करें',
        verifyLoginBtn: 'OTP सत्यापित करें और साइन इन करें',
        expiryNote: 'कोड 5 मिनट के लिए मान्य है',
        sendingResend: 'नया OTP भेजा जा रहा है...',
        resendIn: (sec) => `${sec} सेकंड में पुनः भेजें`,
        resendBtn: 'OTP पुनः भेजें',
        backToReg: 'पंजीकरण पर वापस जाएं',
        backToLogin: 'लॉगिन पर वापस जाएं',
        spamNote: 'यदि 1 मिनट में न दिखे तो स्पैम फ़ोल्डर जांचें',
      },
      forgotPassword: {
        eyebrow: 'खाता पुनर्प्राप्ति',
        asideTitle: 'अपनी प्रोफ़ाइल की सुरक्षित पहुँच बहाल करें',
        asideText:
          'पासवर्ड बदलने से पहले हम 6-अंकीय ईमेल OTP से पहचान सत्यापित करते हैं और पुराने सत्र समाप्त कर देते हैं।',
        asideFooter: 'हमेशा बड़े अक्षर और अंकों वाला कम से कम 8 अक्षरों का अनूठा पासवर्ड चुनें।',
        heading: 'पासवर्ड भूल गए',
        step1Sub: 'रीसेट OTP प्राप्त करने के लिए अपना पंजीकृत ईमेल पता दर्ज करें।',
        step2Sub: (email) => `${email} पर भेजा गया 6-अंकीय OTP दर्ज करें।`,
        step3Sub: 'अपने GetMeMarried खाते के लिए नया पासवर्ड सेट करें।',
        step4Sub: 'पासवर्ड पुनर्प्राप्ति पूर्ण हुई।',
        emailLabel: 'पंजीकृत ईमेल पता',
        sendingOtp: 'रीसेट OTP भेजा जा रहा है...',
        sendOtp: 'रीसेट OTP भेजें',
        otpLabel: '6-अंकीय रीसेट OTP',
        verifyingOtp: 'OTP सत्यापित हो रहा है...',
        verifyOtp: 'रीसेट OTP सत्यापित करें',
        resendOtp: 'रीसेट OTP पुनः भेजें',
        resendIn: (sec) => `${sec} सेकंड में पुनः भेजें`,
        changeEmail: 'ईमेल बदलें',
        newPassLabel: 'नया पासवर्ड',
        confirmPassLabel: 'नए पासवर्ड की पुष्टि करें',
        updatingPass: 'पासवर्ड अपडेट हो रहा है...',
        updatePass: 'पासवर्ड अपडेट करें',
        doneTitle: 'पासवर्ड अपडेट हो गया',
        doneBody: 'अब आप अपने नए पासवर्ड से साइन इन करके ईमेल OTP सत्यापन पूरा कर सकते हैं।',
        goToLogin: 'सदस्य लॉगिन पर जाएं',
        backToLogin: 'सदस्य लॉगिन पर वापस जाएं',
      },
      register: {
        eyebrow: 'सदा साथ की एक पवित्र यात्रा',
        asideTitleLead: 'स्पष्टता और उद्देश्य के',
        asideTitleAccent: 'साथ शुरुआत',
        asideTitle: 'स्पष्टता और उद्देश्य के साथ शुरुआत करें',
        asideText:
          'सार्वजनिक पंजीकरण विवाह के इच्छुक 18+ वयस्कों के लिए है। हर नया सदस्य केवल Dater के रूप में जुड़ता है।',
        trustPillars: [
          'सत्यापित एवं सार्थक संबंध',
          'विवाह यात्रा में निरंतर मार्गदर्शन',
          'गोपनीय और सुरक्षित प्रोफ़ाइल जानकारी',
        ],
        trustFooter: 'आपका विश्वास हमारी प्राथमिकता है',
        asideBullets: [
          'जन्म तिथि से स्वतः 18+ आयु की गणना और जांच',
          'Guardian, Verification Team और Admin भूमिकाएँ सार्वजनिक रूप से चयन योग्य नहीं हैं',
          'प्रोफ़ाइल निर्माण से GetMe Engage तक सुव्यवस्थित मार्गदर्शन',
        ],
        asideFooter: 'आपका ईमेल और फ़ोन नंबर गोपनीय रहता है और सार्वजनिक प्रोफ़ाइल पर नहीं दिखता।',
        heading: 'अपना सदस्य खाता बनाएं',
        subheading: '18+ Dater के रूप में जुड़ें और विवाह की दिशा में पहला कदम बढ़ाएं।',
        stepper: ['व्यक्तिगत विवरण', 'खाता सुरक्षा', 'पुष्टि'],
        personalInfoHeading: 'व्यक्तिगत जानकारी',
        securityHeading: 'खाता सुरक्षा',
        demoNotice: 'फ्रंटएंड प्रीव्यू: ब्राउज़र में स्थानीय सत्यापन; डेटाबेस बैकएंड बाद में जुड़ेगा।',
        firstNameLabel: 'पहला नाम *',
        firstNamePlaceholder: 'उदा., आरव',
        lastNameLabel: 'अंतिम नाम *',
        lastNamePlaceholder: 'उदा., मेहता',
        emailLabel: 'ईमेल पता *',
        emailPlaceholder: 'you@example.com',
        phoneLabel: 'फ़ोन नंबर *',
        phonePlaceholder: '+91 98000 00000',
        genderLabel: 'लिंग *',
        genderPlaceholder: 'चुनें...',
        genderOptions: [
          { value: 'Woman', label: 'महिला' },
          { value: 'Man', label: 'पुरुष' },
          { value: 'Prefer not to say', label: 'बताना पसंद नहीं' },
        ],
        dobLabel: 'जन्म तिथि (केवल 18+) *',
        ageEligible: (age) => `आयु: ${age} वर्ष (18+ पात्र)`,
        ageUnderage: (age) => `आयु: ${age} वर्ष (18+ आवश्यक)`,
        passwordLabel: 'पासवर्ड *',
        passwordPlaceholder: 'मज़बूत पासवर्ड बनाएं',
        confirmPasswordLabel: 'पासवर्ड की पुष्टि करें *',
        confirmPasswordPlaceholder: 'पासवर्ड दोबारा दर्ज करें',
        passwordRules: {
          len: '8+ अक्षर',
          upper: 'बड़ा अक्षर',
          lower: 'छोटा अक्षर',
          num: '1 अंक',
        },
        termsPrefix: 'मैं पुष्टि करता/करती हूँ कि मेरी आयु 18+ है, मैं विवाह हेतु गंभीर हूँ और स्वीकार करता/करती हूँ:',
        termsAnd: 'और',
        submit: 'अपनी यात्रा शुरू करें',
        submitting: 'प्रीव्यू खाता बन रहा है...',
        switchPrompt: 'पहले से खाता है?',
        switchAction: 'साइन इन करें',
        welcomePrefix: 'स्वागत है,',
        welcomeBody: 'आपका फ्रंटएंड डेमो पंजीकरण पूरा हो गया है। अगला चरण Build Profile है।',
        memberName: 'सदस्य का नाम',
        assignedRole: 'नियुक्त भूमिका',
        calculatedAge: 'गणित आयु',
        ageVerifiedSuffix: 'वर्ष (18+ सत्यापित)',
        returnHome: 'होम पर लौटें',
        registerAnother: 'एक और डेमो प्रोफ़ाइल बनाएं',
      },
    },
    notFound: {
      eyebrow: '404 • पृष्ठ नहीं मिला',
      title: 'यह अध्याय मौजूद नहीं है',
      body: 'आप जो पृष्ठ खोज रहे हैं वह उपलब्ध नहीं है या बदल दिया गया है।',
      cta: 'होम पर लौटें',
    },
    validation: {
      firstNameRequired: 'पहला नाम आवश्यक है।',
      firstNameMin: 'पहला नाम कम से कम 2 अक्षरों का होना चाहिए।',
      lastNameRequired: 'अंतिम नाम आवश्यक है।',
      lastNameMin: 'अंतिम नाम कम से कम 2 अक्षरों का होना चाहिए।',
      emailRequired: 'ईमेल पता आवश्यक है।',
      emailInvalid: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      phoneRequired: 'फ़ोन नंबर आवश्यक है।',
      phoneInvalid: 'कृपया मान्य फ़ोन नंबर दर्ज करें (8 से 15 अंक)।',
      passwordRequired: 'पासवर्ड आवश्यक है।',
      passwordMin: 'पासवर्ड कम से कम 8 अक्षरों का होना चाहिए।',
      passwordLoginMin: 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।',
      passwordUpper: 'कम से कम एक बड़ा अंग्रेज़ी अक्षर शामिल करें।',
      passwordLower: 'कम से कम एक छोटा अंग्रेज़ी अक्षर शामिल करें।',
      passwordNum: 'कम से कम एक अंक शामिल करें।',
      confirmRequired: 'कृपया पासवर्ड की पुष्टि करें।',
      confirmMismatch: 'दोनों पासवर्ड मेल नहीं खाते।',
      genderRequired: 'कृपया लिंग चुनें।',
      dobRequired: 'जन्म तिथि आवश्यक है।',
      dobInvalid: 'कृपया मान्य जन्म तिथि दर्ज करें।',
      dobUnder18: 'GetMeMarried पर पंजीकरण के लिए आयु कम से कम 18 वर्ष होनी आवश्यक है।',
      termsRequired: 'कृपया नियम एवं शर्तें तथा गोपनीयता नीति स्वीकार करें।',
      contactNameRequired: 'पूरा नाम आवश्यक है।',
      contactTopicRequired: 'कृपया एक विषय चुनें।',
      contactMessageRequired: 'कृपया अपना संदेश लिखें।',
      contactMessageMin: 'कृपया कम से कम 20 अक्षर लिखें ताकि हमारी टीम सहायता कर सके।',
    },
    panels: PANEL_TRANSLATIONS.hi,
  },
};
