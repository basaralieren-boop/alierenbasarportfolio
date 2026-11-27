import type { Lang, MinimalPortfolioContent } from '../data/portfolioData';

interface NavbarProps {
  lang: Lang;
  onToggleLang: (lang: Lang) => void;
  content: MinimalPortfolioContent['nav'];
}

export function Navbar({ lang, onToggleLang, content }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white text-zinc-900">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <a
          href="#top"
          className="text-xs font-semibold tracking-[0.18em] text-zinc-900 uppercase sm:text-sm"
        >
          ALI EREN BAŞAR
        </a>

        <nav className="flex items-center gap-6">
          <a
            href="#work"
            className="text-[11px] font-medium tracking-[0.14em] text-zinc-500 transition-colors hover:text-zinc-950"
          >
            {content.work}
          </a>
          <a
            href="#proof"
            className="text-[11px] font-medium tracking-[0.14em] text-zinc-500 transition-colors hover:text-zinc-950"
          >
            {content.proof}
          </a>
          <a
            href="#education"
            className="text-[11px] font-medium tracking-[0.14em] text-zinc-500 transition-colors hover:text-zinc-950"
          >
            {content.education}
          </a>
          <a
            href="#about"
            className="text-[11px] font-medium tracking-[0.14em] text-zinc-500 transition-colors hover:text-zinc-950"
          >
            {content.about}
          </a>

          <button
            type="button"
            onClick={() => onToggleLang(lang === 'tr' ? 'en' : 'tr')}
            className="cursor-pointer text-[11px] font-semibold tracking-[0.14em] text-zinc-900 transition-opacity hover:opacity-60"
          >
            {lang === 'tr' ? 'EN' : 'TR'}
          </button>
        </nav>
      </div>
    </header>
  );
}
