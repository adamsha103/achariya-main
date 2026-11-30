import type { StaticImageData } from "next/image";
import {
  Activity, Award, BarChart, Binary, BookOpen, Brain, Briefcase, Compass, Fingerprint, Globe, GraduationCap, Hand, Heart, HeartPulse,
  Palette, Smile, Sparkles, Target, Trees, Users, Zap, type LucideIcon,
} from "lucide-react";

// Content for the Curriculum page. The 5 H, CBSE, ICSE / ISC, sports and arts wording comes from the ACHARIYA prospectus.

export const FIVE_H: { title: string; domain: string; text: string; icon: LucideIcon }[] = [
  { title: "Head", domain: "Knowing Domain", text: "Pure joy of Knowledge, Understanding and Clarity.", icon: Brain },
  { title: "Heart", domain: "Feeling Domain", text: "Connecting and co-creating in the world with love, care and empathy.", icon: Heart },
  { title: "Happiness", domain: "Being Domain", text: "Leading life out of Happiness.", icon: Smile },
  { title: "Hand", domain: "Doing Domain", text: "Expressing ultimate creative signature possibilities.", icon: Hand },
  { title: "Health", domain: "Living Domain", text: "Living life out of Energy, Enthusiasm and Ease.", icon: HeartPulse },
];

type Domain = { title: string; text: string; icon: LucideIcon };

const LANGUAGE_II = "Language II (Hindi / Tamil / French)";
const LANGUAGE_III = "Language III (Hindi / Tamil / French)";

const SENIOR_DOMAINS: Domain[] = [
  { title: "Board & Academic Excellence", text: "Expert coaching for high performance in board and competitive exams.", icon: Award },
  { title: "Competitive Exam Coaching", text: "JEE / NEET / NTSE by expert prep with subject guidance.", icon: Target },
  { title: "Career Guidance & Mentoring", text: "Inborn potential counseling for career choice and success.", icon: Compass },
  { title: "21st Century Skills", text: "Critical thinking, innovation and tech writing projects.", icon: Brain },
  { title: "Language & Global Exposure", text: "International certifications and language training.", icon: Globe },
  { title: "Innovation & Enterprise", text: "Internships in software and real-world projects.", icon: Briefcase },
  { title: "Research & Citation", text: "Science, Commerce, Arts with specialized streams.", icon: BarChart },
  { title: "EQ Balance & Mindfulness", text: "Value education, ethics and leadership development.", icon: Heart },
  { title: "Emotional & Social Development", text: "Counseling, stress management and wellbeing programmes.", icon: Activity },
];

export type Stage = {
  id: string;
  tab: string;
  classes: string;
  title: string;
  tagline: string;
  paragraphs: string[];
  subjects?: string[];
  semesters?: string[];
  domainsTitle: string;
  domains: Domain[];
  photo: StaticImageData | string;
  alt: string;
  position: string;
};

