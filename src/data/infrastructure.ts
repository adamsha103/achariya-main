// Content for the Infrastructure & Facilities page, from pages 26 to 39 of the Achariya prospectus.

export type Photo = { src: string; alt: string; label?: string; note?: string; position?: string };

const img = (name: string) => `/images/infrastructure/${name}.webp`;

export const PILLARS = [
  "High impact on teaching and learning",
  "Instilling the subject knowledge in children",
  "Being the cause of psychosocial development, activating and awakening their inborn abilities",
];

export const JUMP_LINKS = [
  { label: "Our Campuses", href: "#campuses" },
  { label: "Think Rooms", href: "#think-rooms" },
  { label: "Enriching & ICT Labs", href: "#labs" },
  { label: "Auditorium", href: "#auditorium" },
  { label: "Centre of Excellence", href: "#centre-of-excellence" },
  { label: "Sports", href: "#sports-infrastructure" },
  { label: "Health & Safety", href: "#health-safety" },
  { label: "Transport", href: "#school-transport" },
  { label: "Residential", href: "#residential" },
];

export const PUDUCHERRY_CAMPUSES: Photo[] = [
  { src: img("asm-villianur"), label: "Achariya Siksha Mandir", note: "Villianur", alt: "Achariya Siksha Mandir campus at Villianur, with a long arched building and green lawn" },
  { src: img("aklavya-thengaitittu"), label: "Aklavya International School", note: "Thengaitittu", alt: "Aklavya International School building at Thengaitittu" },
  { src: img("sri-sampourna-villianur"), label: "Achariya Sri Sampourna Vidyalayam", note: "Villianur", alt: "Blue and yellow Achariya Sri Sampourna Vidyalayam building at Villianur" },
  { src: img("absm-thengaitittu"), label: "Achariya Bala Siksha Mandir", note: "Thengaitittu", alt: "Brick and white Achariya Bala Siksha Mandir building at Thengaitittu" },
];

export const OTHER_CAMPUSES: Photo[] = [
  { src: img("erode"), label: "Erode", alt: "Achariya Erode campus with its pink round entrance building" },
  { src: img("coimbatore-ettimadai"), label: "Coimbatore, Ettimadai", alt: "Achariya campus building at Ettimadai, Coimbatore" },
  { src: img("karaikal"), label: "Karaikal", alt: "Achariya Karaikal campus building" },
  { src: img("coimbatore"), label: "Coimbatore", alt: "Yellow Achariya Coimbatore campus building", position: "object-top" },
  { src: img("dharmapuri"), label: "Dharmapuri", alt: "Achariya Dharmapuri campus building" },
  { src: img("tirupur"), label: "Tirupur", alt: "Achariya Tirupur campus building" },
  { src: img("trichy"), label: "Trichy", alt: "Achariya Trichy campus building", position: "object-top" },
  { src: img("perundurai"), label: "Perundurai", alt: "Achariya Perundurai campus building behind a wide lawn" },
  { src: img("chennai"), label: "Chennai", alt: "Achariya Siksha Mandir campus in Chennai" },
  { src: img("chakra-pyramids"), label: "Our 7 Chakra Pyramids", alt: "A row of pyramid-roofed buildings with chakra symbols, on a green lawn" },
];

export const THINK_SKILLS = [
  { title: "Creative Thinking", text: "To be inventive, insightful and imaginative, to create new ideas, innovations, inventions and energy." },
  { title: "Systems Thinking", text: "To think about the wider context of a situation, to avoid unintended outcomes or consequences." },
  { title: "Critical Thinking", text: "To think analytically, identify biases, see flaws in logic, and ask intelligent questions to seek deeper understanding." },
  { title: "Prosocial Thinking", text: "To recognize oneself as a citizen of a larger community by considering others, developing effective communication and deep listening skills." },
  { title: "Emotionally Intelligent", text: "To be aware of one's internal dialogue and feelings, and to have empathy and compassion for self and others." },
  { title: "Scientific Thinking", text: "To think independently, acknowledge biases, be open minded, and seek evidence to support one's theories about reality." },
  { title: "Design Thinking", text: "To break things or ideas down to their essential structure, attend to both form and function, and develop the simplest possible solution under existing constraints." },
  { title: "Metacognitive", text: "To be aware of and understand one's own thinking processes." },
  { title: "Deep Understanding", text: "To go beyond memorization and recall of information to develop complex comprehension." },
];

