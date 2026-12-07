// Colleges page JSON-LD structured data schemas

export const COLLEGES_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.achariya.in/colleges#webpage",
  url: "https://www.achariya.in/colleges",
  name: "ACHARIYA Colleges in Puducherry | Arts & Science, Engineering and Hotel Management",
  description:
    "ACHARIYA has three colleges in Puducherry – ACHARIYA Arts and Science College (AASC), ACHARIYA College of Engineering and Technology (ACET) and ACHARIYA School of Tourism and Hotel Management (ASTHM) – offering UG and PG programmes. Admissions open 2027–28.",
  inLanguage: "en-IN",
};

export const COLLEGES_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.achariya.in/colleges#breadcrumb",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.achariya.in/" },
    { "@type": "ListItem", position: 2, name: "Colleges", item: "https://www.achariya.in/colleges" },
  ],
};

export const COLLEGES_ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://www.achariya.in/colleges#colleges",
  name: "ACHARIYA Colleges – Three Colleges, One Promise",
  numberOfItems: 3,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      item: {
        "@type": "CollegeOrUniversity",
        "@id": "https://www.achariya.in/colleges#aasc",
        url: "https://aasc.edu.in/",
        name: "ACHARIYA Arts and Science College",
        alternateName: "AASC",
        slogan: "Unlocking intellectual potential through diverse academic programmes.",
        description:
          "ACHARIYA Arts and Science College (AASC) is dedicated to providing students with high-quality education in arts, science, and humanities disciplines. With advanced classrooms, modern laboratories, and an experienced faculty body, AASC offers a supportive environment where students are equipped with academic expertise, moral strength, and key professional capabilities for a successful career.",
        telephone: ["+91-94422-44168", "+91-94422-55861", "+91-413-2358009"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "ACHARIYAPURAM, Villianur",
          addressLocality: "Puducherry",
          addressRegion: "Puducherry",
          postalCode: "605110",
          addressCountry: "IN",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 2,
      item: {
        "@type": "CollegeOrUniversity",
        "@id": "https://www.achariya.in/colleges#acet",
        url: "https://www.acet.edu.in/",
        name: "ACHARIYA College of Engineering and Technology",
        alternateName: "ACET",
        slogan: "Knowledge-based engineering professions for a better future.",
        description:
          "ACHARIYA College of Engineering and Technology (ACET) stands as a landmark in engineering education. The campus offers students leading-edge infrastructure, interactive computing centres, and high-tech workshops. Guided by industry standards, ACET provides programmes designed to cultivate technical competency, critical problem-solving skills, and creative innovation.",
        telephone: ["+91-94422-44168", "+91-94422-55861"],
        address: {
          "@type": "PostalAddress",
          streetAddress: "ACHARIYAPURAM, Villianur",
          addressLocality: "Puducherry",
          addressRegion: "Puducherry",
          postalCode: "605110",
          addressCountry: "IN",
        },
      },
    },
    {
      "@type": "ListItem",
      position: 3,
      item: {
        "@type": "CollegeOrUniversity",
        "@id": "https://www.achariya.in/colleges#asthm",
        url: "https://asthm.edu.in/",
        name: "ACHARIYA School of Tourism and Hotel Management",
        alternateName: "ASTHM",
        slogan: "Shaping leaders for the global hospitality and tourism industry.",
        description:
          "ACHARIYA School of Tourism and Hotel Management (ASTHM) is a premium destination for hospitality education in Puducherry. Through highly practical programmes in hotel management, culinary arts, and food service, it equips students with the skills required to work in international hotels, luxury resorts, and high-end restaurants worldwide.",
        telephone: "+91-94422-77028",
        address: {
          "@type": "PostalAddress",
          streetAddress: "WPVH+3CG, Vazhudavoor Rd, Ousteri, Pathukannu",
          addressLocality: "Puducherry",
          addressRegion: "Puducherry",
          postalCode: "605502",
          addressCountry: "IN",
        },
      },
    },
  ],
};

export const COLLEGES_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.achariya.in/colleges#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "What colleges does ACHARIYA have in Puducherry?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA has three colleges in Puducherry: ACHARIYA Arts and Science College (AASC), ACHARIYA College of Engineering and Technology (ACET), and ACHARIYA School of Tourism and Hotel Management (ASTHM). Together they offer a range of UG and PG programmes across Arts, Science, Engineering and Hospitality.",
      },
    },
    {
      "@type": "Question",
      name: "Where is ACHARIYA Arts and Science College located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA Arts and Science College (AASC) is at ACHARIYAPURAM, Villianur, Puducherry – 605110, the same address as ACHARIYA College of Engineering and Technology. AASC offers UG and PG courses in arts, science and humanities, with advanced classrooms, modern laboratories and an experienced faculty body.",
      },
    },
    {
      "@type": "Question",
      name: "Does ACHARIYA have a hotel management college?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The ACHARIYA School of Tourism and Hotel Management (ASTHM), on Vazhudavoor Road at Ousteri, Pathukannu, Puducherry, offers practical programmes in hotel management, culinary arts and food service. It has modern kitchens and offers domestic and international placements, preparing students for international hotels, luxury resorts and high-end restaurants.",
      },
    },
    {
      "@type": "Question",
      name: "What does ACHARIYA College of Engineering and Technology offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA College of Engineering and Technology (ACET) offers engineering programmes guided by industry standards, with leading-edge infrastructure, interactive computing centres and high-tech workshops. Its programmes cultivate technical competency, critical problem-solving skills and creative innovation, and ACHARIYA colleges highlight affiliated and approved programmes and an excellent placement track record.",
      },
    },
  ],
};
