import type { ReactNode } from "react";

type Props = {
  id?: string;
  title?: string;
  eyebrow?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
};

export function Section({
  id,
  title,
  eyebrow,
  children,
  className = "",
  dark,
}: Props) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-24 ${id ? "scroll-mt-24" : ""} ${dark ? "bg-navy text-white" : "bg-white"} ${className}`}
    >
      <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        {(eyebrow || title) && (
          <header className="mb-10 max-w-3xl">
            {eyebrow && (
              <p
                className={`text-sm font-semibold uppercase tracking-widest ${
                  dark ? "text-gold" : "text-brandred"
                }`}
              >
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                className={`font-rakkas mt-2 text-3xl font-normal sm:text-4xl ${
                  dark ? "text-white" : "text-navy"
                }`}
              >
                {title}
              </h2>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
