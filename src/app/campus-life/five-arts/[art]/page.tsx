import { notFound } from "next/navigation";
import { Crown, Flower2, Leaf, Palette, PersonStanding, Swords } from "lucide-react";
import { ARTS, ArtSection, FiveArtsCTA } from "@/components/beyond-academics/FiveArtsDetail";
import { FIVE_ART_LINES } from "@/components/beyond-academics/FiveArtsAwakening";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { FIVE_ARTS_GROUP, findSubPage } from "@/data/subPages";

// An icon for each art in the menu at the top
const NAV_ICONS = { meditation: Flower2, malkhamb: PersonStanding, yoga: Leaf, silambam: Swords, chess: Crown };

export const dynamicParams = false;
export const generateStaticParams = () => FIVE_ARTS_GROUP.pages.map((page) => ({ art: page.slug }));

type Props = { params: Promise<{ art: string }> };

export async function generateMetadata({ params }: Props) {
  const page = findSubPage(FIVE_ARTS_GROUP, (await params).art);
  return page ? subPageMeta(FIVE_ARTS_GROUP, page) : {};
}

export default async function ArtPage({ params }: Props) {
  const { art: slug } = await params;
  const page = findSubPage(FIVE_ARTS_GROUP, slug);
  const art = ARTS.find((a) => a.id === slug);
  const number = FIVE_ART_LINES.findIndex((l) => l.id === slug);
  if (!page || !art || number < 0) notFound();
  const { lead, tag } = FIVE_ART_LINES[number];
  return (
    <SubPageShell group={FIVE_ARTS_GROUP} page={page} subtitle={tag} cta={<FiveArtsCTA />} hideLead navIcons={NAV_ICONS} groupIcon={Palette} faqs={[
      { question: `What does ${art.title} build in a child at ACHARIYA?`, answer: `${lead.replace(/\.$/, "")} – ${tag.charAt(0).toLowerCase() + tag.slice(1)}` },
      { question: `Is ${art.title} part of the ACHARIYA curriculum?`, answer: `Yes. ${art.title} is one of the 5 Arts – Meditation, Mallakhamb, Yoga, Silambam and Chess – practised from pre-primary to Grade 12.` },
    ]}>
      <ArtSection art={art} number={number + 1} lead={lead} tag={tag} />
    </SubPageShell>
  );
}
