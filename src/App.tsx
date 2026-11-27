import { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { WorkAndProof } from './components/WorkAndProof';
import { portfolioData, type Lang } from './data/portfolioData';

export function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const content = portfolioData[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'tr'
        ? 'Ali Eren Başar • İş Başvuru Portfolyosu'
        : 'Ali Eren Başar • Job Application Portfolio';
  }, [lang]);

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar lang={lang} onToggleLang={setLang} content={content.nav} />
      <main>
        <Hero content={content.hero} />
        <WorkAndProof
          work={content.workSection}
          proof={content.proofSection}
          education={content.educationSection}
          footer={content.footer}
        />
      </main>
    </div>
  );
}

export default App;
