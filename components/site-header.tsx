"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { links, profile, sections } from "@/content/portfolio";
import { Arrow } from "./arrow";

const primary = sections.filter(({ id }) =>
  ["projects", "experience", "about", "contact"].includes(id),
);

export function SiteHeader({ detail = false }: { detail?: boolean }) {
  const [active, setActive] = useState("");

  useEffect(() => {
    if (detail) return;
    const targets = primary.map(({ id }) => document.getElementById(id)!);
    const update = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const passed = targets.filter(
        (el) => el.getBoundingClientRect().top <= Math.max(110, window.innerHeight * 0.3),
      );
      setActive((atEnd ? targets : passed).at(-1)?.id ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [detail]);

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/#top" className="site-brand">{profile.name}</Link>
        <nav aria-label="섹션" className="site-nav">
          {primary.map(({ id, ko }) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={(detail ? "projects" : active) === id ? "location" : undefined}
            >
              {ko}
            </Link>
          ))}
        </nav>
        <a href="/CV_Hyunjun_KR.pdf" target="_blank" rel="noreferrer" className="site-resume">
          이력서 <Arrow />
        </a>
        <a href={links.find(({ label }) => label === "Email")?.href} className="site-contact">
          연락하기 <Arrow />
        </a>
      </div>
    </header>
  );
}
