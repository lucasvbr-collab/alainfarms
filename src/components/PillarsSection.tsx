import Image from "next/image";

export type PillarItem = {
  iconSrc: string;
  title: string;
  text: string;
  imageAlt: string;
};

type Props = {
  eyebrow: string;
  title: string;
  items: PillarItem[];
  /** Anchor id for in-page navigation. */
  sectionId?: string;
};

export function PillarsSection({
  eyebrow,
  title,
  items,
  sectionId = "standards",
}: Props) {
  return (
    <section
      id={sectionId}
      className="scroll-mt-24 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <header className="mb-12 max-w-3xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brandred sm:text-xs">
            {eyebrow}
          </p>
          <h2 className="font-rakkas mt-3 text-3xl font-normal leading-tight text-navy sm:text-4xl md:text-[2.35rem]">
            {title}
          </h2>
        </header>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {items.map((item) => (
            <article
              key={item.title}
              className="flex flex-col text-start rounded-2xl border border-navy/10 bg-white p-6 shadow-[0_1px_3px_rgba(30,57,108,0.06)]"
            >
              <div className="mb-5 flex h-[7.5rem] w-full shrink-0 items-center justify-start">
                <Image
                  src={item.iconSrc}
                  alt={item.imageAlt}
                  width={160}
                  height={160}
                  className="h-full max-h-[6.5rem] w-auto object-contain"
                />
              </div>
              <h3 className="font-rakkas text-lg font-normal uppercase leading-snug tracking-wide text-navy md:text-xl">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
