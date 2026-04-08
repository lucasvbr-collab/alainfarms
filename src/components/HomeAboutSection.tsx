import { HomeAboutVideo } from "@/components/HomeAboutVideo";

type Props = {
  eyebrow: string;
  titleWe: string;
  titleBrand: string;
  body: string;
  videoCaption: string;
  videoSrc: string;
  /** Anchor id for in-page navigation. */
  sectionId?: string;
};

export function HomeAboutSection({
  eyebrow,
  titleWe,
  titleBrand,
  body,
  videoCaption,
  videoSrc,
  sectionId = "about",
}: Props) {
  return (
    <section
      id={sectionId}
      className="scroll-mt-24 bg-navy py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="text-start">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-white sm:text-xs">
              {eyebrow}
            </p>
            <h2 className="font-rakkas mt-4 text-3xl font-normal leading-tight sm:text-4xl md:text-[2.5rem]">
              <span className="text-white">{titleWe}</span>{" "}
              <span className="text-gold">{titleBrand}</span>
            </h2>
            <p className="mt-6 text-base font-sans leading-relaxed text-white/90 sm:text-[1.05rem]">
              {body}
            </p>
          </div>

          <div className="w-full">
            <div className="overflow-hidden rounded-lg border-2 border-black bg-black shadow-lg">
              <HomeAboutVideo src={videoSrc} ariaLabel={videoCaption} />
              <p className="border-t border-white/10 bg-black/80 px-3 py-2.5 text-center text-xs font-medium text-white/95 sm:text-sm">
                {videoCaption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
