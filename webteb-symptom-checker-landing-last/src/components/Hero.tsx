import React from 'react';
import { Button } from './Button';

interface HeroProps {
    eyebrowText: string;
    headline: string;
    subheadline: string;
    ctaText: string;
    heroImageUrl: string;
    demoButtonText: string;
    partnershipText: string;
    rankingText: string;
    regionText: string;
    lang?: 'ar' | 'en';
}

const Hero: React.FC<HeroProps> = ({
    eyebrowText,
    headline,
    subheadline,
    ctaText,
    heroImageUrl,
    demoButtonText,
    partnershipText,
    rankingText,
    regionText,
    lang = 'ar'
}) => {
    return (
        <section className="relative w-full overflow-hidden bg-white pt-24 pb-20 lg:pt-32 lg:pb-32" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            {/* Dynamic Background Accents */}
            <div className={`absolute top-0 ${lang === 'ar' ? 'right-0' : 'left-0'} -mr-24 -mt-24 h-96 w-96 rounded-full bg-[#16c1f5]/5 blur-3xl`} />
            <div className={`absolute top-1/2 ${lang === 'ar' ? 'left-0' : 'right-0'} -ml-24 h-64 w-64 rounded-full bg-slate-100 blur-3xl`} />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row lg:items-center lg:gap-16">

                    {/* Content Side */}
                    <div className={`w-full lg:w-3/5 ${lang === 'ar' ? 'text-right' : 'text-left'} order-2 lg:order-1`}>
                        <span className="inline-flex items-center gap-2 rounded-lg bg-[#16c1f5]/10 px-4 py-2 text-sm font-bold text-[#16c1f5] font-arabic mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16c1f5] opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16c1f5]"></span>
                            </span>
                            {eyebrowText}
                        </span>

                        <h1 className="text-4xl font-black tracking-tight text-[#2b5464] sm:text-5xl lg:text-7xl font-arabic leading-[1.15]">
                            {headline}
                        </h1>

                        <p className="mt-8 text-xl lg:text-2xl text-slate-600 font-arabic leading-relaxed max-w-3xl">
                            {subheadline}
                        </p>

                        <div className={`mt-12 flex flex-wrap gap-4 ${lang === 'ar' ? 'justify-start' : 'justify-start'}`}>
                            <Button variant="primary" size="lg" className="px-10 py-5 text-xl">
                                {ctaText}
                            </Button>

                            <Button variant="outline" size="lg" className="px-10 py-5 text-xl">
                                {demoButtonText}
                            </Button>
                        </div>

                        {/* B2B Credibility Badges */}
                        <div className="mt-16 pt-8 border-t border-slate-100">
                            <p className="text-sm font-bold text-slate-400 font-arabic mb-6 uppercase tracking-widest">{partnershipText}</p>
                            <div className={`flex flex-wrap gap-8 opacity-40 grayscale grayscale-0 transition-all duration-500 hover:grayscale-[0] items-center ${lang === 'ar' ? 'justify-start' : 'justify-start'}`}>
                                <span className="text-lg font-bold text-[#2b5464]">Harvard Medical School</span>
                                <span className="text-lg font-bold text-[#2b5464]">Mayo Clinic</span>
                                <span className="text-lg font-bold text-[#2b5464]">UCLA Health</span>
                            </div>
                        </div>
                    </div>

                    {/* Image Side */}
                    <div className="w-full lg:w-2/5 order-1 lg:order-2 mb-12 lg:mb-0">
                        <div className="relative">
                            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-[#16c1f5]/20 to-transparent blur-2xl" />
                            <div className="relative overflow-hidden rounded-[2rem] shadow-[0_32px_64px_-16px_rgba(43,84,100,0.25)] border border-white/20">
                                <img
                                    src={heroImageUrl}
                                    alt="Webteb B2B Solution"
                                    className="h-auto w-full object-cover"
                                />
                            </div>

                            {/* Achievement Badge */}
                            <div className={`absolute -bottom-8 ${lang === 'ar' ? '-left-8' : '-right-8'} bg-white p-6 rounded-2xl shadow-2xl border border-slate-50 animate-float hidden md:block`}>
                                <div className={`flex items-center gap-4 ${lang === 'ar' ? 'flex-row' : 'flex-row-reverse'}`}>
                                    <div className="h-14 w-14 rounded-full bg-yellow-400 flex items-center justify-center text-white shadow-inner">
                                        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    </div>
                                    <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                                        <p className="text-xs text-slate-400 font-arabic">{rankingText}</p>
                                        <p className="text-lg font-black text-[#2b5464] font-arabic">{regionText}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Hero;
