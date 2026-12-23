import { Arrow } from "@/components/arrow";
import { Hero } from "@/components/hero";
import { FeaturedWork } from "@/components/featured-work";
import { MediaGallery } from "@/components/media-gallery";
import { Section } from "@/components/section";
import { SiteHeader } from "@/components/site-header";
import {
  about,
  awards,
  curriculum,
  curriculumIntro,
  education,
  experience,
  links,
  mainProjects,
  otherProjects,
  profile,
  sections,
  skills,
  withoutCode,
} from "@/content/portfolio";

const section = Object.fromEntries(sections.map((s) => [s.id, s]));

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <div className="statement">
          <p className="wrap"><span>{profile.statement}</span></p>
        </div>
        <FeaturedWork projects={mainProjects} others={otherProjects} />

        <div className="site-content">
          <Section {...section.experience}>
            {experience.map((job) => (
              <div key={job.org} className="entry">
                <div className="entry-key">{job.period}</div>
                <div>
                  <h3 className="entry-title">{job.org}</h3>
                  <p className="entry-sub">
                    {job.program}
                    {job.location && `, ${job.location}`}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {job.bullets.map((line) => (
                      <li key={line} className="prose-ko flex gap-3 text-[1.0625rem]">
                        <span aria-hidden className="mark" />
                        <span>{withoutCode(line)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </Section>

          <Section {...section.education}>
            {education.map((item) => (
              <div key={item.school} className="entry">
                <div className="entry-key">{item.period}</div>
                <div>
                  <h3 className="entry-title">{item.school}</h3>
                  <p className="entry-sub">{item.detail}</p>
                  {item.bullets?.map((line) => (
                    <p key={line} className="prose-ko mt-3 text-[1.0625rem]">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </Section>

          <Section {...section.curriculum}>
            <p className="prose-ko max-w-[62ch] text-[1.1875rem]">
              {curriculumIntro}
            </p>

            <a
              href="https://github.com/hyunahn1"
              target="_blank"
              rel="noreferrer"
              className="text-link mt-4"
            >
              GitHub 저장소 <Arrow />
            </a>

            <div className="mt-10">
              {curriculum.map((group) => (
                <div key={group.group} className="entry">
                  <div className="entry-key">{group.group}</div>
                  <p className="prose-ko text-[1.0625rem]">
                    {group.items.map((c) => `${c.name} (${c.ko})`).join(", ")}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section {...section.about}>
            <div className="max-w-[62ch] space-y-6">
              {about.map((para) => (
                <p key={para} className="prose-ko text-[1.1875rem]">
                  {para}
                </p>
              ))}
            </div>
          </Section>

          <Section {...section.skills}>
            {skills.map((group) => (
              <div key={group.group} className="entry">
                <div className="entry-key">{group.group}</div>
                <p className="prose-ko text-[1.0625rem]">{group.items.join(", ")}</p>
              </div>
            ))}
          </Section>

          <Section {...section.awards}>
            {awards.map((award) => (
              <div key={award.title + award.event} className="entry">
                <div className="entry-key">{award.period}</div>
                <div>
                  <h3 className="entry-title">
                    {award.title}, {award.event}
                  </h3>
                  <p className="entry-sub">{award.org}</p>
                  <ul className="mt-4 space-y-2">
                    {award.bullets.map((line) => (
                      <li key={line} className="prose-ko flex gap-3 text-[1.0625rem]">
                        <span aria-hidden className="mark" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                  {award.media.length > 0 && (
                    <div className="mt-6">
                      <MediaGallery items={award.media} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </Section>

          <Section {...section.contact}>
            <p className="contact-title">
              <span className="block">궁금한 점이 있으시면</span>
              <span className="block">편하게 연락해 주세요.</span>
            </p>
            <ul className="mt-10 border-b border-line">
              {links.map((link) => (
                <li key={link.label} className="border-t border-line">
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                    className="contact-link"
                  >
                    <span className="contact-key">{link.label}</span>
                    <span className="contact-value">
                      {link.href.replace(/^mailto:|^https?:\/\//, "")}
                    </span>
                    <Arrow />
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </main>

      <footer className="site-footer">
        <div className="wrap">
          © {new Date().getFullYear()} {profile.name}
        </div>
      </footer>
    </>
  );
}
