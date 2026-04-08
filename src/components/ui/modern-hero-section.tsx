import React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

export interface HeroCollageProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle: string;
  stats: { value: string; label: string }[];
  images: string[];
  /** Optional alts for each collage slot (same order as images, max 7). */
  imageAlts?: string[];
}

const animationStyle = `
  @keyframes float-up {
    0% { transform: translateY(0px); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
    50% { transform: translateY(-15px); box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3); }
    100% { transform: translateY(0px); box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25); }
  }
  .animate-float-up {
    animation: float-up 6s ease-in-out infinite;
  }
`;

const HeroCollage = React.forwardRef<HTMLDivElement, HeroCollageProps>(
  (
    {
      className,
      eyebrow,
      title,
      subtitle,
      stats,
      images,
      imageAlts,
      ...props
    },
    ref,
  ) => {
    const displayImages = images.slice(0, 7);
    const alt = (i: number) =>
      imageAlts?.[i] ?? `Al Ain Farms product ${i + 1}`;

    return (
      <>
        <style>{animationStyle}</style>
        <section
          ref={ref}
          className={cn(
            "relative w-full overflow-hidden bg-background py-16 font-sans sm:py-24 lg:py-28",
            className,
          )}
          {...props}
        >
          <div className="relative z-10 mx-auto max-w-content px-4 text-center sm:px-6 lg:px-8">
            {eyebrow ? (
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                {eyebrow}
              </p>
            ) : null}
            <h1
              className={cn(
                "font-rakkas text-4xl font-normal tracking-tight text-foreground md:text-5xl lg:text-6xl",
                eyebrow ? "mt-4" : "",
              )}
            >
              {title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {subtitle}
            </p>
          </div>

          <div className="relative z-0 mt-12 flex h-[520px] items-center justify-center sm:mt-16 sm:h-[580px] lg:h-[600px]">
            <div className="relative h-full w-full max-w-6xl">
              {displayImages[0] && (
                <Image
                  src={displayImages[0]}
                  alt={alt(0)}
                  width={300}
                  height={450}
                  priority
                  sizes="(max-width: 768px) 70vw, 300px"
                  className="animate-float-up absolute left-1/2 top-1/2 z-20 h-auto w-[min(300px,70vw)] -translate-x-1/2 -translate-y-1/2 rounded-2xl shadow-2xl"
                  style={{ animationDelay: "0s" }}
                />
              )}
              {displayImages[1] && (
                <Image
                  src={displayImages[1]}
                  alt={alt(1)}
                  width={208}
                  height={312}
                  sizes="208px"
                  className="animate-float-up absolute left-[12%] top-[12%] z-10 hidden h-auto w-44 rounded-xl shadow-lg sm:left-[18%] sm:block sm:w-52 md:left-[22%]"
                  style={{ animationDelay: "-1.2s" }}
                />
              )}
              {displayImages[2] && (
                <Image
                  src={displayImages[2]}
                  alt={alt(2)}
                  width={192}
                  height={288}
                  sizes="192px"
                  className="animate-float-up absolute right-[12%] top-[8%] z-10 hidden h-auto w-40 rounded-xl shadow-lg sm:right-[18%] sm:block sm:w-48 md:right-[24%]"
                  style={{ animationDelay: "-2.5s" }}
                />
              )}
              {displayImages[3] && (
                <Image
                  src={displayImages[3]}
                  alt={alt(3)}
                  width={240}
                  height={360}
                  sizes="240px"
                  className="animate-float-up absolute bottom-[8%] right-[10%] z-30 hidden h-auto w-48 rounded-xl shadow-lg sm:right-[16%] sm:block sm:w-60 md:right-[20%] md:bottom-[12%]"
                  style={{ animationDelay: "-3.5s" }}
                />
              )}
              {displayImages[4] && (
                <Image
                  src={displayImages[4]}
                  alt={alt(4)}
                  width={208}
                  height={312}
                  sizes="208px"
                  className="animate-float-up absolute right-[2%] top-1/2 z-10 hidden h-auto w-44 -translate-y-[55%] rounded-xl shadow-lg sm:block sm:w-52 md:right-[5%] md:-translate-y-[60%]"
                  style={{ animationDelay: "-4.8s" }}
                />
              )}
              {displayImages[5] && (
                <Image
                  src={displayImages[5]}
                  alt={alt(5)}
                  width={224}
                  height={336}
                  sizes="224px"
                  className="animate-float-up absolute bottom-[4%] left-[8%] z-30 hidden h-auto w-48 rounded-xl shadow-lg sm:left-[14%] sm:block sm:w-56 md:left-[18%] md:bottom-[8%]"
                  style={{ animationDelay: "-5.2s" }}
                />
              )}
              {displayImages[6] && (
                <Image
                  src={displayImages[6]}
                  alt={alt(6)}
                  width={192}
                  height={288}
                  sizes="192px"
                  className="animate-float-up absolute left-[2%] top-[20%] z-10 hidden h-auto w-40 rounded-xl shadow-lg sm:block sm:w-48 md:left-[5%] md:top-[25%]"
                  style={{ animationDelay: "-6s" }}
                />
              )}
            </div>
          </div>

          <div className="relative z-10 mx-auto mt-12 max-w-content px-4 sm:mt-16 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-center gap-8 sm:flex-row sm:gap-12 lg:gap-16">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <p className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
    );
  },
);

HeroCollage.displayName = "HeroCollage";

export { HeroCollage };
