import QuickAnswers from "@/components/seo/QuickAnswers";
import { faqsFor } from "@/data/faqs";

// The page's Quick Answers from src/data/faqs (visible questions and answers plus FAQPage schema).
// Renders nothing for a page that has none listed, so it is safe on any page.
// art: optional pictures floating at the sides of the section
export default function PageFaqs({ path, title = "Quick Answers", art, includeSchema = true }: { path: string; title?: string; art?: React.ReactNode; includeSchema?: boolean }) {
  const faqs = faqsFor(path);
  return faqs?.length ? <QuickAnswers faqs={faqs} title={title} maroon art={art} includeSchema={includeSchema} /> : null;
}
