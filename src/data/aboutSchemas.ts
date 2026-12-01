// About page JSON-LD structured data schemas

export const ABOUT_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://www.achariya.in/about#webpage",
  url: "https://www.achariya.in/about",
  name: "About ACHARIYA | 25+ Years of Excellence in Education Since 2000",
  description:
    "ACHARIYA World Class Education began in 2000 and, managed by the ACHARIYA Educational Public Trust, now runs 43 schools and 3 college streams across Puducherry and Tamil Nadu with over 12,000 students, built on Multiple Intelligence based schooling and BMIT.",
  inLanguage: "en-IN",
  mainEntity: {
    "@type": "EducationalOrganization",
    name: "ACHARIYA World Class Education",
    url: "https://www.achariya.in/",
    foundingDate: "2000",
    founder: {
      "@type": "Person",
      name: "Dr. J. Arawindhan",
      jobTitle: "Founder & Chief Mentor",
    },
    parentOrganization: {
      "@type": "Organization",
      name: "ACHARIYA Educational Public Trust",
    },
    description:
      "ACHARIYA World Class Education moved away from 20th-century information-based schooling to 21st-century intelligence-based schooling. At its centre is Multiple Intelligence (MI) based schooling, with tools like BMIT (Brain Mapping Intelligence Tests) that map a child's interests to their inherent abilities.",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      minValue: 1000,
      description: "1,000+ educators and professionals",
    },
    areaServed: [
      { "@type": "State", name: "Puducherry" },
      { "@type": "State", name: "Tamil Nadu" },
    ],
    knowsAbout: [
      "Multiple Intelligence based learning",
      "Brain Mapping Intelligence Tests (BMIT)",
      "Dasavadani Curriculum",
      "WOW Parenting Programme",
      "WOW Schooling",
      "Heguru early learning",
      "ICSE, CBSE and State Board schools",
      "Arts & Science, Engineering and Hotel Management colleges",
    ],
    award: [
      "600+ world records",
      "300+ national championships",
      "1,000+ state-level titles",
    ],
    slogan: "Empowering Minds. Enriching Lives.",
  },
};

export const ABOUT_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.achariya.in/about#breadcrumb",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://www.achariya.in/",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "About ACHARIYA",
      item: "https://www.achariya.in/about",
    },
  ],
};

export const ABOUT_EVENT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Event",
  "@id": "https://www.achariya.in/about#maha-shambala-2026",
  name: "Shambala & Maha Shambala 2026",
  description:
    "Join Dr. J. Arawindhan and thousands of seekers worldwide for the Maha Shambala initiation, collective meditation, and spiritual awakening.",
  startDate: "2026-12-12T17:00:00+05:30",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  image: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032867/maha-shambala-2026-poster_el0pqu.webp",
  location: {
    "@type": "Place",
    name: "ACHARIYA, Villianur",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ACHARIYAPURAM, Villianur",
      addressLocality: "Puducherry",
      addressRegion: "Puducherry",
      postalCode: "605110",
      addressCountry: "IN",
    },
  },
  performer: {
    "@type": "Person",
    name: "Dr. J. Arawindhan",
  },
  organizer: {
    "@type": "Organization",
    name: "ACHARIYA World Class Education",
    url: "https://www.achariya.in/",
  },
  url: "https://www.achariya.in/about",
};

export const ABOUT_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.achariya.in/about#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is ACHARIYA World Class Education and when did it start?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA World Class Education is an education group whose journey began in 2000. Today it has 43 schools and 3 college streams across Puducherry and Tamil Nadu, running ICSE, CBSE and State Board schools and career-focused colleges in Arts & Science, Engineering and Hotel Management.",
      },
    },
    {
      "@type": "Question",
      name: "How many students and teachers does ACHARIYA have?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA has over 12,000 students, supported by more than 1,000 educators and professionals across its 43 schools and 3 college streams. The group brings 25+ years of educational excellence, and its students have earned 600+ world records, 300+ national championships and 1,000+ state-level titles.",
      },
    },
    {
      "@type": "Question",
      name: "What makes ACHARIYA different from other schools?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA teaches through the Dasavadani curriculum, which is based on multiple intelligences and integrates academics, leadership, creativity, physical development and life skills. It also learns together with parents through the WOW Parenting Programme, which has engaged 10,000+ parents, and focuses on well-being and joyful learning through WOW Schooling.",
      },
    },
    {
      "@type": "Question",
      name: "Does ACHARIYA have international collaborations?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ACHARIYA has global collaborations with Finland, the United Kingdom, Japan and France, including an Indo-French exchange. It also offers Heguru early learning, from Japan, with 9 centres and 21 more partnerships, as part of a global learning ecosystem that prepares learners for a connected world.",
      },
    },
  ],
};
