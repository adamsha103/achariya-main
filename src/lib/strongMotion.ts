// Sections whose pages use the stronger, swinging scroll entrance (see CardReveal and reveal-card in globals.css):
// Campus Life, Media (News, Blog, Testimonials, Gallery), Connect (Careers, Alumni, Academic Rules, Contact Us)
// Academics (every Academics page, plus Rankings & Records, which sits in the Academics menu) Our Institutions (Schools, Colleges) and About ACHARIYA (About Us, Founder, Vision & Mission, 25-Year Journey, Awards).
// The home page is left on the lighter rise-and-fade: its sections are large, and the swing (3D turn plus blur) made scrolling stutter there.
const STRONG_SECTIONS = ["/campus-life", "/trending-achariya", "/blogs", "/testimonials", "/gallery", "/careers", "/alumni", "/help-desk", "/contact", "/academics", "/awards/rankings-and-records", "/schools", "/colleges", "/about", "/founder", "/visionmission", "/awards"];

export const hasStrongMotion = (pathname: string | null | undefined) =>
  !!pathname && STRONG_SECTIONS.some((s) => pathname === s || pathname.startsWith(`${s}/`));
