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
        <h2 id="featured-title">만월회에서 맡은 프로젝트</h2>
        <p>
          자사몰 전환과 매장 운영 앱 개발을 맡고 있습니다. 매장이 언제 다시
          주문할지 예측하는 시스템과 새로 유행하는 디저트를 찾는 시스템도 만들어
          운영하고 있습니다.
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