export const THINK_PHOTOS: Photo[] = [
  { src: img("think-3"), alt: "An Achariya student thinking, in a Think Room filled with learning materials on red and yellow shelves" },
  { src: img("think-1"), alt: "Learning materials arranged on red and yellow Think Room shelves" },
  { src: img("think-2"), alt: "A curved red and yellow shelf of Think Room learning materials" },
];

export const ENRICHING_LAB: Photo[] = [
  { src: img("enrich-2"), alt: "Young students in the Enriching Lab holding up the craft shapes they made" },
  { src: img("enrich-1"), alt: "A Match the Alphabets learning board in the Enriching Lab" },
  { src: img("enrich-3"), alt: "A teacher and a young student working with learning cards on the floor" },
  { src: img("enrich-4"), alt: "A young student building with wooden blocks" },
  { src: img("enrich-5"), alt: "Five young students smiling and holding shapes they made" },
];

export const ICT_LAB: Photo[] = [
  { src: img("ict-1"), alt: "Learners working at rows of computers in the ICT Lab" },
  { src: img("ict-2"), alt: "Achariya staff standing together in the ICT Lab, giving a thumbs up" },
  { src: img("ict-3"), alt: "Learners at computers with a teacher beside them" },
  { src: img("ict-4"), alt: "A learner working at an all-in-one computer" },
  { src: img("ict-5"), alt: "Students watching a presentation on a large screen" },
];

export const AUDITORIUM: Photo[] = [
  { src: img("auditorium-1"), alt: "Hundreds of Aklavya International School students gathered on the auditorium steps" },
  { src: img("auditorium-2"), alt: "Young students gathered in front of the auditorium entrance" },
  { src: img("auditorium-3"), alt: "Students performing on stage at a Citation Day celebration" },
  { src: img("auditorium-4"), alt: "The auditorium stage set for the Achariya World Record 2020 event" },
  { src: img("auditorium-5"), alt: "Students and parents seated in rows inside the auditorium" },
];

export const CENTRE_OF_EXCELLENCE: Photo[] = [
  { src: img("excellence-1"), alt: "A wood-floored Centre of Excellence room with a large screen and red floor cushions" },
  { src: img("excellence-2"), alt: "An eye-testing machine and chair at the Centre of Excellence" },
  { src: img("excellence-3"), alt: "The WOW Academy reception at the Centre of Excellence" },
];

export const SPORTS_FACILITIES: Photo[] = [
  { src: img("hockey"), label: "Hockey", alt: "A green hockey turf with a goal" },
  { src: img("football"), label: "Football", alt: "A football field with goalposts" },
  { src: img("tennis"), label: "Tennis", alt: "A blue tennis court" },
  { src: img("kabaddi"), label: "Kabaddi", alt: "A marked outdoor kabaddi court" },
  { src: img("kho-kho"), label: "Kho-Kho", alt: "Students playing on a kho-kho court" },
  { src: img("basketball"), label: "Basketball", alt: "Blue outdoor basketball courts" },
  { src: img("volleyball"), label: "Volleyball", alt: "An outdoor volleyball court with a net" },
  { src: img("badminton"), label: "Badminton", alt: "A green outdoor badminton court" },
];

export const HEALTH_PHOTO: Photo = { src: img("health-centre"), alt: "Beds with blue curtains in the Achariya Health Centre" };

