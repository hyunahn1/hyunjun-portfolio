import Image from "next/image";
import { CaseStudy } from "@/components/case-study";
import type { Project } from "@/content/portfolio";

export function FeaturedWork({ projects }: { projects: Project[] }) {
  return (
    <section
      id="projects"
      className="featured-work"
      aria-labelledby="featured-title"
    >
      <div className="featured-heading" data-reveal="heading">
        <h2 id="featured-title">현장에서 시작한 네 가지 일.</h2>
        <p>
          자사몰 전환과 매장 앱, 매일 실행되는 두 가지 AI 시스템입니다. 어떤
          문제가 있었고 무엇을 판단했는지, 결과를 어떻게 확인했는지 적었습니다.
        </p>
      </div>

      {projects.map((project) => {
        const image = project.media[0];
        const outcome = project.spec.find((row) => row.label === "Result")
          ?.body[0];

        return (
          <article key={project.code} id={`project-${project.code.toLowerCase()}`}>
            <div className="work-pin" data-pin>
              <div className="work-stage">
                <div className="work-media">
                  {image && image.type === "image" && (
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="100vw"
                      className="work-image"
                    />
                  )}
                </div>
                <div className="work-copy">
                  <h3>{project.title}</h3>
                  {outcome && <p>{outcome}</p>}
                </div>
              </div>
            </div>
            <CaseStudy project={project} />
          </article>
        );
      })}
    </section>
  );
}
