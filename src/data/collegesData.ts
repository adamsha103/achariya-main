// ACHARIYA colleges, shared by the Higher Education page and the home-page campus finder.
import acet from "@/assets/images/achariya-schools-and-collages/ACET - Cropped.webp";
import aasc from "@/assets/images/achariya-schools-and-collages/AASC - Cropped.webp";
import acchm from "@/assets/images/achariya-schools-and-collages/ACHM - Cropped.webp";
import acetposter from "@/assets/images/achariya-schools-and-collages/acet-poster.webp";
import aascposter from "@/assets/images/achariya-schools-and-collages/aasc-poster.webp";
import aachmposter from "@/assets/images/achariya-schools-and-collages/acchm-poster.webp";

export interface HigherEducationCollege {
  id: string;
  name: string;
  stream: "Arts & Science" | "Engineering" | "Hotel Management";
  city: string;
  logo: any;
  href: any;
  poster: any;
  tagline: string;
  smallDesc: string;
  fullDesc: string;
  location: string;
  phones: string[];
  landline?: string;
  email: string;
  website: string;
}

export const higherEducationData: HigherEducationCollege[] = [
  {
    id: "aasc",
    name: "ACHARIYA Arts and Science College (AASC)",
    stream: "Arts & Science",
    city: "Puducherry",
    href: "aasc",
    logo: aasc,
    poster: aascposter,
    tagline:
      "Unlocking intellectual potential through diverse academic programmes.",
    smallDesc:
      "ACHARIYA Arts and Science College is a leading institution in Puducherry offering a range of UG & PG courses, fostering academic excellence and creative minds.",
    fullDesc:
      "ACHARIYA Arts and Science College (AASC) is dedicated to providing students with high-quality education in arts, science, and humanities disciplines. With advanced classrooms, modern laboratories, and an experienced faculty body, AASC offers a supportive environment where students are equipped with academic expertise, moral strength, and key professional capabilities for a successful career.",
    location: "ACHARIYAPURAM, Villianur, Puducherry – 605110",
    phones: ["+91 94422 44168", "+91 94422 55861"],
    landline: "0413-2358009",
    email: "info@achariya.ac.in",
    website: "https://www.aasc.edu.in/",
  },
  {
    id: "acet",
    name: "ACHARIYA College of Engineering and Technology (ACET)",
    stream: "Engineering",
    city: "Puducherry",
    logo: acet,
    href: "acet",
    poster: acetposter,
    tagline: "Knowledge-based engineering professions for a better future.",
    smallDesc:
      "ACET aims to develop engineering experts of the future through high-quality tech learning, hands-on lab work, and professional training.",
    fullDesc:
      "ACHARIYA College of Engineering and Technology (ACET) stands as a landmark in engineering education. Our campus offers students leading-edge infrastructure, interactive computing centers, and high-tech workshops. Guided by industry standards, ACET provides programmes designed to cultivate technical competency, critical problem-solving skills, and creative innovation.",
    location: "ACHARIYAPURAM, Villianur, Puducherry – 605110",
    phones: ["+91 94422 44168", "+91 94422 55861"],
    email: "acethead@achariya.org",
    website: "https://www.acet.edu.in/",
  },
  {
    id: "asthm",
    name: "ACHARIYA School of Tourism and Hotel Management (ASTHM)",
    stream: "Hotel Management",
    city: "Puducherry",
    logo: acchm,
    href: "acchm",
    poster: aachmposter,
    tagline: "Shaping leaders for the global hospitality and tourism industry.",
    smallDesc:
      "Providing top-tier practical culinary and hospitality training with modern kitchens and domestic & international placements.",
    fullDesc:
      "ACHARIYA School of Tourism and Hotel Management (ASTHM) is a premium destination for hospitality education in Puducherry. Through highly practical programmes in hotel management, culinary arts, and food service, we equip students with the skills required to work in international hotels, luxury resorts, and high-end restaurants worldwide.",
    location: "Vazhudavoor Rd, Ousteri, Pathukannu, Puducherry 605110",
    phones: ["+91 94422 77028"],
    email: "admissions@asthm.edu.in",
    website: "https://asthm.edu.in/",
  },
];
