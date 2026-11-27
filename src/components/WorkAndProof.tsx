import type { MinimalPortfolioContent } from '../data/portfolioData';

interface WorkAndProofProps {
  work: MinimalPortfolioContent['workSection'];
  proof: MinimalPortfolioContent['proofSection'];
  education: MinimalPortfolioContent['educationSection'];
  footer: string;
}

export function WorkAndProof({ work, proof, education, footer }: WorkAndProofProps) {
  return (
    <div className="bg-white text-zinc-900">
      <section id="work" className="border-b border-zinc-200 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-lg font-medium tracking-tight text-zinc-900 sm:text-xl">
            {work.heading}
          </h2>

          <div className="mt-8 space-y-8">
            {work.items.slice(0, 1).map((item) => (
              <div key={item.title} className="border-t border-zinc-200 pt-5">
                <p className="text-[10px] font-medium tracking-[0.14em] text-zinc-400 uppercase">
                  {item.eyebrow}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-zinc-900">{item.title}</h3>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block border-b border-zinc-900 pb-0.5 text-xs font-medium text-zinc-900 transition-opacity hover:opacity-60"
                >
                  {item.linkLabel}
                </a>
              </div>
            ))}

            <div className="grid gap-10 md:grid-cols-2">
              {work.items.slice(1).map((item) => (
                <div key={item.title} className="border-t border-zinc-200 pt-5">
                  <p className="text-[10px] font-medium tracking-[0.14em] text-zinc-400 uppercase">
                    {item.eyebrow}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-zinc-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.description}</p>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block border-b border-zinc-900 pb-0.5 text-xs font-medium text-zinc-900 transition-opacity hover:opacity-60"
                  >
                    {item.linkLabel}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="proof" className="border-b border-zinc-200 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-lg font-medium tracking-tight text-zinc-900 sm:text-xl">
            {proof.heading}
          </h2>
          <p className="mt-1.5 text-sm text-zinc-500">{proof.subheading}</p>

          <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
            {proof.items.map((item) => (
              <div
                key={item.href}
                className="flex flex-col justify-between gap-2 py-4 sm:flex-row sm:items-center sm:gap-6"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
                  <span className="w-36 shrink-0 text-[10px] font-medium tracking-[0.14em] text-zinc-400 uppercase">
                    {item.tag}
                  </span>
                  <span className="text-sm text-zinc-800">{item.title}</span>
                </div>

                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit shrink-0 border-b border-zinc-300 pb-0.5 text-xs font-medium text-zinc-900 transition-colors hover:border-zinc-900"
                >
                  {proof.viewLabel}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="border-b border-zinc-200 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-lg font-medium tracking-tight text-zinc-900 sm:text-xl">
            {education.heading}
          </h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {education.items.map((item) => (
              <div key={item.title} className="border-t border-zinc-200 pt-5">
                <p className="text-[10px] font-medium tracking-[0.14em] text-zinc-400 uppercase">
                  {item.tag}
                </p>
                <h3 className="mt-2 text-base font-semibold text-zinc-900">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-8">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 text-xs text-zinc-400">
          <span>© {new Date().getFullYear()} {footer}</span>
          <span>TR / EN</span>
        </div>
      </footer>
    </div>
  );
}
