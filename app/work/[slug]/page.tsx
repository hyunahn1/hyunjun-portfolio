import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { Arrow } from "@/components/arrow";
import { SiteHeader } from "@/components/site-header";
import { mainProjects, otherProjects, profile } from "@/content/portfolio";

type WorkProps = { params: Promise<{ slug: string }> };

const works = [...mainProjects, ...otherProjects];

export const dynamicParams = false;

export function generateStaticParams() {
  return works.map((project) => ({ slug: project.slug! }));
}

export async function generateMetadata({
  params,
}: WorkProps): Promise<Metadata> {
  const { slug } = await params;
  const project = works.find((item) => item.slug === slug);
  if (!project?.card) return {};
  const title = `${project.card.name} | ${profile.name}`;
  return {
    title,
    description: project.card.text,
    openGraph: { title, description: project.card.text, locale: "ko_KR", type: "article" },
  };
}

export default async function WorkPage({ params }: WorkProps) {
  const { slug } = await params;
  const index = works.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = works[index];
  const next = works[(index + 1) % works.length];

  return (
    <>
      <SiteHeader detail />
      <main id="top" className="wrap">
        <div className="work-head">
          <Link href="/#projects" className="text-link">
            <Arrow /> 전체 프로젝트
          </Link>
          <h1>{project.title}</h1>
          <p>{project.org}</p>
        </div>
        <CaseStudy project={project} />
        <Link href={`/work/${next.slug}`} className="work-next">
          <span>다음 프로젝트</span>
          <strong>{next.card?.name} <Arrow /></strong>
        </Link>
      </main>
    </>
  );
}
