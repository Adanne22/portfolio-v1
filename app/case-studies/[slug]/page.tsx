import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CaseStudyContent } from "@/components/case-studies/case-study-content";
import { caseStudies, getCaseStudy } from "../catalog";
import "./case-study.css";

export function generateStaticParams() {
  return Object.keys(caseStudies).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  return {
    title: `${study.company} · ${study.title} | Princess Cummings`,
    description: study.summary,
  };
}

export default function CaseStudyPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  return (
    <main className="case-page">
      <Suspense
        fallback={
          <p className="case-introduction" role="status">
            Loading case study…
          </p>
        }
      >
        <CaseStudyDetails params={params} />
      </Suspense>
    </main>
  );
}

async function CaseStudyDetails({
  params,
}: Pick<PageProps<"/case-studies/[slug]">, "params">) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return <CaseStudyContent slug={slug} study={study} />;
}
