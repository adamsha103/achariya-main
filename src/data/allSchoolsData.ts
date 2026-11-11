// All ACHARIYA campuses: used by the map, campus finder and enquiry forms.
// Schools come from the branch list supplied by ACHARIYA; colleges match collegesData.
// lat/lng are locality or pincode positions, except the Villianur campus, which is exact. Campuses
// that share an address are nudged slightly apart so that every pin can be clicked.

type CampusInput = {
  code: string;
  name: string;
  area: string;
  city: string;
  district: string;
  state: string;
  lat: number;
  lng: number;
  address: string;
  phones: string[];
  emails: string[];
  classes?: string;
  board?: string;
  type?: "school" | "college";
};

const PY = { city: "Puducherry", district: "Puducherry", state: "Puducherry" };
const CH = { city: "Chennai", district: "Chennai", state: "Tamil Nadu" };
const TN = (city: string, district = city) => ({ city, district, state: "Tamil Nadu" });

const CAMPUSES: CampusInput[] = [
  // Puducherry
  { code: "ASM-VILLIANUR", name: "ASM Villianur", area: "Villianur", ...PY, lat: 11.9022, lng: 79.7517, address: "Bahour Road, Villianur, Uruvaiyar, Puducherry – 605010", phones: ["9994805681"], emails: ["asmhead@achariya.org"], classes: "Montessori – Class 12" },
  { code: "ASM-VILLIANUR-HSC", name: "ASM Villianur (Classes 11–12)", area: "Villianur", ...PY, lat: 11.903, lng: 79.7525, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9442255275"], emails: ["asmresidentialprincipal@achariya.org", "asmhsc.office@achariya.org"], classes: "Classes 11 – 12", board: "State Board" },
  { code: "ASM-MOOLAKULAM", name: "ASM Moolakulam", area: "Moolakulam", ...PY, lat: 11.9307, lng: 79.7839, address: "103/1, Adhikesavan Nagar, Oulgaret Commune, Moolakulam, Puducherry – 605010", phones: ["9487256009", "8637466926"], emails: ["asm.mkm@achariya.org", "asm.mkmoffice@achariya.org"] },
  { code: "ASM-MUTHARAYAPALAYAM", name: "ASM Mutharayapalayam", area: "Mutharayapalayam", ...PY, lat: 11.9368, lng: 79.7862, address: "No. 186/2C, Muthu Nagar, Mutharaiyarpalayam, Puducherry – 605009", phones: ["9344497455"], emails: ["asmmp@achariya.org"] },
  { code: "ASM-THAVALAKUPPAM", name: "ASM Thavalakuppam", area: "Thavalakuppam", ...PY, lat: 11.8613, lng: 79.7922, address: "A84/2, Nallavadu Road, Thavalakuppam, Puducherry – 605007", phones: ["9445445641"], emails: ["ep.tvk@achariya.org", "asm.tvm@achariya.org", "asm.tvmoffice@achariya.org"] },
  { code: "ABSM-THENGAITHITTU", name: "ABSM Thengaithittu", area: "Thengaithittu", ...PY, lat: 11.9145, lng: 79.8153, address: "Fishing Harbour Road, Thengaithittu, Puducherry – 605004", phones: ["9025790258", "9442266597"], emails: ["absmtt@achariya.org", "absmtt.office@achariya.org"] },
  { code: "ABSM-BLOSSOM", name: "ABSM Blossom, Venkata Nagar", area: "Venkata Nagar", ...PY, lat: 11.9399, lng: 79.8228, address: "No. 16, Vallalar Salai, 45 Feet Road, Venkata Nagar, Puducherry – 605011", phones: ["9025224889"], emails: ["absmvn@achariya.org"] },
  { code: "ABSM-MUTHIALPET", name: "ABSM Muthialpet", area: "Muthialpet", ...PY, lat: 11.9518, lng: 79.8344, address: "No. 36, Solai Nagar Street, Muthialpet, Puducherry – 605003", phones: ["8300649414"], emails: ["absm.mlp@achariya.org"] },
  { code: "ABSM-GORIMEDU", name: "ABSM Gorimedu", area: "Gorimedu", ...PY, lat: 11.9535, lng: 79.7936, address: "39, Priyadharshini Nagar, Poothurai Main Road, Gorimedu, Puducherry – 605006", phones: ["9442244189"], emails: ["absmgm@achariya.org"] },
  { code: "ABSM-KALAPET", name: "ABSM Kalapet", area: "Kalapet", ...PY, lat: 12.0264, lng: 79.8552, address: "Mettu Street, opposite Sacred Heart Convent Church, Chinna Kalapet, Puducherry – 605014", phones: ["9344497460"], emails: ["absmkp@achariya.org"] },
  { code: "ABSM-LAWSPET", name: "ABSM Lawspet", area: "Lawspet", ...PY, lat: 11.9546, lng: 79.8119, address: "Plot No. 1, 2, 3, R.S. No. 126/2, 4th Main Road, 4th Cross, Mahaveer Nagar, Lawspet, Puducherry – 605008", phones: ["9489514685"], emails: ["absmlp@achariya.org"] },
  { code: "SSV-VILLIANUR", name: "SSV Villianur", area: "Villianur", ...PY, lat: 11.9012, lng: 79.7528, address: "Sri Sampourna Vidyalayam Hr. Sec. School, ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9442266536", "8300316366"], emails: ["smphead@achariya.org", "ssvoffice@achariya.org"], classes: "Pre-Montessori – Class 10" },
  { code: "SSV-VILLIANUR-HSC", name: "SSV Villianur (Classes 11–12)", area: "Villianur", ...PY, lat: 11.9006, lng: 79.752, address: "Sri Sampourna Vidyalayam Hr. Sec. School, ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["7708009081", "9442255275"], emails: ["asmresidentialprincipal@achariya.org", "asmhsc.office@achariya.org"], classes: "Classes 11 – 12" },
  { code: "AKLAVYA-REDDIARPALAYAM", name: "Aklavya International, Reddiarpalayam", area: "Reddiarpalayam", ...PY, lat: 11.9289, lng: 79.795, address: "56, Anthoniar Koil Street, Reddiarpalayam, Puducherry – 605010", phones: ["9344497461"], emails: ["rp.aklavya@achariya.org"] },
  { code: "AKLAVYA-THENGAITHITTU", name: "Aklavya International, Thengaithittu", area: "Thengaithittu", ...PY, lat: 11.915, lng: 79.816, address: "Fishing Harbour Road, Thengaithittu, Puducherry – 605004", phones: ["04132280567", "9442266374"], emails: ["ep.aklavya@achariya.org"], board: "ICSE" },
  { code: "AKLAVYA-ANUGRAHA", name: "Aklavya International, Anugraha", area: "Periyakattupalayam", ...PY, lat: 11.8519, lng: 79.7958, address: "9th Cross, Prathana Complex, Anugraha Satellite Township, Periyakattupalayam, Cuddalore District – 605007", phones: ["9442244178", "9442266374"], emails: ["aklavya.anugraha@achariya.org"] },

  // Karaikal
  { code: "ASM-KARAIKAL", name: "ASM Karaikal", area: "Keezhakasakudy", city: "Karaikal", district: "Karaikal", state: "Puducherry", lat: 10.9382, lng: 79.8396, address: "No. 14, Main Road, near Indian Oil petrol bunk, Keezhakasakudy, Karaikal – 609605", phones: ["9442255369", "9677399322"], emails: ["principal.kkl@achariya.org", "asm.kkl@achariya.org"] },

  // Chennai
  { code: "ASM-ALAPAKKAM", name: "ASM Alapakkam", area: "Alapakkam", ...CH, lat: 13.0499, lng: 80.1654, address: "#329, 20th Street, Ashtalakshmi Nagar, Alapakkam, Chennai – 600116", phones: ["9345917288", "9486732991"], emails: ["asmprincipal.ch@achariya.org", "asm.chennai@achariya.org"] },
  { code: "ABSM-NOLAMBUR", name: "ABSM Nolambur", area: "Nolambur", ...CH, lat: 13.0747, lng: 80.1682, address: "No. 57, 3rd Avenue, Sakthi Nagar, Nolambur, Chennai – 600095", phones: ["9345917296"], emails: ["absmnolambur.ch@achariya.org"] },
  { code: "ABSM-MADURAVOYAL", name: "ABSM Maduravoyal", area: "Maduravoyal", ...CH, lat: 13.0623, lng: 80.1664, address: "No. 119, 6th Cross Street, Pallavan Nagar, Maduravoyal, Chennai – 600095", phones: ["9442255346"], emails: ["absmmaduravoyal.ch@achariya.org"] },
  { code: "ABSM-ALAPAKKAM", name: "ABSM Alapakkam", area: "Alapakkam", ...CH, lat: 13.0505, lng: 80.166, address: "No. 337, 11th Street, Ashtalakshmi Nagar, Alapakkam, Chennai – 600116", phones: ["9442386430"], emails: ["absmporur.ch@achariya.org"] },
  { code: "ABSM-VIRUGAMBAKKAM", name: "ABSM Virugambakkam", area: "Virugambakkam", ...CH, lat: 13.0571, lng: 80.2022, address: "22, Kamaraj Street, Gandhi Nagar, Dasarathapuram, Saligramam, Chennai – 600093", phones: ["9487526009"], emails: ["absmvirugambakkam.ch@achariya.org"] },
  { code: "ABSM-THIRUNAGAR", name: "ABSM Thirunagar", area: "Thirunagar", ...CH, lat: 13.0401, lng: 80.185, address: "No. 12/22, Thirunagar Main Road, Valasaravakkam, Chennai – 600087", phones: ["9445445649"], emails: ["absmthirunagar.ch@achariya.org"] },
  { code: "ABSM-SALIGRAMAM", name: "ABSM Saligramam", area: "Saligramam", ...CH, lat: 13.057, lng: 80.2037, address: "No. 2, 4th Street, Kamaraj Nagar, Satya Garden, Saligramam, Chennai – 600093", phones: ["9360293687"], emails: ["absmsaligramam.ch@achariya.org"] },
  { code: "ABSM-RK-NAGAR", name: "ABSM RK Nagar", area: "RK Nagar", ...CH, lat: 13.0443, lng: 80.188, address: "No. 29, Chintamani Vinayagar Koil Street, RK Nagar, Alwarthirunagar, Valasaravakkam, Chennai – 600087", phones: ["9487676009"], emails: ["absmrknagar.ch@achariya.org"] },
  { code: "ABSM-PADMANABHA-NAGAR", name: "ABSM Padmanabha Nagar", area: "Padmanabha Nagar", ...CH, lat: 13.0046, lng: 80.2587, address: "No. 5, 5th Street, Padmanabha Nagar, Adyar, Chennai – 600020", phones: ["9487626009"], emails: ["absmpadmanabanagar.ch@achariya.org"] },
  { code: "ABSM-ADYAR", name: "ABSM Adyar", area: "Adyar", ...CH, lat: 12.9988, lng: 80.2599, address: "No. 32/33, 1st Avenue, opposite Khivraj Showroom, Shastri Nagar, Adyar, Chennai – 600020", phones: ["9488206009"], emails: ["absmadyar.ch@achariya.org"] },
  { code: "ABSM-KK-NAGAR", name: "ABSM KK Nagar", area: "KK Nagar", ...CH, lat: 13.0386, lng: 80.2052, address: "556, 4th Sector, 14th Street, KK Nagar, Chennai – 600078", phones: ["9486546009"], emails: ["absmkknagar.ch@achariya.org"] },
  { code: "ABSM-VALASARAVAKKAM", name: "ABSM Valasaravakkam", area: "Valasaravakkam", ...CH, lat: 13.043, lng: 80.1752, address: "No. 156, Ramanujam Salai, Karumari Amman Nagar, Valasaravakkam, Chennai – 600087", phones: ["9486976009"], emails: ["absmvalasaravakkam.ch@achariya.org"] },

  // Tamil Nadu
  { code: "ASM-VILLUPURAM", name: "ASM Villupuram", area: "Salamedu", ...TN("Villupuram"), lat: 11.9391, lng: 79.4926, address: "No. 66/4, KK Road, Muthuvel Layout, Villupuram, Tamil Nadu – 605602", phones: ["9442266584", "9442266217"], emails: ["asm.vpm@achariya.org", "asmvp.office@achariya.org"] },
  { code: "ABSM-TINDIVANAM", name: "ABSM Tindivanam", area: "Kaveripakkam", ...TN("Tindivanam"), lat: 12.2262, lng: 79.6515, address: "No. 24/13, Setan Kuttai Street, Kaveripakkam, Chennai NH Road, Tindivanam – 604001", phones: ["9566360345", "8300645414"], emails: ["absm.tindivanam@achariya.org", "absm.tdmoffice@achariya.org"] },
  { code: "ASM-TRICHY", name: "ASM Trichy", area: "K. Sathanur", ...TN("Trichy"), lat: 10.7695, lng: 78.6851, address: "No. 88 C/2, KK Nagar, K. Sathanur, Trichy – 620021", phones: ["9345916966", "9361189304"], emails: ["principal.trichy@achariya.org", "asmtrichy.office@achariya.org"] },
  { code: "ABSM-TRICHY", name: "ABSM Trichy", area: "Thillai Nagar", ...TN("Trichy"), lat: 10.8222, lng: 78.6834, address: "No. C5, 11th Cross, Thillai Nagar West, Trichy – 620018", phones: ["9363494747", "9894111194"], emails: ["absm.trichy@achariya.org"] },
  { code: "AIIS-ERODE", name: "ACHARIYA Indu International School", area: "Kathirampatti", ...TN("Erode"), lat: 11.3361, lng: 77.6552, address: "Vannankattu Valasu, Kathirampatti (PO), Perundurai Road, Erode – 638107", phones: ["8525000333", "8525000000"], emails: ["principal.aiis@achariya.org"], board: "CBSE" },
  { code: "ASM-ERODE", name: "ASM Erode", area: "Erode", ...TN("Erode"), lat: 11.3369, lng: 77.7087, address: "No. 530, Kuppanna Street, Erode – 638011", phones: ["9361189299"], emails: ["asm.efc@achariya.org"] },
  { code: "ASM-PERUNDURAI", name: "ASM Perundurai", area: "Perundurai", ...TN("Perundurai", "Erode"), lat: 11.2812, lng: 77.5896, address: "165, KEVI Campus, Agrahara Street, Perundurai, Erode – 638052", phones: ["9361189311"], emails: ["asm.epc@achariya.org"] },
  { code: "AWGI-ETTIMADAI", name: "ACHARIYA Western Ghats International School", area: "Ettimadai", ...TN("Coimbatore"), lat: 10.8985, lng: 76.896, address: "3G Road, Punga Gundan Pudur, Ettimadai, Coimbatore – 641112", phones: ["7373070007", "9524170707"], emails: ["principal.awgi@achariya.org"], board: "CBSE" },

  // Colleges
  { code: "AASC", name: "ACHARIYA Arts and Science College (AASC)", area: "Villianur", ...PY, lat: 11.9019, lng: 79.7541, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9442244168", "9442255861"], emails: ["info@achariya.ac.in"], type: "college" },
  { code: "ACET", name: "ACHARIYA College of Engineering and Technology (ACET)", area: "Villianur", ...PY, lat: 11.9032, lng: 79.7545, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9442244168", "9442255861"], emails: ["acethead@achariya.org"], type: "college" },
  { code: "ASTHM", name: "ACHARIYA School of Tourism and Hotel Management (ASTHM)", area: "Ousteri", ...PY, lat: 11.9122, lng: 79.7595, address: "Vazhudavoor Road, Ousteri, Pathukannu, Puducherry – 605110", phones: ["9442277028"], emails: ["admissions@asthm.edu.in"], type: "college" },
];

export const allSchoolsData = CAMPUSES.map(({ code, area, address, type = "school", board = "", classes = "", ...campus }, i) => ({
  ...campus,
  id: i + 1,
  schoolCode: code,
  schoolName: campus.name,
  shortName: campus.name,
  board,
  classes,
  website: "",
  type,
  fullAddress: address,
  address: { line2: area },
}));
