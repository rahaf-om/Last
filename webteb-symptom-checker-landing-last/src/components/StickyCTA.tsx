import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Button } from './Button';

interface StickyCTAProps {
    ctaText: string;
    lang: 'ar' | 'en';
}

const StickyCTA = ({ ctaText, lang }: StickyCTAProps) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show button after scrolling down 600px
            if (window.scrollY > 600) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    className={`fixed bottom-6 left-6 right-6 z-50 md:hidden`}
                    dir={lang === 'ar' ? 'rtl' : 'ltr'}
                >
                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full shadow-2xl py-4 text-lg font-bold"
                    >
                        {ctaText}
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default StickyCTA;
