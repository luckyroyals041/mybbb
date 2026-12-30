
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Letters", href: "/letters" },
  { label: "Memories", href: "/memories" },
  { label: "Whenever You Need Me", href: "/whenever-you-need-me" },
  { label: "Surprises", href: "/surprises" },
];

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-rose-100/70 bg-[#fffaf8]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-tight text-[#684e60]"
        >
          ♡ Her Little Universe
        </Link>

        <nav
          aria-label="Main navigation"
          className="flex max-w-full flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#897986]"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-rose-500"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

