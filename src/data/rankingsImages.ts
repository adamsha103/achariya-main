// The Rankings & Records art (laurels, medals, icons), kept in the school's Cloudinary account (name → link)
const LINKS: Record<string, string> = {
  "banner-rankings-records": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032740/banner-rankings-records_es8k3g.webp",
  "icon-academic": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032740/icon-academic_wmgvaa.webp",
  "icon-global": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032740/icon-global_qdndo6.webp",
  "icon-holistic": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032741/icon-holistic_yu5vko.webp",
  "icon-innovation": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032741/icon-innovation_eqer14.webp",
  "icon-national": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032742/icon-national_dovs00.webp",
  "icon-value": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/icon-value_qb1kzx.webp",
  "laurel-left-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032743/laurel-left-v2_spdos6.webp",
  "laurel-right-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032763/laurel-right-v2_jdizue.webp",
  "medal-globe-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032764/medal-globe-v2_r2fhy1.webp",
  "medal-leaf-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032765/medal-leaf-v2_dmuin4.webp",
  "medal-no1-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032765/medal-no1-v2_enbnac.webp",
  "medal-star-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032766/medal-star-v2_zzq3ve.webp",
  "stat-crown-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032767/stat-crown-v2_ym6a8e.webp",
  "stat-people-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032767/stat-people-v2_v8sc4t.webp",
  "stat-star-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032768/stat-star-v2_egrjcp.webp",
  "stat-trophy-v2": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032769/stat-trophy-v2_r3ts4y.webp",
};

export const rankingsImg = (name: string) => LINKS[name] ?? `/images/rankings/${name}.webp`;
