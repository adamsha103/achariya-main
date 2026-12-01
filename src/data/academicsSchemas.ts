// Academics page JSON-LD structured data schemas

export const ACADEMICS_PAGE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": "https://www.achariya.in/academics#webpage",
  url: "https://www.achariya.in/academics",
  name: "Academics at ACHARIYA | Multiple Intelligence, BMIT and the MiWay Curriculum",
  description:
    "ACHARIYA World Class Education integrates Multiple Intelligence (MI) theory and Brain Mapping Intelligence Tests (BMIT) with its proprietary MiWay curriculum, developed with MIWAY Publishing, to build confident and skilled learners.",
  inLanguage: "en-IN",
};

export const ACADEMICS_BREADCRUMB_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": "https://www.achariya.in/academics#breadcrumb",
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
      name: "Academics",
      item: "https://www.achariya.in/academics",
    },
  ],
};

export const ACADEMICS_ITEM_LIST_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "@id": "https://www.achariya.in/academics#explore-academics",
  name: "Explore Our Academics",
  numberOfItems: 11,
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Methodology & Learning",
      url: "https://www.achariya.in/academics/methods-and-learning-styles",
      description:
        "The Truly Intelligent Schooling: BMIT brain-map profiling and the ACHARIYA 3D Method awaken academic, creative and inner intelligence.",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Curriculum",
      url: "https://www.achariya.in/academics/curriculum",
      description:
        "Stage-wise programmes from Preschool to High School, preparing students for logical and creative problem-solving.",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "WOW Schooling",
      url: "https://www.achariya.in/academics/wow-schooling",
      description:
        "3C Practices, 3D Education, the ICAN to ICON Life Blueprint, Energy to Expression and the journey from KG to Grade 12.",
    },
    {
      "@type": "ListItem",
      position: 4,
      name: "Influential Factors",
      url: "https://www.achariya.in/academics/influential-factors",
      description:
        "Empowering and enriching strategies, impact creation and results that build proactive support and constant progression.",
    },
    {
      "@type": "ListItem",
      position: 5,
      name: "Faculty",
      url: "https://www.achariya.in/academics/faculty",
      description:
        "Lifelong mentors, value carriers and torchbearers of transformation, many with us for over two decades.",
    },
    {
      "@type": "ListItem",
      position: 6,
      name: "Library",
      url: "https://www.achariya.in/academics/library",
      description:
        "A genre-diverse physical library, a digital library, and a curated Classroom Library in every classroom.",
    },
    {
      "@type": "ListItem",
      position: 7,
      name: "Advanced Laboratories",
      url: "https://www.achariya.in/academics/advanced-laboratories",
      description: "Science, computer and innovation labs where learning is hands-on.",
    },
    {
      "@type": "ListItem",
      position: 8,
      name: "ICON Academy",
      url: "https://www.achariya.in/academics/academic-initiatives/icon-academy",
      description:
        "ACHARIYA's flagship initiative for nurturing the multiple intelligences of every student, and the Dasavadhani Club.",
    },
    {
      "@type": "ListItem",
      position: 9,
      name: "JAIHO",
      url: "https://www.achariya.in/academics/academic-initiatives/jaiho",
      description:
        "Journey to Achieve, Inspire, Harness Opportunities: nurturing entrepreneurship and financial intelligence.",
    },
    {
      "@type": "ListItem",
      position: 10,
      name: "MI Way",
      url: "https://www.achariya.in/academics/academic-initiatives/miway",
      description:
        "The proprietary MiWay curriculum, developed with MIWAY Publishing around MI principles.",
    },
    {
      "@type": "ListItem",
      position: 11,
      name: "WOW in Me",
      url: "https://www.achariya.in/academics/academic-initiatives/wow-in-me",
      description: "Helping every child find and celebrate the WOW within.",
    },
  ],
};

export const ACADEMICS_FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.achariya.in/academics#faq",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does ACHARIYA personalise learning for each student?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA personalises learning by integrating Multiple Intelligence (MI) theory with Brain Mapping Intelligence Tests (BMIT), tailoring education to each student's unique cognitive profile. This approach ensures learners are not only academically proficient but also emotionally and socially adept.",
      },
    },
    {
      "@type": "Question",
      name: "What is the MiWay curriculum at ACHARIYA?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The MiWay curriculum is ACHARIYA's proprietary curriculum, developed in collaboration with MIWAY Publishing around Multiple Intelligence principles. It is central to ACHARIYA's academic framework and is delivered by a team of dedicated educators trained in MI methodologies, supporting holistic and future-ready education.",
      },
    },
    {
      "@type": "Question",
      name: "What academic programmes and initiatives does ACHARIYA offer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ACHARIYA academics cover Methodology and Learning, the Curriculum, WOW Schooling, Influential Factors, Faculty, the Library and Advanced Laboratories. Its academic initiatives include ICON Academy for multiple intelligences, JAIHO for entrepreneurship and financial intelligence, the MI Way curriculum and WOW in Me, which helps every child find the WOW within.",
      },
    },
    {
      "@type": "Question",
      name: "Does ACHARIYA have libraries and science labs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, ACHARIYA offers a genre-diverse physical library, a digital library and a curated Classroom Library in every classroom. Its Advanced Laboratories include science, computer and innovation labs where learning is hands-on, alongside stage-wise programmes from Preschool to High School.",
      },
    },
  ],
};
