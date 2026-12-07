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
  mcbBranchId?: number;
};

const PY = { city: "Puducherry", district: "Puducherry", state: "Puducherry" };
const CH = { city: "Chennai", district: "Chennai", state: "Tamil Nadu" };
const TN = (city: string, district = city) => ({ city, district, state: "Tamil Nadu" });

const CAMPUSES: CampusInput[] = [
  // Puducherry: ACHARIYA Siksha Mandir
  { code: "ASM-VILLIANUR", name: "ASM Villianur (Classes 1–8)", area: "Villianur", ...PY, lat: 11.9022, lng: 79.7517, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9994413058"], emails: ["asmlead@achariya.org"], classes: "Classes 1 – 8", board: "CBSE", mcbBranchId: 57 },
  { code: "ASM-VILLIANUR-HSC", name: "ASM Villianur (Classes 9–12)", area: "Villianur", ...PY, lat: 11.903, lng: 79.7525, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9488376009"], emails: ["asmhead@achariya.org"], classes: "Classes 9 – 12", board: "CBSE", mcbBranchId: 57 },
  { code: "ASM-VILLIANUR-PP", name: "ASM Villianur (Pre-Primary)", area: "Villianur", ...PY, lat: 11.9015, lng: 79.751, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9600442055"], emails: ["asmvlpp@achariya.org"], classes: "Pre-Primary", board: "CBSE", mcbBranchId: 57 },
  { code: "ASM-MOOLAKULAM", name: "ASM Moolakulam", area: "Moolakulam", ...PY, lat: 11.9307, lng: 79.7839, address: "103/1, Adhikesavan Nagar, Moolakulam, Oulgaret Commune, Puducherry – 605010", phones: ["9487256009", "8637466926"], emails: ["asm.mkm@achariya.org", "asm.mkmoffice@achariya.org"], board: "CBSE", mcbBranchId: 47 },
  { code: "ASM-THAVALAKUPPAM", name: "ASM Thavalakuppam", area: "Thavalakuppam", ...PY, lat: 11.8603, lng: 79.8011, address: "84/2, Nallavadu Road, Thavalakuppam, Puducherry – 605007", phones: ["9445445641"], emails: ["asm.tvm@achariya.org", "asm.tvmoffice@achariya.org"], board: "CBSE", mcbBranchId: 49 },

  // Puducherry: ACHARIYA Bala Siksha Mandir
  { code: "ABSM-THENGAITHITTU", name: "ABSM Thengaithittu (Classes 1–8)", area: "Thengaithittu", ...PY, lat: 11.9145, lng: 79.8153, address: "Fishing Harbour Road, Thengaithittu, Puducherry – 605004", phones: ["9442266597"], emails: ["absmtt@achariya.org", "absmtt.office@achariya.org"], classes: "Classes 1 – 8", board: "CBSE", mcbBranchId: 45 },
  { code: "ABSM-THENGAITHITTU-HSC", name: "ABSM Thengaithittu (Classes 9–12)", area: "Thengaithittu", ...PY, lat: 11.9139, lng: 79.8147, address: "Fishing Harbour Road, Thengaithittu, Puducherry – 605004", phones: ["9944454896"], emails: ["absmttlead@achariya.org"], classes: "Classes 9 – 12", board: "CBSE", mcbBranchId: 45 },
  { code: "ABSM-THENGAITHITTU-PP", name: "ABSM Thengaithittu (Pre-Primary)", area: "Thengaithittu", ...PY, lat: 11.9151, lng: 79.8147, address: "Fishing Harbour Road, Thengaithittu, Puducherry – 605004", phones: ["8925973132"], emails: ["absmpphead@achariya.org"], classes: "Pre-Primary", board: "CBSE", mcbBranchId: 54 },
  { code: "ABSM-BLOSSOM", name: "ABSM Venkata Nagar", area: "Venkata Nagar", ...PY, lat: 11.9413, lng: 79.8246, address: "No. 16, Vallalar Salai, 45 Feet Road, Venkata Nagar, Puducherry – 605011", phones: ["9025224889"], emails: ["absmvn@achariya.org"], board: "CBSE", mcbBranchId: 53 },
  { code: "ABSM-MUTHIALPET", name: "ABSM Muthialpet", area: "Muthialpet", ...PY, lat: 11.9535, lng: 79.8335, address: "No. 10, Seikizhar Street, Vishwanathan Nagar, Muthialpet, Puducherry – 605003", phones: ["9500117358"], emails: ["absm.muthialpet@achariya.org"], board: "CBSE", mcbBranchId: 41 },
  { code: "ABSM-SVP", name: "ABSM SV Patel Salai", area: "SV Patel Salai", ...PY, lat: 11.95, lng: 79.832, address: "SV Patel Salai, Puducherry", phones: ["8300649414"], emails: ["absm.mlp@achariya.org"], board: "CBSE", mcbBranchId: 64 },
  { code: "ABSM-GORIMEDU", name: "ABSM Gorimedu", area: "Gorimedu", ...PY, lat: 11.9535, lng: 79.7936, address: "No. 39, Poothurai Main Road, Priyadharshini Nagar, Gorimedu, Puducherry – 605006", phones: ["9442244189"], emails: ["absmgm@achariya.org"], board: "CBSE", mcbBranchId: 42 },
  { code: "ABSM-KALAPET", name: "ABSM Kalapet", area: "Kalapet", ...PY, lat: 12.0264, lng: 79.8552, address: "No. 81, Mettu Street, opposite Sacred Heart Convent Church, Chinna Kalapet, Puducherry – 605014", phones: ["9344497460"], emails: ["absmkp@achariya.org"], board: "CBSE", mcbBranchId: 43 },
  { code: "ABSM-LAWSPET", name: "ABSM Lawspet", area: "Lawspet", ...PY, lat: 11.9546, lng: 79.8119, address: "No. 4, 4th Cross, Mahaveer Nagar, Lawspet, Puducherry – 605008", phones: ["9489514685"], emails: ["absmlp@achariya.org"], board: "CBSE", mcbBranchId: 44 },

  // Puducherry: ACHARIYA Sri Sampourna Vidyalayam
  { code: "SSV-VILLIANUR", name: "SSV Villianur", area: "Villianur", ...PY, lat: 11.9012, lng: 79.7528, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["8300316366", "9442266536"], emails: ["smphead@achariya.org", "ssvoffice@achariya.org"], board: "State Board", mcbBranchId: 56 },
  { code: "SSV-VILLIANUR-PP", name: "SSV Villianur (Pre-Primary)", area: "Villianur", ...PY, lat: 11.9006, lng: 79.752, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9500115558"], emails: ["ssv.pp@achariya.org"], classes: "Pre-Primary", board: "State Board", mcbBranchId: 56 },
  { code: "SSV-KORKADU-HSC", name: "SSV Higher Secondary, Korkadu", area: "Korkadu", ...PY, lat: 11.8804, lng: 79.747, address: "No. 47, R.S. No. 91/2, Ellaiamman Koil Street, Korkadu Village, Bahour Commune, Puducherry – 605110", phones: ["9442255275"], emails: ["asmresidentialprincipal@achariya.org", "asmhsc.office@achariya.org"], classes: "Higher Secondary", board: "State Board", mcbBranchId: 62 },

  // Puducherry: Aklavya International School
  { code: "AKLAVYA-THENGAITHITTU", name: "Aklavya International, Thengaithittu", area: "Thengaithittu", ...PY, lat: 11.9157, lng: 79.816, address: "Fishing Harbour Road, Thengaithittu, Puducherry – 605004", phones: ["9489514680", "04132280567"], emails: ["aklavya@achariya.org"], board: "ICSE / ISC", mcbBranchId: 51 },
  { code: "AKLAVYA-BALAJI-NAGAR", name: "Aklavya International, Balaji Nagar", area: "New Saram", ...PY, lat: 11.9411, lng: 79.8143, address: "Plot 14 & 15, Balaji Nagar Main Road, New Saram, Puducherry – 605013", phones: ["9944454827"], emails: ["aklavya.bn@achariya.org"], board: "ICSE / ISC", mcbBranchId: 66 },
  { code: "AKLAVYA-REDDIARPALAYAM", name: "Aklavya International, Reddiarpalayam", area: "Reddiarpalayam", ...PY, lat: 11.9289, lng: 79.795, address: "56, Anthoniar Koil Street, Reddiarpalayam, Puducherry – 605010", phones: ["9344497461"], emails: ["rp.aklavya@achariya.org"], board: "ICSE / ISC", mcbBranchId: 52 },
  { code: "AKLAVYA-ANUGRAHA", name: "Aklavya International, Anugraha", area: "Periyakattupalayam", ...PY, lat: 11.8519, lng: 79.7958, address: "9th Cross, Prathana Complex, Anugraha Satellite Township, Periyakattupalayam, Cuddalore District – 605007", phones: ["9442244178"], emails: ["aklavya.anugraha@achariya.org"], board: "ICSE / ISC", mcbBranchId: 55 },

  // Karaikal
  { code: "ASM-KARAIKAL", name: "ASM Karaikal", area: "Keezhakasakudy", city: "Karaikal", district: "Karaikal", state: "Puducherry", lat: 10.9382, lng: 79.8396, address: "T.S. No. 19/1, 22 & 38, Keezhakasakudy Revenue Village, Karaikal – 609609", phones: ["9442255369", "9677399322"], emails: ["principal.kkl@achariya.org", "asm.kkl@achariya.org"], board: "CBSE", mcbBranchId: 46 },

  // Chennai
  { code: "ASM-ALAPAKKAM", name: "ASM Alapakkam", area: "Alapakkam", ...CH, lat: 13.0499, lng: 80.1654, address: "393/3, Door No. 329, 20th Street, Ashtalakshmi Nagar, Alapakkam, Chennai – 600116", phones: ["9486732991", "9345917288"], emails: ["asmprincipal.ch@achariya.org", "asm.chennai@achariya.org"], board: "CBSE", mcbBranchId: 32 },
  { code: "ABSM-NOLAMBUR", name: "ABSM Nolambur", area: "Nolambur", ...CH, lat: 13.0747, lng: 80.1682, address: "No. 57, 3rd Avenue, Sakthi Nagar, Nolambur, Chennai – 600095", phones: ["9345917296"], emails: ["absmnolambur.ch@achariya.org"], board: "CBSE", mcbBranchId: 31 },
  { code: "ABSM-MADURAVOYAL", name: "ABSM Maduravoyal", area: "Maduravoyal", ...CH, lat: 13.0623, lng: 80.1664, address: "No. 119, 6th Street, Pallavan Nagar, Maduravoyal, Chennai – 600095", phones: ["9442255346"], emails: ["absmmaduravoyal.ch@achariya.org"], board: "CBSE", mcbBranchId: 30 },
  { code: "ABSM-ALAPAKKAM", name: "ABSM Alapakkam", area: "Alapakkam", ...CH, lat: 13.0505, lng: 80.166, address: "No. 333, 11th Street, Ashtalakshmi Nagar, Alapakkam, Chennai – 600116", phones: ["9442386430"], emails: ["absmporur.ch@achariya.org"], board: "CBSE", mcbBranchId: 29 },
  { code: "ABSM-VIRUGAMBAKKAM", name: "ABSM Virugambakkam", area: "Virugambakkam", ...CH, lat: 13.0571, lng: 80.2022, address: "No. 21, Kamaraj Street, Gandhi Nagar, Dasarathapuram, Saligramam, Chennai – 600093", phones: ["9487526009"], emails: ["absmvirugambakkam.ch@achariya.org"], board: "CBSE", mcbBranchId: 27 },
  { code: "ABSM-THIRUNAGAR", name: "ABSM Thirunagar", area: "Thirunagar", ...CH, lat: 13.0401, lng: 80.185, address: "No. 12/22, Thirunagar Main Road, Valasaravakkam, Chennai – 600087", phones: ["9445445649"], emails: ["absmthirunagar.ch@achariya.org"], board: "CBSE", mcbBranchId: 26 },
  { code: "ABSM-SALIGRAMAM", name: "ABSM Saligramam", area: "Saligramam", ...CH, lat: 13.057, lng: 80.2037, address: "No. 2, 4th Street, Kamaraj Nagar, Sathya Garden, Saligramam, Chennai – 600093", phones: ["9360293687"], emails: ["absmsaligramam.ch@achariya.org"], board: "CBSE", mcbBranchId: 25 },
  { code: "ABSM-RK-NAGAR", name: "ABSM RK Nagar", area: "RK Nagar", ...CH, lat: 13.0443, lng: 80.188, address: "No. 29, Chintamani Vinayagar Koil Street, Ramakrishna Nagar, Valasaravakkam, Chennai – 600087", phones: ["9487676009"], emails: ["absmrknagar.ch@achariya.org"], board: "CBSE", mcbBranchId: 24 },
  { code: "ABSM-PADMANABHA-NAGAR", name: "ABSM Padmanabha Nagar", area: "Padmanabha Nagar", ...CH, lat: 13.0046, lng: 80.2587, address: "No. 20, 5th Street, Padmanabha Nagar, Adyar, Chennai – 600020", phones: ["9487626009"], emails: ["absmpadmanabanagar.ch@achariya.org"], board: "CBSE", mcbBranchId: 23 },
  { code: "ABSM-ADYAR", name: "ABSM Adyar", area: "Adyar", ...CH, lat: 12.9988, lng: 80.2599, address: "No. 32, 1st Avenue, Shastri Nagar, Adyar, Chennai – 600020", phones: ["9488206009"], emails: ["absmadyar.ch@achariya.org"], board: "CBSE", mcbBranchId: 21 },
  { code: "ABSM-KK-NAGAR", name: "ABSM KK Nagar", area: "KK Nagar", ...CH, lat: 13.0386, lng: 80.2052, address: "Plot No. 556, 14th Street, 4th Sector, KK Nagar, Chennai – 600078", phones: ["9486546009"], emails: ["absmkknagar.ch@achariya.org"], board: "CBSE", mcbBranchId: 22 },
  { code: "ABSM-VALASARAVAKKAM", name: "ABSM Valasaravakkam", area: "Valasaravakkam", ...CH, lat: 13.043, lng: 80.1752, address: "No. 156, Ramanujam Street, near Grace Super Market, Valasaravakkam, Chennai – 600087", phones: ["9486976009"], emails: ["absmvalasaravakkam.ch@achariya.org"], board: "CBSE", mcbBranchId: 28 },

  // Tamil Nadu
  { code: "ASM-VILLUPURAM", name: "ASM Villupuram", area: "Villupuram", ...TN("Villupuram"), lat: 11.9391, lng: 79.4926, address: "No. 66/4, Muthuvel Layout, KK Road, Villupuram – 605602", phones: ["9442266217", "9442266584"], emails: ["asm.vpm@achariya.org", "asmvp.office@achariya.org"], board: "CBSE", mcbBranchId: 40 },
  { code: "ABSM-TINDIVANAM", name: "ABSM Tindivanam", area: "Kaveripakkam", ...TN("Tindivanam"), lat: 12.2262, lng: 79.6515, address: "No. 24/13, Setan Kuttai Street, Kaveripakkam, Chennai NH Road, Tindivanam – 604001", phones: ["8300645414", "9566360345"], emails: ["absm.tindivanam@achariya.org", "absm.tdmoffice@achariya.org"], board: "CBSE", mcbBranchId: 39 },
  { code: "ASM-TRICHY", name: "ASM Trichy", area: "K. Sathanur", ...TN("Trichy"), lat: 10.7695, lng: 78.6851, address: "No. 88 C/2, KK Nagar, K. Sathanur, Trichy – 620021", phones: ["9345916966", "9361189304"], emails: ["principal.trichy@achariya.org", "asmtrichy.office@achariya.org"], board: "CBSE", mcbBranchId: 37 },
  { code: "AIIS-ERODE", name: "ASM Erode", area: "Kathirampatti", ...TN("Erode"), lat: 11.3361, lng: 77.6552, address: "VK Valasu, Kathirampatti (Post), Perundurai Main Road, Erode – 638107", phones: ["7338816930", "8525000333"], emails: ["principal.aiis@achariya.org"], board: "CBSE", mcbBranchId: 34 },
  { code: "ASM-ERODE", name: "ASM Erode – Feeder Centre", area: "Periyar Nagar", ...TN("Erode"), lat: 11.3343, lng: 77.7252, address: "H-45, 80 Feet Road, Periyar Nagar, Erode – 638002", phones: ["9361189299"], emails: ["asm.efc@achariya.org"], board: "CBSE", mcbBranchId: 36 },
  { code: "ASM-PERUNDURAI", name: "ASM Erode – Perundurai Centre", area: "Perundurai", ...TN("Perundurai", "Erode"), lat: 11.2812, lng: 77.5896, address: "165, KEVI Campus, Agrahara Street, Perundurai – 638052", phones: ["9361189311"], emails: ["asm.epc@achariya.org"], board: "CBSE", mcbBranchId: 35 },
  { code: "AWGI-ETTIMADAI", name: "ASM Western Ghats International", area: "Ettimadai", ...TN("Coimbatore"), lat: 10.8985, lng: 76.896, address: "3G Road, PG Pudur, Ettimadai, Coimbatore – 641112", phones: ["9524170707", "7373070007"], emails: ["principal.awgi@achariya.org"], board: "CBSE", mcbBranchId: 33 },

  // Colleges
  { code: "AASC", name: "ACHARIYA Arts and Science College (AASC)", area: "Villianur", ...PY, lat: 11.9019, lng: 79.7541, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9442244168"], emails: ["aaschead@achariya.org", "info@achariya.ac.in"], type: "college", mcbBranchId: 58 },
  { code: "ACET", name: "ACHARIYA College of Engineering and Technology (ACET)", area: "Villianur", ...PY, lat: 11.9032, lng: 79.7545, address: "ACHARIYAPURAM, Villianur, Puducherry – 605110", phones: ["9442277107"], emails: ["acethead@achariya.org"], type: "college", mcbBranchId: 59 },
  { code: "ASTHM", name: "ACHARIYA School of Tourism and Hotel Management (ASTHM)", area: "Ousteri, Pathukannu", ...PY, lat: 11.9427, lng: 79.7286, address: "WPVH+3CG, Vazhudavoor Rd, Ousteri, Pathukannu, Puducherry 605502", phones: ["9442277028"], emails: ["principal.acchm@achariya.org", "admissions@asthm.edu.in"], type: "college", mcbBranchId: 60 },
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
