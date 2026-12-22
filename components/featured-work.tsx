import Image from "next/image";
import { CaseStudy } from "@/components/case-study";
import { flow, type Project } from "@/content/portfolio";

export function FeaturedWork({
  projects,
  others,
}: {
  projects: Project[];
  others: Project[];
}) {
  return (
    <section
      id="projects"
      className="featured-work"
      aria-labelledby="featured-title"
    >
      <div className="featured-heading" data-reveal="heading">
        <h2 id="featured-title">재료를 찾고, 주문하기까지</h2>
        <p>
          카페 사장님이 재료를 고르고 주문하는 과정을 네 프로젝트로 잇고
          있습니다. 가장 최근에 맡은 자사몰부터 소개합니다.
        </p>
        <ol className="featured-flow">
          {flow.map((step) => (
            <li key={step.code}>
              <a href={`#project-${step.code.toLowerCase()}`}>
                <span>{step.text}</span>
                <strong>{step.name}</strong>
              </a>
            </li>
          ))}
        </ol>
      </div>

      <ProjectList projects={projects} />

      <div id="other-projects" className="featured-heading" data-reveal="heading">
        <h2>자동차와 지도까지</h2>
        <p>
          독일에서 공부하며 만든 트럭 주차 예측과 자동차 화면, 혼자 기획해
          출시한 지도 앱입니다.
        </p>
      </div>

      <ProjectList projects={others} />
    </section>
  );
}

function ProjectList({ projects }: { projects: Project[] }) {
  return (
    <>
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
    </>
  );
}
