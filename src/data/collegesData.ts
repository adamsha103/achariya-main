import { assetImg } from "@/data/assetImages";

const acet = assetImg("achariya-schools-and-collages/ACET - Cropped.webp");
const aasc = assetImg("achariya-schools-and-collages/AASC - Cropped.webp");
const acchm = assetImg("achariya-schools-and-collages/ACHM - Cropped.webp");
// ACHARIYA colleges, shared by the Higher Education page and the home-page campus finder.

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
  mcbBranchId?: number;
}

export const higherEducationData: HigherEducationCollege[] = [
  {
    id: "aasc",
    name: "ACHARIYA Arts and Science College (AASC)",
    stream: "Arts & Science",
    city: "Puducherry",
    href: "aasc",
    logo: aasc,
    poster: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033431/colleges-aasc-students_qgdebh.webp",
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
    mcbBranchId: 58,
  },
  {
    id: "acet",
    name: "ACHARIYA College of Engineering and Technology (ACET)",
    stream: "Engineering",
    city: "Puducherry",
    logo: acet,
    href: "acet",
    poster: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033432/colleges-acet-students_jfcazu.webp",
    tagline: "Knowledge-based engineering professions for a better future.",
    smallDesc:
      "ACET aims to develop engineering experts of the future through high-quality tech learning, hands-on lab work, and professional training.",
    fullDesc:
      "ACHARIYA College of Engineering and Technology (ACET) stands as a landmark in engineering education. Our campus offers students leading-edge infrastructure, interactive computing centers, and high-tech workshops. Guided by industry standards, ACET provides programmes designed to cultivate technical competency, critical problem-solving skills, and creative innovation.",
    location: "ACHARIYAPURAM, Villianur, Puducherry – 605110",
    phones: ["+91 94422 44168", "+91 94422 55861"],
    email: "acethead@achariya.org",
    website: "https://www.acet.edu.in/",
    mcbBranchId: 59,
  },
  {
    id: "asthm",
    name: "ACHARIYA School of Tourism and Hotel Management (ASTHM)",
    stream: "Hotel Management",
    city: "Puducherry",
    logo: acchm,
    href: "acchm",
    poster: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796033433/colleges-asthm-students_kpbiyy.webp",
    tagline: "Shaping leaders for the global hospitality and tourism industry.",
    smallDesc:
      "Providing top-tier practical culinary and hospitality training with modern kitchens and domestic & international placements.",
    fullDesc:
      "ACHARIYA School of Tourism and Hotel Management (ASTHM) is a premium destination for hospitality education in Puducherry. Through highly practical programmes in hotel management, culinary arts, and food service, we equip students with the skills required to work in international hotels, luxury resorts, and high-end restaurants worldwide.",
    location: "WPVH+3CG, Vazhudavoor Rd, Ousteri, Pathukannu, Puducherry 605502",
    phones: ["+91 94422 77028"],
    email: "admissions@asthm.edu.in",
    website: "https://asthm.edu.in/",
    mcbBranchId: 60,
  },
];
