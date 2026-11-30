// The Maha Shambala photos and video covers, kept in the school's Cloudinary account (name → link)
const LINKS: Record<string, string> = {
  "banner-shambala": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032832/banner-shambala_shcpyf.webp",
  "card-benefits": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032835/card-benefits_f3jmam.webp",
  "card-learn": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032831/card-learn_podc3y.webp",
  "card-mission": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032831/card-mission_effeag.webp",
  "gallery-awakening": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032832/gallery-awakening_eksitm.webp",
  "gallery-celebration": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032857/gallery-celebration_zluviv.webp",
  "gallery-inner-peace": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032858/gallery-inner-peace_rz2xja.webp",
  "gallery-sadhana": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032858/gallery-sadhana_kbnov3.webp",
  "maha-shambala-2026-poster": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032867/maha-shambala-2026-poster_el0pqu.webp",
  "maha-shambala": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032859/maha-shambala_y6wfty.webp",
  "mass-meditation": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032860/mass-meditation_e40vbj.webp",
  "sanctuary-guidance": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032861/sanctuary-guidance_mhgql9.webp",
  "shambala-candles": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032862/shambala-candles_jypwuc.webp",
  "yt-9ABk6Yz4_uc": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032867/yt-9ABk6Yz4_uc_dur2n4.webp",
  "yt-BFmtDtD0WS4": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032863/yt-BFmtDtD0WS4_e1tvay.webp",
  "yt-cpHU89Aaj0Q": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032864/yt-cpHU89Aaj0Q_yv2chy.webp",
  "yt-Nnoulm3Ba2Y": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032865/yt-Nnoulm3Ba2Y_apvht6.webp",
  "yt-XA0KtAyh6dE": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032865/yt-XA0KtAyh6dE_wsq36t.webp",
  "yt-xLCFA-8bjH0": "https://res.cloudinary.com/y2q2jsq0/image/upload/v1796032866/yt-xLCFA-8bjH0_jikn49.webp",
};

export const shambalaImg = (name: string) => LINKS[name] ?? `/images/shambala/${name}.webp`;
