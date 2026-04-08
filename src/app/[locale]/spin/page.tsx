import { getMessages } from "next-intl/server";
import { SpinWinContent } from "@/components/spin/SpinWinContent";

type Props = { params: Promise<{ locale: string }> };

export default async function SpinPage({ params }: Props) {
  await params;

  const messages = await getMessages();
  const raw = messages.spin as { prizes?: unknown } | undefined;
  const prizes = raw?.prizes;
  if (!Array.isArray(prizes) || prizes.length !== 8) {
    throw new Error("spin.prizes must be an array of 8 strings");
  }
  const prizeStrings = prizes.map((p) => String(p));

  return (
    <>
      <section className="overflow-x-clip bg-navy py-[40px] pb-12 text-white sm:pb-14 lg:pb-16">
        <div className="mx-auto max-w-content px-4 sm:px-6 lg:px-8">
          <SpinWinContent prizes={prizeStrings} />
        </div>
      </section>
      <div
        className="h-2 w-full bg-white sm:h-2.5"
        aria-hidden
      />
    </>
  );
}