export const STAGES: Stage[] = [
  {
    id: "montessori",
    tab: "Montessori",
    classes: "Preschool",
    title: "ACHARIYA Montessori Programme",
    tagline: "A foundation for lifelong success",
    paragraphs: [
      "At ACHARIYA, we believe that the early years are not just the beginning of learning, they are the foundation of life. The Montessori programme is a beautifully curated early childhood education model, grounded in the timeless Montessori philosophy and integrated with ACHARIYA's core spiritual and futuristic values.",
      "It is the first touchpoint for nurturing confident, compassionate and curious learners.",
    ],
    domainsTitle: "Areas of Development",
    domains: [
      { title: "Sensorial Intelligence", text: "Refines the senses through hands-on exploration and discovery.", icon: Fingerprint },
      { title: "Cognitive & Language", text: "Enhances communication, early literacy and logical thinking.", icon: BookOpen },
      { title: "Emotional & Life Skills", text: "Develops emotional regulation, empathy and confidence in daily life.", icon: Heart },
      { title: "Social & Value Based", text: "Encourages sharing, cooperation, respect and responsible behavior.", icon: Users },
      { title: "Creativity & Expression", text: "Encourages imagination, music, movement and artistic expression.", icon: Palette },
      { title: "Environmental & Cultural", text: "Builds awareness of nature, diversity and sustainable living.", icon: Trees },
    ],
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015743/stage-montessori-v2_k8fxtg.webp",
    alt: "A Montessori teacher watches as a young boy builds a pink tower beside a smiling girl",
    position: "object-center",
  },
  {
    id: "primary",
    tab: "CBSE Primary",
    classes: "Classes I to V",
    title: "CBSE Primary",
    tagline: "Strong foundation for a lifetime",
    paragraphs: [
      "Primary education is imparted through the Multiple Intelligence system of education, which includes the play way method and the activity method.",
    ],
    subjects: ["English", LANGUAGE_II, "Mathematics", "EVS", "IT", "Drawing", "Music", LANGUAGE_III, "Value Education", "Physical and Health Education", "Field Trips", "Projects", "Industrial Visit"],
    domainsTitle: "Areas of Development",
    domains: [
      { title: "Learning Excellence", text: "Behavioral learning outcomes with experiential activities.", icon: Award },
      { title: "Academic Development", text: "Building conceptual clarity in science and math.", icon: Binary },
      { title: "Emotional & Social", text: "Value-training in mindfulness and self-education.", icon: Heart },
      { title: "Innovation & Technology", text: "Digital tools, STEM exposure and project-based learning.", icon: Brain },
      { title: "Creativity & Wellness", text: "Art, music, dance, sports, yoga and health awareness.", icon: Sparkles },
      { title: "Environment & Expression", text: "Language enrichment, discussion, debate and public speaking.", icon: Compass },
    ],
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015745/stage-primary-v2_d5db8u.webp",
    alt: "A primary school girl looks up thoughtfully from her notebook in a bright classroom",
    position: "object-center",
  },
  {
    id: "upper-primary",
    tab: "CBSE Upper Primary",
    classes: "Classes VI to VIII",
    title: "CBSE Upper Primary",
    tagline: "Developing unique personality",
    paragraphs: ["Creative power, imagination and learning potential are at their best during this stage."],
    subjects: ["English", LANGUAGE_II, "Mathematics", "Physical Science (Physics and Chemistry)", "Biological Science", "Social Science", LANGUAGE_III, "IT", "Value Education and Life Skills", "Art Education", "Library", "Work Experience", "Field Trips", "Projects", "Industrial Visit"],
    domainsTitle: "Areas of Development",
    domains: [
      { title: "Critical Thinking & Problem Solving", text: "Encourages inquiry, math and real-world application.", icon: Brain },
      { title: "Academic Excellence", text: "Strengthening core subjects with advanced learning.", icon: GraduationCap },
      { title: "Leadership & Team Work", text: "Builds confidence, collaboration and effective communication.", icon: Users },
      { title: "Language & Life Fluency", text: "Language mastery and real-world communication.", icon: BookOpen },
      { title: "Skill & Development", text: "Life skills, digital literacy and personality grooming.", icon: Zap },
      { title: "Holistic Growth & Wellness", text: "Physical fitness, mental well-being and emotional balance.", icon: Activity },
    ],
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015747/stage-upper-primary-v2_ihf6sf.webp",
    alt: "Two upper primary students look up from an open textbook in class",
    position: "object-[40%_50%]",
  },
  {
    id: "secondary",
    tab: "CBSE Secondary",
    classes: "Classes IX & X",
    title: "CBSE Secondary Stage",
    tagline: "Creating individuality for a lifetime",
    paragraphs: [
      "A structured curriculum, really global in character, encompassing the syllabuses prescribed for each school in ICSE, CBSE, IGCSE and State Board.",
      "The examination results of Standard X are given special importance, and the approach in schooling is done with extra preparation to get the maximum scores in the Board Exams.",
    ],
    subjects: ["English Communicative", LANGUAGE_II, "Mathematics", "Science (Physics, Chemistry, Biology)", "Social Science (History, Civics, Geography, Disaster Management)", "Value Education", "Life Skills", "Physical and Health Education", "Art Education", "Library", "Field Trips", "Industrial Visits", "Projects", "Report Making"],
    semesters: ["First Semester: April to September", "Second Semester: October to March"],
    domainsTitle: "Beyond the Syllabus",
    domains: SENIOR_DOMAINS,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015746/stage-secondary-v2_b1hc7q.webp",
    alt: "Secondary students in ACHARIYA uniform study together from a textbook",
    position: "object-center",
  },
  {
    id: "higher-secondary",
    tab: "Higher Secondary",
    classes: "Classes XI & XII",
    title: "Higher Secondary Stage",
    tagline: "Gateway for achievers and history makers",
    paragraphs: [
      "The two years of Standard XI and XII are a gateway to higher education and admission in professional colleges. Students are prepared to face the XII board exam with confidence and comfort.",
      "The academic approach is done with extra coaching and special classes, aiming for maximum marks with distinction and state rank.",
    ],
    subjects: ["English", "Language II (Tamil / Hindi / French)", "Physics", "Chemistry", "Mathematics", "Computer Science", "Biology", "Economics", "Commerce", "Accountancy", "Business Studies", "Information Practice", "Technology (according to the choice of the student)"],
    domainsTitle: "Beyond the Syllabus",
    domains: SENIOR_DOMAINS,
    photo: "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796015742/stage-higher-secondary-v2_zwzhjt.webp",
    alt: "Two higher secondary students in ACHARIYA uniform look ahead outside the campus",
    position: "object-[10%_50%]",
  },
];

