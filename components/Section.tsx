import { ReactNode } from "react";

type SectionProps = {
  id?: string;
  title: string;
  children: ReactNode;
  dark?: boolean;
};

export default function Section({
  id,
  title,
  children,
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={dark ? "navy-gradient py-20 text-white md:py-28" : "py-20 md:py-28"}
    >
      <div className="section-shell">
        <h2
          className={`section-title text-center text-balance ${dark ? "text-white" : "text-[var(--dl-navy)]"}`}
        >
          {title}
        </h2>
        <div className={`mt-10 ${dark ? "text-white/90" : "text-slate-700"}`}>{children}</div>
      </div>
    </section>
  );
}