export const HEALTH_TEXT = [
  "Achariya has a dedicated Health Centre, run by a professional team of healthcare professionals. The Health Centre provides round the clock care to our students.",
  "The Health Centre is equipped to deal with many of the ailments and minor injuries that are part and parcel of school life.",
  "On the rare occasions when admission to the hospital is required, we have worked in collaboration with a local PHC and a multi-speciality hospital, in cases where further treatment is required.",
];

export const HEALTH_EQUIPMENT = ["Oxygen Concentrators", "Non-Invasive Ventilator", "Electrocardiogram (ECG)", "Multi-Parameter Monitor", "Automated External Defibrillators (AEDs)"];

export const CAFETERIA_PHOTOS: Photo[] = [
  { src: img("cafeteria-1"), alt: "The school cafeteria with colourful wall art and wooden seating" },
  { src: img("cafeteria-2"), alt: "A wooden table with round stools in the school cafeteria" },
];

export const SECURITY = [
  {
    title: "Security Guards",
    intro: "Security guards at the school maintain the safety and peacefulness of the school's environment, and are responsible for:",
    items: ["Patrol on campus", "Guidance for parents", "Responding to emergencies"],
    photo: { src: img("security-guard"), alt: "A school security guard guiding a parent on a motorbike" },
  },
  {
    title: "CCTV Surveillance",
    intro: "All campuses are installed with an adequate quantity of CCTV cameras:",
    items: ["To monitor and keep track of activities taking place in school premises", "To identify and capture any intruders or offenders", "Monitoring strangers"],
    photo: { src: img("cctv"), alt: "A CCTV camera mounted on a school campus" },
  },
];

export const TRANSPORT_TEXT =
  "We provide a safe and secured bus facility to pick up and drop all our students at notified timings and boarding points. We have our own fleet of 100 buses, designed as per the government norms and manned by trained and skilled drivers, with well-trained bus attendants to take care of children. All our school transportation is equipped with a GPS system and other facilities laid down by Government norms and the RTO department.";

export const TRANSPORT_POINTS = [
  "School buses are spacious, with the required capacity to accommodate students.",
  "Every bus has a teacher to ensure proper discipline and safety of students.",
  "School bus drivers are responsible for picking up and dropping the children at their respective stops within an hour of the school starting and getting over.",
  "For additional safety of our students, a speed governor is installed in buses, with the speed limit set at 40 km/hr.",
  "Each bus is equipped with a First-Aid Kit, a fire extinguisher and two emergency exits.",
];

export const TRANSPORT_PHOTOS: Photo[] = [
  { src: img("bus-1"), alt: "A long line of yellow Achariya school buses on a paved campus road" },
  { src: img("bus-2"), alt: "The Achariya bus fleet parked in rows with the transport team in front" },
  { src: img("bus-3"), alt: "Yellow Achariya school buses parked on campus" },
];

export const HOSTEL_PHOTOS: Photo[] = [
  { src: img("hostel-1"), alt: "A four-floor Achariya hostel building around a central courtyard with a sports court" },
  { src: img("hostel-2"), alt: "A hostel room with a bed, wardrobe and chair" },
  { src: img("hostel-3"), alt: "A bright hostel dormitory with bunk beds" },
  { src: img("hostel-4"), alt: "Hostel building corridors, seen from the courtyard" },
  { src: img("hostel-5"), alt: "A long white hostel building with balconies" },
];

export const RESIDENTIAL_FACILITIES: Photo[] = [
  { src: img("gym"), label: "Gym", alt: "A gym with weight training machines" },
  { src: img("indoor-games"), label: "Indoor Activities", alt: "A games room with table tennis and carrom", position: "object-bottom" },
  { src: img("chess-room"), label: "Chess", alt: "Chess tables with orange chairs in the games room" },
  { src: img("tv-room"), label: "TV Room", alt: "A TV room with leather sofas" },
  { src: img("outdoor"), label: "Outdoor Activities", alt: "A goal on a green outdoor field" },
];

export const RESIDENTIAL_MORE = ["RO Water", "Study Hall", "Neat and Clean Laundry"];
