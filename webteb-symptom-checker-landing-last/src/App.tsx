import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import type { Feature } from './components/Features';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import Navbar from './components/Navbar';
import Admin from './components/Admin';
import heroImage from './assets/hero-v2.png';
import { translations as defaultTranslations } from './utils/translations';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const OFFICIAL_LOGO = 'https://static.webteb.net/logo/webteb.png';

function Home() {
  const [lang, setLang] = useState<'ar' | 'en'>(() => {
    return (localStorage.getItem('lang') as 'ar' | 'en') || 'ar';
  });

  // Load translations from localStorage if they exist (for CMS updates)
  const [translations, setTranslations] = useState(() => {
    const saved = localStorage.getItem('cms_translations');
    return saved ? JSON.parse(saved) : defaultTranslations;
  });

  const t = translations[lang];

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.body.style.textAlign = lang === 'ar' ? 'right' : 'left';
  }, [lang]);

  // Listen for storage changes to sync across tabs if needed
  useEffect(() => {
    const handleStorageChange = () => {
      const saved = localStorage.getItem('cms_translations');
      if (saved) setTranslations(JSON.parse(saved));
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Map translations to components
  const featuresData: Feature[] = t.features.items.map((item: any, idx: number) => ({
    ...item,
    icon: idx === 0 ? <span className="text-3xl">🩺</span> : idx === 1 ? <span className="text-3xl">🔒</span> : <span className="text-3xl">🗄️</span>
  }));

  return (
    <div className={`min-h-screen bg-white overflow-x-hidden pb-20 md:pb-0`}>
      <Navbar
        logoUrl={OFFICIAL_LOGO}
        lang={lang}
        setLang={setLang}
        translations={t}
      />

      <div id="hero">
        <Hero
          heroImageUrl={heroImage}
          eyebrowText={t.hero.eyebrow}
          headline={t.hero.headline}
          subheadline={t.hero.subheadline}
          ctaText={t.hero.cta}
          demoButtonText={t.hero.demoBtn}
          partnershipText={t.hero.partnership}
          rankingText={t.hero.ranking}
          regionText={t.hero.region}
          lang={lang}
        />
      </div>

      <div id="features">
        <Features
          features={featuresData}
          sectionTitle={t.features.title}
          sectionSubtitle={t.features.subtitle}
        />
      </div>

      <HowItWorks t={t.howItWorks} lang={lang} />

      <FAQ
        lang={lang}
        items={t.faq.items}
        sectionTitle={t.faq.title}
        sectionSubtitle={t.faq.subtitle}
      />

      <Footer
        logoUrl={OFFICIAL_LOGO}
        lang={lang}
        t={t.footer}
      />

      <StickyCTA lang={lang} ctaText={t.hero.cta} />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  );
}

export default App;
