"use client";

import { useState, useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};
const clientNavigation = () => false;
const initialDocument = () => true;

export function Intro({ children }: { children: ReactNode }) {
  // 첫 HTML에서 시작한 CSS 애니메이션은 hydration 뒤에도 그대로 이어진다.
  // 상세에서 Link로 돌아와 새로 마운트한 경우에는 시작 클래스를 붙이지 않는다.
  const fromServer = useSyncExternalStore(subscribe, clientNavigation, initialDocument);
  const [opening] = useState(fromServer);

  return <section className={opening ? "hero is-opening" : "hero"}>{children}</section>;
}
