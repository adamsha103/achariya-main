// Campus Life page JSON-LD structured data schemas

export const CAMPUS_LIFE_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.achariya.in/campus-life#webpage",
  url: "https://www.achariya.in/campus-life",
  name: "Campus Life at ACHARIYA | Nurturing Mind, Body & Spirit",
  description:
    "ACHARIYA education goes beyond classroom instruction, building leadership, empathy, creative skills and competitive strength through sports, the 5 Arts, hostel life, transport, community service and school celebrations.",
  inLanguage: "en-IN",
};

export const CAMPUS_LIFE_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.achariya.in/campus-life#breadcrumb",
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
      name: "Campus Life",
      item: "https://www.achariya.in/campus-life",
    },
  ],
};

export const CAMPUS_LIFE_ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://www.achariya.in/campus-life#holistic-development",
  name: "Nurturing Mind, Body & Spirit – Activities and Facilities",
  numberOfItems: 8,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "A Day in ACHARIYA Life",
      url: "https://www.achariya.in/campus-life/a-day-in-achariya-life",
      description:
        "Follow a typical school day, from the morning bus and meditation to classes, sports, the 5 Arts and the evening at the hostel.",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Sports & Athletics",
      url: "https://www.achariya.in/campus-life/infrastructure/sports-infrastructure",
      description:
        "State-of-the-art training, professional coaching, fitness curricula, and championships in cricket, football, and track.",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "5 Arts Curriculum",
      url: "https://www.achariya.in/campus-life/five-arts",
      description:
        "Nurturing balanced hemispheres through Meditation, Mallakhamb, Yoga, Silambam and Chess as part of daily schooling.",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "School Infrastructure",
      url: "https://www.achariya.in/campus-life/infrastructure",
      description:
        "Modern campus spaces, science & robotics labs, smart workspaces, and libraries designed to support learning stages.",
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Hostel Facilities",
      url: "https://www.achariya.in/campus-life/infrastructure/residential-facilities",
      description:
        "Safe, healthy, and premium student residences offering personal mentoring, healthy nutrition, and study guidance.",
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Transport System",
      url: "https://www.achariya.in/campus-life/infrastructure/school-transport",
      description:
        "Secure, GPS-tracked bus networks covering major regions with trained drivers and dynamic safety protocols.",
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Community Service",
      url: "https://www.achariya.in/campus-life/community-service",
      description:
        "Instilling social leadership and empathy through community campaigns, charity collections, and nature activities.",
    },
    {
      "@type": "ListItem",
      position: 8,
      name: "School Celebrations",
      url: "https://www.achariya.in/campus-life/celebration",
      description:
        "Vibrant student life filled with ACHARIYA Days, sports meets, cultural fests, and musical performances.",
    },
  ],
};

export const CAMPUS_LIFE_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.achariya.in/campus-life#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is campus life like at ACHARIYA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Campus life at ACHARIYA goes beyond classroom instruction, building leadership, empathy, creative skills and competitive strength so students can lead lives of choice and abundance. It covers sports and athletics, the 5 Arts, school infrastructure, hostel facilities, transport, community service, school celebrations and a typical day in ACHARIYA life.",
      },
    },
    {
      "@type": "Question",
      name: "Which 5 Arts are part of daily schooling at ACHARIYA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The 5 Arts at ACHARIYA are Meditation, Mallakhamb, Yoga, Silambam and Chess. They are practised as part of daily schooling to nurture balanced hemispheres, and they sit alongside sports and athletics, school celebrations and community service in ACHARIYA's campus life.",
      },
    },
    {
      "@type": "Question",
      name: "Does ACHARIYA have hostel facilities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ACHARIYA offers safe, healthy and premium student residences with personal mentoring, healthy nutrition and study guidance. Hostel life is part of campus life, and a typical ACHARIYA day runs from the morning bus and meditation through classes, sports and the 5 Arts to the evening at the hostel.",
      },
    },
    {
      "@type": "Question",
      name: "Is school transport safe at ACHARIYA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ACHARIYA runs a secure, GPS-tracked bus network covering major regions, with trained drivers and dynamic safety protocols. Transport is one of the campus life facilities, alongside modern campus spaces, science and robotics labs, smart workspaces and libraries designed to support each learning stage.",
      },
    },
  ],
};
