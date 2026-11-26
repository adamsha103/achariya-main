import type { Faq } from "@/lib/seo";
import { ABOUT_GROUP_FAQS } from "./aboutGroup";
import { ACADEMICS_GROUP_FAQS } from "./academicsGroup";
import { CELEBRATIONS_GROUP_FAQS } from "./celebrationsGroup";
import { PROGRAMMES_GROUP_FAQS } from "./programmesGroup";

// Quick Answers (visible FAQs plus FAQPage schema) for pages that have no FAQ section of their own, keyed by page path.
// The page shells look a page up here automatically; a page that already shows its own FAQs is not listed.
// /trending/activities is left out: its content is still placeholder (sample clubs and stock photos)
const { "/trending/activities": _placeholder, ...ABOUT_PAGES_FAQS } = ABOUT_GROUP_FAQS;

const PAGE_FAQS: Record<string, Faq[]> = {
  ...ABOUT_PAGES_FAQS,
  ...ACADEMICS_GROUP_FAQS,
  ...PROGRAMMES_GROUP_FAQS,
  ...CELEBRATIONS_GROUP_FAQS,
};

export const faqsFor = (path: string): Faq[] | undefined => PAGE_FAQS[path];
