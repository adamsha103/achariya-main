// Home page JSON-LD structured data schemas

export const HOME_SITE_NAVIGATION_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "SiteNavigationElement", "@id": "https://www.achariya.in/#nav-1", position: 1, name: "About ACHARIYA", url: "https://www.achariya.in/about" },
    { "@type": "SiteNavigationElement", "@id": "https://www.achariya.in/#nav-2", position: 2, name: "Our Institutions", url: "https://www.achariya.in/#find-campuses" },
    { "@type": "SiteNavigationElement", "@id": "https://www.achariya.in/#nav-3", position: 3, name: "Academics", url: "https://www.achariya.in/academics" },
    { "@type": "SiteNavigationElement", "@id": "https://www.achariya.in/#nav-4", position: 4, name: "Campus Life", url: "https://www.achariya.in/campus-life" },
    { "@type": "SiteNavigationElement", "@id": "https://www.achariya.in/#nav-5", position: 5, name: "Media", url: "https://www.achariya.in/blogs" },
    { "@type": "SiteNavigationElement", "@id": "https://www.achariya.in/#nav-6", position: 6, name: "Connect", url: "https://www.achariya.in/contact" },
  ],
};

export const HOME_ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": ["Organization", "EducationalOrganization"],
  "@id": "https://www.achariya.in/#organization",
  name: "ACHARIYA World Class Education",
  alternateName: "ACHARIYA",
  url: "https://www.achariya.in/",
  logo: {
    "@type": "ImageObject",
    url: "https://www.achariya.in/_next/static/media/Achariya-Logo-01.1ccnepp5-wrfx.webp",
    caption: "ACHARIYA World Class Education",
  },
  slogan: "Empowering Minds. Enriching Lives.",
  description:
    "Since 2000, ACHARIYA has been nurturing confident, compassionate learners – from I CAN to ICON – across 41 schools and 3 college streams in Puducherry and Tamil Nadu.",
  foundingDate: "2000",
  founder: {
    "@type": "Person",
    name: "Dr. J. Arawindhan",
    jobTitle: "Founder & Chief Mentor",
  },
  email: "hello@achariya.org",
  telephone: "+91-62323-96232",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ACHARIYAPURAM, Villianur",
    addressLocality: "Puducherry",
    addressRegion: "Puducherry",
    postalCode: "605110",
    addressCountry: "IN",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-62323-96232",
      contactType: "admissions",
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    },
    {
      "@type": "ContactPoint",
      email: "hello@achariya.org",
      contactType: "customer support",
    },
  ],
  areaServed: [
    { "@type": "State", name: "Puducherry" },
    { "@type": "State", name: "Tamil Nadu" },
  ],
  subOrganization: [
    { "@type": "CollegeOrUniversity", name: "ACHARIYA College of Engineering Technology" },
    { "@type": "CollegeOrUniversity", name: "ACHARIYA Arts and Science College" },
    { "@type": "CollegeOrUniversity", name: "ACHARIYA College of Catering and Hotel Management" },
  ],
  sameAs: [
    "https://www.facebook.com/AchariyaWorldClassEducation/",
    "https://www.instagram.com/achariya_world_class_education",
    "https://www.youtube.com/c/AchariyaWorldClassEducation",
    "https://www.linkedin.com/company/achariya-world-class-institutions",
    "https://x.com/achariyaschools",
  ],
};

export const HOME_LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.achariya.in/#localbusiness",
  name: "ACHARIYA World Class Education – Corporate Headquarters",
  image: "https://www.achariya.in/_next/static/media/Achariya-Logo-01.1ccnepp5-wrfx.webp",
  url: "https://www.achariya.in/",
  telephone: "+91-62323-96232",
  email: "hello@achariya.org",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ACHARIYAPURAM, Villianur",
    addressLocality: "Puducherry",
    addressRegion: "Puducherry",
    postalCode: "605110",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 11.917618,
    longitude: 79.7569656,
  },
  hasMap: "https://www.google.com/maps?q=11.917618,79.7569656",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
};

export const HOME_WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://www.achariya.in/#website",
  url: "https://www.achariya.in/",
  name: "ACHARIYA World Class Education",
  alternateName: "ACHARIYA",
  inLanguage: "en-IN",
};

export const HOME_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.achariya.in/#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is ACHARIYA World Class Education?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA World Class Education is an education group. Its journey began in 2000. It has 43 schools and 3 college streams, and runs ICSE, CBSE and State Board schools, along with Arts & Science, Engineering and Hotel Management colleges, across Puducherry and Tamil Nadu.",
      },
    },
    {
      "@type": "Question",
      name: "Where are ACHARIYA schools and colleges located?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA has campuses in Puducherry, Karaikal, Chennai, Villupuram, Tindivanam, Trichy, Erode and Coimbatore. The colleges are in the Villianur and Ousteri areas of Puducherry. You can find every campus, with its address and phone number, in the campus finder and on the map on this page.",
      },
    },
    {
      "@type": "Question",
      name: "What is the admission procedure at ACHARIYA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Admission begins with an enquiry – fill in the online enquiry form on this website or visit the campus of your choice. Our admissions team will then connect with you and guide you through the interaction and documentation for your child's stage.",
      },
    },
    {
      "@type": "Question",
      name: "Which curricula does ACHARIYA offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA schools follow the ICSE, CBSE and State Board curricula, depending on the campus. Teaching is shaped by the Dasavadani curriculum, which brings together academics, leadership, creativity, physical development and life skills.",
      },
    },
    {
      "@type": "Question",
      name: "Do ACHARIYA campuses provide safe transport facilities?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we operate a fleet of GPS-tracked school buses covering key residential areas. Every bus is operated by verified drivers and accompanied by a chaperone to ensure child safety during pick-ups and drops.",
      },
    },
  ],
};
