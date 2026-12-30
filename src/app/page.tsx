
const sections = [
  {
    emoji: "💌",
    title: "Letters for You",
    description: "Little words, big feelings and everything I want you to know.",
    color: "bg-rose-100",
  },
  {
    emoji: "📸",
    title: "Our Memories",
    description: "A collection of moments that will always make me smile.",
    color: "bg-violet-100",
  },
  {
    emoji: "🌷",
    title: "Whenever You Need Me",
    description: "Open a little letter whenever your heart needs one.",
    color: "bg-orange-100",
  },
  {
    emoji: "🎁",
    title: "Little Surprises",
    description: "Something special might be waiting just for you.",
    color: "bg-emerald-100",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fffaf8] text-[#554451]">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <a href="/" className="text-xl font-bold tracking-tight">
          ♡ Her Little Universe
        </a>
        <span className="rounded-full border border-rose-200 px-4 py-2 text-sm">
          Made with love ✨
        </span>
      </nav>

      <section className="relative mx-auto flex max-w-6xl flex-col items-center px-6 pb-20 pt-16 text-center">
        <div className="absolute left-10 top-20 text-4xl opacity-50">✧</div>
        <div className="absolute right-12 top-36 text-3xl opacity-50">♡</div>

        <div className="mb-7 rounded-full bg-rose-100 px-5 py-2 text-sm text-rose-700">
          A little corner of happiness 🌸
        </div>

        <h1 className="max-w-3xl text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
          Hey, Little
          <span className="block italic text-rose-400">Star! ✨</span>
        </h1>

        <p className="mt-7 max-w-xl text-base leading-8 text-[#897986] sm:text-lg">
          Welcome to your little universe. A place filled with memories,
          little surprises and words that I sometimes forget to say.
        </p>

        <a
          href="#explore"
          className="mt-9 rounded-full bg-[#d985a5] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-rose-200 transition hover:-translate-y-1 hover:bg-[#c66e91]"
        >
          Explore Your Little World ♡
        </a>

        <div className="mt-16 w-full rounded-[2rem] border border-rose-100 bg-gradient-to-br from-rose-100 via-[#f8eafa] to-[#e9eaff] px-6 py-16 shadow-sm sm:py-20">
          <div className="text-5xl">🌙</div>
          <h2 className="mt-6 text-2xl font-semibold sm:text-3xl">
            A little reminder for you
          </h2>
          <p className="mx-auto mt-4 max-w-lg leading-8 text-[#806b82]">
            No matter how busy life gets, no matter how far apart we are,
            you'll always have someone cheering for you.
          </p>
          <div className="mt-6 text-2xl">♡ ♡ ♡</div>
        </div>
      </section>

      <section id="explore" className="mx-auto max-w-6xl px-6 pb-24">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-400">
            Made especially for you
          </p>
          <h2 className="mt-3 text-3xl font-semibold">
            Little things to explore
          </h2>
          <p className="mt-3 text-sm text-[#978898]">
            Every little corner holds something special.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {sections.map((section) => (
            <div
              key={section.title}
              className="group rounded-3xl border border-rose-100 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-rose-100"
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${section.color}`}
              >
                {section.emoji}
              </div>
              <h3 className="mt-6 text-xl font-semibold">
                {section.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#978898]">
                {section.description}
              </p>
              <div className="mt-5 text-sm font-medium text-rose-400">
                Something special awaits →
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-rose-100 px-6 py-10 text-center">
        <p className="text-lg">Made with endless love ♡</p>
        <p className="mt-2 text-xs text-[#a99aa6]">
          A little universe, just for you.
        </p>
      </footer>
    </main>
  );
}
