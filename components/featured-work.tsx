import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/portfolio";

/** 첫 페이지에서는 훑어볼 만큼만 보여주고, 자세한 내용은 /work/<slug> 로 보낸다. */
export function FeaturedWork({
  projects,
  others,
}: {
  projects: Project[];
  others: Project[];
}) {
  return (
    <section id="projects" className="featured-work" aria-labelledby="featured-title">
      <div className="featured-heading" data-reveal="heading">
        <h2 id="featured-title">재료를 찾고, 주문하기까지</h2>
        <p>
          만월회에서 맡은 일입니다. 카페 사장님이 메뉴를 고르고 재료를 주문하는
          과정을 네 프로젝트로 잇고 있습니다.
        </p>
      </div>
      <WorkCards projects={projects} className="work-grid" />

      <div className="featured-heading" data-reveal="heading">
        <h2>자동차와 지도까지</h2>
        <p>
          독일에서 공부하며 만든 트럭 주차 예측과 자동차 화면, 혼자 기획해
          출시한 지도 앱입니다.
        </p>
      </div>
      <WorkCards projects={others} className="work-grid is-three" />
    </section>
  );
}

function WorkCards({ projects, className }: { projects: Project[]; className: string }) {
  return (
    <ul className={className}>
      {projects.map(
        (project) =>
          project.card && (
            <li key={project.code} data-reveal="body">
              <Link href={`/work/${project.slug}`} className="work-card">
                <div className={`work-cover ${project.card.photo ? "is-photo" : ""}`}>
                  {project.card.cover.map((index) => {
                    const media = project.media[index];
                    return (
                      <div key={media.src}>
                        <Image
                          src={media.src}
                          alt={media.alt}
                          fill
                          sizes="(min-width: 900px) 45vw, 92vw"
                        />
                      </div>
                    );
                  })}
                </div>
                <h3>{project.card.name}</h3>
                <p>{project.card.text}</p>
                <p className="work-result">{project.card.result}</p>
                <span className="work-more">자세히 보기</span>
              </Link>
            </li>
          ),
      )}
    </ul>
  );
}
