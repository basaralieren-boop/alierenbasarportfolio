import type { MinimalPortfolioContent } from '../data/portfolioData';

interface HeroProps {
  content: MinimalPortfolioContent['hero'];
}

export function Hero({ content }: HeroProps) {
  return (
    <section id="top" className="relative overflow-hidden bg-[#141414] text-white">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-12 lg:py-32">
        <div className="lg:col-span-7">
          <h1 className="text-2xl font-normal tracking-tight text-white sm:text-3xl">
            {content.title}
          </h1>

          <div className="mt-10 border-t border-white/10 pt-7">
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {content.microLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="group block"
                >
                  <span className="block text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
                    {item.label}
                  </span>
                  <span className="mt-1.5 inline-block border-b border-white/25 pb-0.5 text-xs font-medium text-zinc-200 transition-colors group-hover:border-white group-hover:text-white">
                    {item.title}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center lg:col-span-5 lg:items-end">
          <div className="mb-5 text-center lg:text-right">
            <span className="block text-[10px] font-medium tracking-[0.14em] text-zinc-500 uppercase">
              {content.portraitTopHeading}
            </span>
            <div className="mt-1.5 flex flex-wrap items-center justify-center gap-4 lg:justify-end">
              {content.portraitTopLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border-b border-white/25 pb-0.5 text-xs font-medium text-zinc-200 transition-colors hover:border-white hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="relative h-64 w-64 sm:h-80 sm:w-80">
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-amber-500/15 blur-2xl" />
            <div className="relative h-full w-full overflow-hidden rounded-full border border-amber-400/35 bg-zinc-900 shadow-2xl">
              <img
                src="/images/ali-eren-basar.jpg"
                alt="Ali Eren Başar"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
