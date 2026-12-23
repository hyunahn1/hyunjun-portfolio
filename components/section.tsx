import type { ReactNode } from "react";

type Props = {
  id: string;
  ko: string;
  children: ReactNode;
};

export function Section({ id, ko, children }: Props) {
  return (
    <section id={id}>
      <div className="content-section wrap">
        <h2 className="section-title">{ko}</h2>
        <div className="section-body">{children}</div>
      </div>
    </section>
  );
}