export const ICSE_STATS = ["Standard I to XII", "20 Students per Classroom", "Individual Attention"];

export const HPE_HUB = ["Fitness", "Movement", "Games", "Assessment", "Skills", "Strategies & Tactics", "Social Interactions"];

export const HPE_OBJECTIVES = [
  "Acquire a range of movement skills to participate in a variety of physical activities.",
  "Understand and apply movement concepts, principles and strategies in a range of physical activities.",
  "Demonstrate safe practices during physical and daily activities with respect to themselves, others and the environment.",
  "Display positive personal and social behaviour across different experiences.",
  "Acquire and maintain health-enhancing fitness through regular participation in physical activities.",
  "Enjoy and value the benefits of living a physically active and healthy life.",
];

export const HPE_OUTCOMES = [
  "Motor Skills and Movement Patterns: competency in many movement forms, applying movement concepts and principles to the learning and development of motor skills.",
  "Exhibits a physically active lifestyle.",
  "Achieves and maintains a health-enhancing level of physical fitness.",
  "Demonstrates responsible personal and social behaviour in physical activity settings.",
  "Demonstrates understanding and respect for differences among people in physical activity settings.",
  "Understands that physical activity provides opportunities for enjoyment, challenge, self-expression and social interaction.",
];

export const SPORTS = ["Athletics", "Badminton", "Basket Ball", "Foot Ball", "Gymnastics", "Hockey", "Handball", "Kabbadi", "Kho-Kho", "Lawn Tennis", "Martial Arts", "Skating", "Swimming", "Table Tennis", "Taekwondo", "Throw Ball", "Volley Ball"];

export const SPORTS_OBJECTIVES = [
  "To identify talented sportspersons, train them and render suitable assistance so they can participate successfully in National and International sports competitions.",
  "To promote physical fitness and to inculcate sports and health consciousness.",
  "To provide a healthy sporting habit among the students.",
  "Teaching new techniques and tactics in various sports.",
  "Organizing regular coaching and training sessions, and summer camps.",
  "Integrating sport psychology into the training and competition of individual players and teams.",
];

export const SPORTS_LEARNING = [
  "Helps students learn team work and coordination among diverse cultural and ethnic groups, infuses discipline and instills the value system in each individual.",
  "The value of time, precision and competitiveness are the major learning points, apart from communication, coordination and team work.",
  "Sports training focuses on reaching maximum efficiency in motor abilities and developing skills and fitness specifically connected to a certain sports discipline.",
  "Monitors and enhances performance with a scientific evaluation system.",
];

export const MUSIC_DANCE = ["Veena", "Miruthangam", "Tabla", "Guitar", "Keyboard", "Classical Dance Forms", "Western Dance"];

export const CLUBS = ["Einstein Science Club", "Kabirdas Hindi Club", "Da Vinci Club", "Creative Club", "Philately Club", "Memory Club", "Readers' Club", "Cultural Club", "Music Club", "Critic Club", "Quiz Club", "Yoga Club"];
