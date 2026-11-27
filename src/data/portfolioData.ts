export type Lang = 'tr' | 'en';

export interface MicroLink {
  label: string;
  title: string;
  href: string;
  external?: boolean;
}

export interface WorkItem {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
}

export interface ProofLinkItem {
  tag: string;
  title: string;
  href: string;
}

export interface MinimalPortfolioContent {
  nav: {
    work: string;
    proof: string;
    education: string;
    about: string;
  };
  hero: {
    title: string;
    portraitTopHeading: string;
    portraitTopLinks: {
      label: string;
      href: string;
    }[];
    microLinks: MicroLink[];
  };
  workSection: {
    heading: string;
    items: WorkItem[];
  };
  proofSection: {
    heading: string;
    subheading: string;
    viewLabel: string;
    items: ProofLinkItem[];
  };
  educationSection: {
    heading: string;
    items: {
      tag: string;
      title: string;
    }[];
  };
  aboutSection: {
    heading: string;
    text: string;
  };
  footer: string;
}

export const portfolioData: Record<Lang, MinimalPortfolioContent> = {
  tr: {
    nav: {
      work: 'PROJELER',
      proof: 'KANITLAR',
      education: 'EĞİTİMLER',
      about: 'HAKKIMDA',
    },
    hero: {
      title: 'Ali Eren Başar • İş Başvuru Portfolyosu',
      portraitTopHeading: 'TESLİM EDİLEN PROJELER',
      portraitTopLinks: [],
      microLinks: [
        {
          label: 'ORTAKLIK AJANSI',
          title: 'CoreFlow Digital →',
          href: 'https://coreflowdigital.com.tr/?lang=tr',
          external: true,
        },
        {
          label: 'KİŞİSEL SAAS',
          title: 'Kişisel SaaS Projelerim →',
          href: '/proof/beauty-panel.html',
          external: true,
        },
        {
          label: 'REKLAM SONUCU',
          title: '486 Lead (6,17 TL) →',
          href: '/proof/meta-ads-performance.jpg',
          external: true,
        },
        {
          label: 'KANITLAR',
          title: 'Kapanan İşler →',
          href: '#proof',
        },
      ],
    },
    workSection: {
      heading: 'Ajans & Teslim Edilen Son Proje',
      items: [
        {
          eyebrow: 'ORTAKLIK • DİJİTAL BÜYÜME AJANSI',
          title: 'CoreFlow Digital',
          description:
            'Ortağımla birlikte kurduğumuz; web geliştirme, WhatsApp/web yapay zeka sohbet botları, CRM, sesli arama otomasyonu ve performans reklam yönetimi sunan ajansımız.',
          href: 'https://coreflowdigital.com.tr/?lang=tr',
          linkLabel: 'coreflowdigital.com.tr →',
        },
        {
          eyebrow: 'TESLİM EDİLEN SON MÜŞTERİ PROJESİ',
          title: 'Trader Hause',
          description:
            'Müşterimiz için sıfırdan tasarlanıp geliştirilen, hızlı ve dönüşüm odaklı son web platformu teslimatımız.',
          href: 'https://www.traderhause.com/',
          linkLabel: 'traderhause.com →',
        },
        {
          eyebrow: 'TESLİM EDİLEN AI OTOMASYON PROJESİ',
          title: 'Instagram AI Chatbot',
          description:
            'Pilates stüdyosu için Python & Gemini AI ile geliştirilen; Instagram DM üzerinden canlı Excel takvimine randevu oluşturan, iptal eden ve güncelleyen yapay zeka asistanı.',
          href: '/proof/instagram-ai-chatbot.html',
          linkLabel: 'Proje Detayı →',
        },
      ],
    },
    proofSection: {
      heading: 'Kapanmış Müşteri & Reklam Kanıtları',
      subheading: 'Tüm ekran görüntüleri sade düzeni korumak adına doğrudan bağlantı olarak sunulmuştur.',
      viewLabel: 'Kanıtı Gör →',
      items: [
        {
          tag: 'KİŞİSEL SAAS',
          title: 'Kişisel SaaS Projelerim — Beauty Takip Paneli (Görsel & Video)',
          href: '/proof/beauty-panel.html',
        },
        {
          tag: 'İÇERİK ÜRETİMİ',
          title: 'İçerik Üretimi İçin Teslim Ettiğim İşler — Video, Kapak, Metin & Ödeme Dekontu (7 Görsel)',
          href: '/proof/content-delivery.html',
        },
        {
          tag: 'META ADS',
          title: '486 başlatılan mesajlaşma — 6,17 TL sonuç başı maliyet (75.346 gösterim)',
          href: '/proof/meta-ads-performance.jpg',
        },
        {
          tag: 'KAPANAN SATIŞ',
          title: '2 dakikalık sesli görüşme sonrası alınan ödeme ve resmi dekont',
          href: '/proof/closed-sale-receipt.jpg',
        },
        {
          tag: 'ANLAŞMA ONAYI',
          title: 'Müşteri kapanış onayı — “Tamam, hayırlı olsun diyeyim kral”',
          href: '/proof/deal-closed-approval.jpg',
        },
        {
          tag: 'MÜŞTERİ YORUMU',
          title: 'Tasarım & tipografi geri bildirimi — “Süper olmuş gerçekten yazı fontları vs eline sağlık”',
          href: '/proof/client-feedback-typography.jpg',
        },
        {
          tag: 'REVİZYON & MEMNUNİYET',
          title: 'Arayüz geri bildirimi — “Bu kısımlar süper olmuş tam istediğim gibi...”',
          href: '/proof/client-feedback-design.jpg',
        },
        {
          tag: 'TOPLANTI TALEBİ',
          title: 'Gelen sıcak müşteri randevusu — “Bu haftaiçi uygunum, yarın 13:00 müsaitim”',
          href: '/proof/inbound-meeting-1.jpg',
        },
        {
          tag: 'KEŞİF GÖRÜŞMESİ',
          title: 'Yeni müşteri görüşme talebi — “Yarın için uygunluğunuz olursa bi 15 dk görüşmek isteriz”',
          href: '/proof/inbound-meeting-2.jpg',
        },
      ],
    },
    educationSection: {
      heading: 'Katıldığım Eğitimler',
      items: [
        {
          tag: 'EĞİTİM / TOPLULUK',
          title: 'DOA (Dijital Otomasyon Ajansı)',
        },
        {
          tag: 'EĞİTİM / PROGRAM',
          title: 'Online Ticaret Üniversitesi',
        },
      ],
    },
    aboutSection: {
      heading: 'HAKKIMDA',
      text: `Türkiye'de doğdum, 8,9 yaşlarımda sosyal medyanın yeni yeni patladığı zaman videlar çekmeye başladım oyun / vlog / yarışma vb. 13 yaşlarımda ilk pazar tecrübemi tattım. ve şieketlerin sosyal medyalarını yönetmek için onlara teklifler sundum. 18 yaşımda ilk şirketimi kurdum artık müşteri kapatma seviyelerine gelmiştim ve ilk işlerimi almaya başladım. 18 yaşımın yarısında ilk ortaklıklarımı yaptım. ve aileden uzak kendi evime çıktım. 19 yaşımda yapay zekanın çıkmasıyla kendi ai ekibimi ve girişimlerimi oldukça hızlandırdım. daha yaşım çok gen bu yolları görşüm yaşamış şuan ve bu yollarda geçmiş işi mutfağında öğrenebileceğim hem çalışma arkadaşları ve mentorlar arıyorum.`
    },
    footer: 'Ali Eren Başar',
  },
  en: {
    nav: {
      work: 'WORK',
      proof: 'PROOF',
      education: 'TRAININGS',
      about: 'ABOUT',
    },
    hero: {
      title: 'Ali Eren Başar • Job Application Portfolio',
      portraitTopHeading: 'DELIVERED PROJECTS',
      portraitTopLinks: [],
      microLinks: [
        {
          label: 'PARTNER AGENCY',
          title: 'CoreFlow Digital →',
          href: 'https://coreflowdigital.com.tr/?lang=tr',
          external: true,
        },
        {
          label: 'PERSONAL SAAS',
          title: 'Personal SaaS Projects →',
          href: '/proof/beauty-panel.html',
          external: true,
        },
        {
          label: 'AD RESULTS',
          title: '486 Leads (6.17 TL) →',
          href: '/proof/meta-ads-performance.jpg',
          external: true,
        },
        {
          label: 'PROOF',
          title: 'Closed Deals →',
          href: '#proof',
        },
      ],
    },
    workSection: {
      heading: 'Agency & Latest Delivered Project',
      items: [
        {
          eyebrow: 'PARTNERSHIP • DIGITAL GROWTH AGENCY',
          title: 'CoreFlow Digital',
          description:
            'Co-founded agency delivering web engineering, WhatsApp/web AI chatbots, CRM pipelines, AI voice automation, and performance ad management.',
          href: 'https://coreflowdigital.com.tr/?lang=tr',
          linkLabel: 'coreflowdigital.com.tr →',
        },
        {
          eyebrow: 'LATEST CLIENT DELIVERY',
          title: 'Trader Hause',
          description:
            'End-to-end web platform designed, built, and shipped from scratch for our client.',
          href: 'https://www.traderhause.com/',
          linkLabel: 'traderhause.com →',
        },
        {
          eyebrow: 'DELIVERED AI AUTOMATION PROJECT',
          title: 'Instagram AI Chatbot',
          description:
            'Built with Python & Gemini AI for a pilates studio; handles Instagram DMs and books, cancels, or reschedules appointments directly in a live Excel calendar.',
          href: '/proof/instagram-ai-chatbot.html',
          linkLabel: 'Project Details →',
        },
      ],
    },
    proofSection: {
      heading: 'Closed Client & Ad Proof',
      subheading: 'All screenshots are linked directly to keep the layout clean and minimal.',
      viewLabel: 'View Proof →',
      items: [
        {
          tag: 'PERSONAL SAAS',
          title: 'Personal SaaS Projects — Beauty Follow-Up Panel (UI & Video)',
          href: '/proof/beauty-panel.html',
        },
        {
          tag: 'CONTENT PRODUCTION',
          title: 'Delivered Content Production Work — Videos, Covers, Copy & Payment Receipt (7 Images)',
          href: '/proof/content-delivery.html',
        },
        {
          tag: 'META ADS',
          title: '486 messaging conversations started — 6.17 TL / result (75,346 impressions)',
          href: '/proof/meta-ads-performance.jpg',
        },
        {
          tag: 'CLOSED SALE',
          title: 'Payment receipt delivered immediately after a 2-minute closing call',
          href: '/proof/closed-sale-receipt.jpg',
        },
        {
          tag: 'DEAL APPROVAL',
          title: 'Client deal confirmation — “All good, congrats let’s get started”',
          href: '/proof/deal-closed-approval.jpg',
        },
        {
          tag: 'CLIENT FEEDBACK',
          title: 'Design & typography praise — “Looks super clean, especially the fonts”',
          href: '/proof/client-feedback-typography.jpg',
        },
        {
          tag: 'REVISION',
          title: 'UI feedback — “These sections turned out great, just like I wanted...”',
          href: '/proof/client-feedback-design.jpg',
        },
        {
          tag: 'BOOKED CALL',
          title: 'Inbound meeting scheduled — “Available this weekday, tomorrow 13:00 works”',
          href: '/proof/inbound-meeting-1.jpg',
        },
        {
          tag: 'DISCOVERY CALL',
          title: 'Inbound discovery request — “If available tomorrow, we’d love a 15-min call”',
          href: '/proof/inbound-meeting-2.jpg',
        },
      ],
    },
    educationSection: {
      heading: 'Trainings & Programs',
      items: [
        {
          tag: 'TRAINING / COMMUNITY',
          title: 'DOA (Dijital Otomasyon Ajansı)',
        },
        {
          tag: 'TRAINING / PROGRAM',
          title: 'Online Ticaret Üniversitesi',
        },
      ],
    },
    footer: 'Ali Eren Başar',
  },
};
