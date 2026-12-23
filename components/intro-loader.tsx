"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/portfolio";

type Phase = "showing" | "leaving" | "done";

// 이름이 떠올라 읽히는 시간, 그림을 더 기다려 줄 한도, 사라지는 시간(ms)
const HOLD = 900;
const IMAGE_WAIT = 1500;
const LEAVE = 1000;

// 상세 페이지에서 돌아올 때는 첫 화면 효과를 다시 틀지 않는다.
let played = false;

/** 이름이 잠깐 떠올랐다가 흐려지며 첫 화면이 드러난다. */
export function IntroLoader() {
  const [phase, setPhase] = useState<Phase>(played ? "done" : "showing");

  useEffect(() => {
    const root = document.documentElement;
    const [entry] = performance.getEntriesByType("navigation");
    const openedHere = !entry || new URL(entry.name).pathname === "/";
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // 새로 열거나 새로고침하면 주소에 #projects 가 남아 있어도 첫 화면부터 보여준다.
    if (!played && openedHere) {
      // Next.js 가 주소 변경을 알아채도록 라우터가 준비된 다음에 지운다.
      if (location.hash) {
        window.setTimeout(() => {
          window.history.replaceState(null, "", location.pathname);
        });
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }

    if (played || !openedHere || reducedMotion) {
      played = true;
      root.classList.add("intro-ready");
      const frame = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(frame);
    }

    root.classList.add("intro-lock");
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });
    let cancelled = false;

    const image = document.querySelector<HTMLImageElement>(".hero-art");
    const imageReady = Promise.race([
      image ? image.decode().catch(() => {}) : undefined,
      wait(HOLD + IMAGE_WAIT),
    ]);

    Promise.all([wait(HOLD), imageReady]).then(async () => {
      if (cancelled) return;
      played = true;
      window.scrollTo({ top: 0, behavior: "instant" });
      root.classList.remove("intro-lock");
      root.classList.add("intro-ready");
      setPhase("leaving");
      await wait(LEAVE);
      if (!cancelled) setPhase("done");
    });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
      root.classList.remove("intro-lock");
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`intro-loader ${phase === "leaving" ? "is-leaving" : ""}`}
      aria-hidden
    >
      <span>{profile.name}</span>
    </div>
  );
}
