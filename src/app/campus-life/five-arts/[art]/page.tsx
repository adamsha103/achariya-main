import { notFound } from "next/navigation";
import { ARTS, ArtBenefits, ArtSection, FiveArtsCTA } from "@/components/beyond-academics/FiveArtsDetail";
import SubPageShell, { subPageMeta } from "@/components/ui/SubPageShell";
import { FIVE_ARTS_GROUP, findSubPage } from "@/data/subPages";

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
  const index = ARTS.findIndex((art) => art.id === slug);
  if (!page || index < 0) notFound();
  return (
    <SubPageShell group={FIVE_ARTS_GROUP} page={page} subtitle={ARTS[index].subtitle} cta={<FiveArtsCTA />}>
      <ArtSection art={ARTS[index]} index={index} />
      <ArtBenefits />
    </SubPageShell>
  );
}
