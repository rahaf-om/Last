import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';

export interface FAQItem {
    question: string;
    answer: string;
}

interface FAQProps {
    items: FAQItem[];
    sectionTitle?: string;
    sectionSubtitle?: string;
    lang?: 'ar' | 'en';
}

const FAQ = ({ items, sectionTitle, sectionSubtitle, lang = 'ar' }: FAQProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section
            id="faq"
            className="py-20 bg-slate-50"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
            <div className="container mx-auto px-4 max-w-3xl">
                {/* Simplified Header */}
                <div className="text-center mb-12">
                    <h2 className="text-2xl md:text-3xl font-bold text-[#2b5464] mb-3 font-arabic">
                        {sectionTitle || (lang === 'ar' ? "الأسئلة الشائعة" : "FAQ")}
                    </h2>
                    <p className="text-slate-500 font-arabic">
                        {sectionSubtitle || (lang === 'ar' ? "إجابات سريعة لاستفساراتك." : "Quick answers to your questions.")}
                    </p>
                </div>

                {/* Accordion List */}
                <div className="space-y-3">
                    {items.map((item, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className={`bg-white rounded-xl border transition-all duration-300 ${isOpen ? 'border-[#16c1f5] shadow-sm' : 'border-slate-100'
                                    }`}
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className={`w-full px-6 py-4 flex items-center justify-between focus:outline-none ${lang === 'ar' ? 'text-right' : 'text-left'}`}
                                >
                                    <span className={`font-bold font-arabic transition-colors ${isOpen ? 'text-[#16c1f5]' : 'text-[#2b5464]'
                                        }`}>
                                        {item.question}
                                    </span>
                                    <div className={`flex-shrink-0 ${lang === 'ar' ? 'mr-4' : 'ml-4'} transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#16c1f5]' : 'text-slate-400'}`}>
                                        {isOpen ? <FaMinus /> : <FaPlus />}
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-6 pb-4 text-slate-600 font-arabic text-sm border-t border-slate-50 pt-3">
                                                {item.answer}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
