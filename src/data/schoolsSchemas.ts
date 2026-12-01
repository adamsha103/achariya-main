// Schools page JSON-LD structured data schemas

export const SCHOOLS_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.achariya.in/schools#webpage",
  url: "https://www.achariya.in/schools",
  name: "ACHARIYA Schools | ICSE, CBSE and State Board Schools in Puducherry & Tamil Nadu",
  description:
    "ACHARIYA has 43 schools across Puducherry and Tamil Nadu, from Montessori to Class 12, offering ICSE, CBSE and State Board with multiple-intelligence teaching, the 5 Arts, labs and clubs.",
  inLanguage: "en-IN",
};

export const SCHOOLS_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.achariya.in/schools#breadcrumb",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.achariya.in/" },
    { "@type": "ListItem", position: 2, name: "Schools", item: "https://www.achariya.in/schools" },
  ],
};

export const SCHOOLS_FAMILY_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://www.achariya.in/schools#school-family",
  name: "ACHARIYA School Family – Four Names, One Promise",
  numberOfItems: 4,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "School",
        name: "ACHARIYA Siksha Mandir",
        alternateName: "ASM",
        description:
          "The flagship ACHARIYA schools, from Montessori to Class 12, including the residential campus at ACHARIYAPURAM, Villianur. 11 campuses.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "ACHARIYAPURAM, Villianur",
          addressLocality: "Puducherry",
          postalCode: "605110",
          addressCountry: "IN",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "School",
        name: "ACHARIYA Bala Siksha Mandir",
        alternateName: "ABSM",
        description:
          "Neighbourhood schools that bring multiple-intelligence learning close to home across Puducherry and Tamil Nadu. 21 campuses.",
        areaServed: [
          { "@type": "State", name: "Puducherry" },
          { "@type": "State", name: "Tamil Nadu" },
        ],
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "School",
        name: "Aklavya International School",
        alternateName: "Aklavya",
        description:
          "International learning in Puducherry, recognised with the British Council International School Award. ICSE and ISC from Standard I to XII at Thengaithittu. 4 campuses.",
        award: "British Council International School Award",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thengaithittu, Puducherry",
          addressCountry: "IN",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 4,
      item: {
        "@type": "School",
        name: "ACHARIYA Sri Sampourna Vidyalayam",
        alternateName: "SSV",
        description:
          "Pre-Montessori to Class 10 at Villianur, winner of the Swachh Vidyalaya Puraskar Award. 3 campuses.",
        award: "Swachh Vidyalaya Puraskar Award",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Villianur, Puducherry",
          addressCountry: "IN",
        },
      },
    },
  ],
};

export const SCHOOLS_BOARDS_SERVICE_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://www.achariya.in/schools#icse",
      name: "ICSE and ISC Schooling",
      serviceType: "ICSE school education",
      description:
        "Indian Certificate of Secondary Education (CISCE, New Delhi): ICSE examination at Class 10 and ISC at Class 12. Offered at Aklavya International School, Thengaithittu (Puducherry), Standard I to XII, with about 20 students per classroom.",
      provider: { "@type": "Organization", name: "ACHARIYA World Class Education", url: "https://www.achariya.in/" },
      areaServed: { "@type": "State", name: "Puducherry" },
      url: "https://www.achariya.in/schools",
    },
    {
      "@type": "Service",
      "@id": "https://www.achariya.in/schools#cbse",
      name: "CBSE Schooling",
      serviceType: "CBSE school education",
      description:
        "Central Board of Secondary Education: CBSE Primary (Classes I–V), Upper Primary (VI–VIII), Secondary (IX–X) and Higher Secondary (XI–XII) with Science, Commerce and Computer streams. Coaching for JEE, NEET and CUET from Class 9. Campuses include ACHARIYA Indu International School, Erode and ACHARIYA Western Ghats International School, Ettimadai.",
      provider: { "@type": "Organization", name: "ACHARIYA World Class Education", url: "https://www.achariya.in/" },
      areaServed: [
        { "@type": "State", name: "Puducherry" },
        { "@type": "State", name: "Tamil Nadu" },
      ],
      url: "https://www.achariya.in/schools",
    },
    {
      "@type": "Service",
      "@id": "https://www.achariya.in/schools#state-board",
      name: "Tamil Nadu State Board Schooling",
      serviceType: "State Board school education",
      description:
        "Tamil Nadu State Board (Samacheer Kalvi) with SSLC at Class 10 and Higher Secondary public examinations at Class 11 and 12. ACHARIYA Siksha Mandir, Villianur offers Higher Secondary (Classes 11–12) with Science, Commerce and Computer streams, plus NEET and JEE preparation.",
      provider: { "@type": "Organization", name: "ACHARIYA World Class Education", url: "https://www.achariya.in/" },
      areaServed: [
        { "@type": "State", name: "Puducherry" },
        { "@type": "State", name: "Tamil Nadu" },
      ],
      url: "https://www.achariya.in/schools",
    },
  ],
};

export const SCHOOLS_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.achariya.in/schools#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many schools does ACHARIYA have?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA has 43 schools across Puducherry and Tamil Nadu, from Montessori to Class 12. They include ACHARIYA Siksha Mandir, ACHARIYA Bala Siksha Mandir, Aklavya International School and ACHARIYA Sri Sampourna Vidyalayam, each teaching through multiple intelligences, the 5 Arts, labs and clubs, and the Dasavadani curriculum.",
      },
    },
    {
      "@type": "Question",
      name: "Does ACHARIYA offer ICSE, CBSE and State Board?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ACHARIYA schools offer all three major boards. Aklavya International School, Thengaithittu, offers ICSE and ISC from Standard I to XII; CBSE runs from Primary to Higher Secondary at campuses such as ACHARIYA Indu International School, Erode; and ACHARIYA Siksha Mandir, Villianur, offers State Board Higher Secondary.",
      },
    },
    {
      "@type": "Question",
      name: "Which board is best for JEE and NEET at ACHARIYA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "At ACHARIYA, CBSE is described as the strongest fit for JEE, NEET and CUET, which are built on the NCERT syllabus, and ACHARIYA adds coaching and special classes from Class 9. ICSE/ISC and State Board students also get focused JEE and NEET preparation in the senior classes.",
      },
    },
    {
      "@type": "Question",
      name: "How do I find an ACHARIYA school near me?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can find an ACHARIYA school near you with the campus finder on the Schools page: choose school or college, select your location and board, and see the closest campus. Board availability, classes and streams vary by campus, so you can also call 1800 890 1969 to check a particular school.",
      },
    },
  ],
};
