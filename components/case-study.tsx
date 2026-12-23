import { Arrow } from "./arrow";
import { MediaGallery } from "./media-gallery";
import { PayDemo } from "./pay-demo";
import { SPEC_LABEL } from "./project-block";
import { withoutCode, type Project, type SpecRow } from "@/content/portfolio";

/** 같은 자료를 설명하는 연속된 단락은 한 묶음으로 읽는다. */
function chapters(project: Project) {
  const groups: { shot: number | "pay"; rows: SpecRow[] }[] = [];
  project.spec.forEach((row, i) => {
    const shot = project.stage?.[i] ?? Math.min(i, project.media.length - 1);
    const last = groups.at(-1);
    if (last?.shot === shot) last.rows.push(row);
    else groups.push({ shot, rows: [row] });
  });
  // 뒤에 다시 참조되는 그림은 처음 한 번만 싣는다.
  return groups.map(({ shot, rows }, index) => ({
    shot: groups.findIndex((group) => group.shot === shot) === index ? shot : null,
    rows,
  }));
}

export function CaseStudy({ project }: { project: Project }) {
  const groups = chapters(project);
  const rest = project.media.filter(
    (item, i) => !item.coverOnly && !groups.some(({ shot }) => shot === i),
  );

  return (
    <article className="case">
      <div className="case-summary">
        <p>{project.overview}</p>
        <div>
          <p className="case-result">{project.card?.result}</p>
          <p className="project-stack">{project.stack.join(", ")}</p>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer" className="text-link">
              GitHub 저장소 <Arrow />
            </a>
          )}
        </div>
      </div>

      {groups.map(({ shot, rows }) => (
        <div className="chapter" key={rows[0].label}>
          <div>
            {rows.map((row) => (
              <section className="case-step" key={row.label}>
                <h2>{SPEC_LABEL[row.label] ?? row.label}</h2>
                <div>
                  {row.body.map((line) => (
                    <p key={line}>{withoutCode(line)}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
          {shot !== null && (
            <div className="case-evidence">
              {shot === "pay" ? <PayDemo /> : <MediaGallery items={[project.media[shot]]} />}
            </div>
          )}
        </div>
      ))}
      <MediaGallery items={rest} />
    </article>
  );
}
