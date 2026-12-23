import Image from "next/image";
import Link from "next/link";
import { mainProjects, profile } from "@/content/portfolio";
import { Arrow } from "./arrow";
import { Intro } from "./intro";

export function Hero() {
  const app = mainProjects.find((project) => project.slug === "manwol-check")!;
  const [shop, , recipe] = app.media;

  return (
    <Intro>
      <div className="wrap hero-inner">
        <div>
          <p className="hero-role" lang="en">{profile.role}</p>
          <h1 lang="en" aria-label={profile.headline.join(" ")}>
            {profile.headline.map((line) => <span key={line}>{line} </span>)}
          </h1>
          <p className="hero-intro">{profile.heroIntro}</p>
          <div className="hero-actions">
            <a href="#projects">프로젝트 보기 <Arrow /></a>
            <a href="#about">소개 보기 <Arrow /></a>
          </div>
        </div>

        <Link href={`/work/${app.slug}`} className="hero-pair" aria-label={app.card?.name}>
          <svg className="flow-arrow" viewBox="0 0 180 52" fill="none" stroke="currentColor" strokeWidth="4" aria-hidden="true">
            <path pathLength="1" d="M2 49C42 1 114 0 174 25" />
            <path pathLength="1" d="M156 3l18 22-28 7" />
          </svg>
          {[recipe, shop].map((item) => (
            <div className="device" key={item.src}>
              <Image
                src={item.src}
                alt={item.alt}
                width={737}
                height={1600}
                sizes="(max-width: 820px) 35vw, 18vw"
                loading="eager"
              />
            </div>
          ))}
          <span>{app.card?.name} <Arrow /></span>
        </Link>
      </div>
    </Intro>
  );
}
