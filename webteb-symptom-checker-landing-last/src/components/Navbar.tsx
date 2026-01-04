import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { FaGlobe, FaBars, FaTimes } from 'react-icons/fa';

interface NavbarProps {
    logoUrl: string;
    lang: 'ar' | 'en';
    setLang: (lang: 'ar' | 'en') => void;
    translations: any;
}

const Navbar = ({ logoUrl, lang, setLang, translations }: NavbarProps) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: translations.nav.features, href: '#features' },
        { name: translations.nav.howItWorks, href: '#how-it-works' },
        { name: translations.nav.faq, href: '#faq' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
                }`}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* Logo */}
                <a href="#" className="flex-shrink-0">
                    <img src={logoUrl} alt="Webteb" className="h-8 md:h-10" />
                </a>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className={`font-arabic font-medium transition-colors hover:text-[#16c1f5] ${isScrolled ? 'text-[#2b5464]' : 'text-[#2b5464]'
                                }`}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Actions */}
                <div className="hidden md:flex items-center gap-4">
                    <button
                        onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-slate-200 hover:border-[#16c1f5] hover:text-[#16c1f5] transition-all font-arabic text-sm text-[#2b5464]"
                    >
                        <FaGlobe />
                        <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
                    </button>
                    <Button size="sm">{translations.nav.cta}</Button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                        className="text-[#2b5464] p-2"
                    >
                        <FaGlobe />
                    </button>
                    <button
                        className="text-[#2b5464] text-2xl"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
                    >
                        <div className="px-4 py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="font-arabic text-[#2b5464] text-lg font-medium border-b border-slate-50 pb-2"
                                >
                                    {link.name}
                                </a>
                            ))}
                            <Button className="w-full mt-2">{translations.nav.cta}</Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
