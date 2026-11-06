import { BLOG_POSTS } from "@/data/blogs";
import { SITE_NAME, absoluteUrl } from "@/lib/seo";

// A plain summary and page list for AI tools, following the llms.txt proposal
export function GET() {
  const link = (label: string, path: string, note: string) => `- [${label}](${absoluteUrl(path)}): ${note}`;
  const body = `# ${SITE_NAME}

> An education group with 51 schools and colleges and over 14,000 students across South India. Its college education began in 1998 and its schools started in 2000. It runs CBSE, ICSE and State Board schools and Arts & Science, Engineering and Hotel Management colleges across Puducherry, Chennai and Tamil Nadu. Founder, Chief Mentor and Managing Director: Dr. J. Arawindhan. Admissions are open for 2026-27.

Contact: 1800 890 1969, hello@achariya.org. Main address: Achariyapuram, Villianur, Puducherry 605110, India.

## Main pages

${link("Home", "/", "overview, campus finder, map and frequently asked questions")}
${link("About Achariya", "/about", "story, programmes, achievements and global collaborations")}
${link("Founder & Chief Mentor", "/founder", "profile and awards of Dr. J. Arawindhan, and the Dasavadani curriculum")}
${link("Vision & Mission", "/visionmission", "vision, mission, motto and focus areas")}
${link("Contact", "/contact", "every campus with address, phone and email")}

## Blog

${BLOG_POSTS.map((p) => link(p.title, `/blogs/${p.slug}`, p.description)).join("\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
