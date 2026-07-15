type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, copy, align = "left" }: SectionHeadingProps) {
  const alignment = align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl";

  return (
    <div className={alignment}>
      <div className="section-eyebrow">
        <span className="section-eyebrow-dot" aria-hidden="true" />
        {eyebrow}
      </div>
      <h2 className="section-title text-balance">{title}</h2>
      {copy ? <p className="section-copy text-pretty">{copy}</p> : null}
    </div>
  );
}
