
import Link from "next/link";

type SectionPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  emoji: string;
};

export default function SectionPage({
  eyebrow,
  title,
  description,
  emoji,
}: SectionPageProps) {
  return (
    <main className="min-h-[75vh] px-6 py-20">
      <div className="mx-auto max-w-4xl text-center">
        <div className="text-6xl">{emoji}</div>

        <p className="mt-8 text-xs font-semibold uppercase tracking-[0.25em] text-rose-400">
          {eyebrow}
        </p>

        <h1 className="mt-5 text-4xl font-semibold text-[#684e60] sm:text-6xl">
          {title}
        </h1>

        <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-[#897986]">
          {description}
        </p>

        <div className="mx-auto mt-12 max-w-2xl rounded-3xl border border-rose-100 bg-white/80 p-10 shadow-sm">
          <div className="text-4xl">🌷</div>

          <h2 className="mt-5 text-2xl font-semibold">
            Something beautiful is waiting
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#978898]">
            This little corner is being prepared with lots of love.
            Come back soon to discover what's waiting for you.
          </p>
        </div>

        <Link
          href="/"
          className="mt-10 inline-block rounded-full bg-[#d985a5] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#c66e91]"
        >
          Back to Home ♡
        </Link>
      </div>
    </main>
  );
}

