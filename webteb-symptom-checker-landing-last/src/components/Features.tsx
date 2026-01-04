import React from 'react';
import { motion } from 'framer-motion';

export interface Feature {
    icon: React.ReactNode;
    title: string;
    description: string;
}

interface FeaturesProps {
    features: Feature[];
    sectionTitle?: string;
    sectionSubtitle?: string;
}

const Features = ({ features, sectionTitle, sectionSubtitle }: FeaturesProps) => {
    return (
        <section className="py-24 bg-slate-50" dir="rtl">
            <div className="container mx-auto px-4">
                {(sectionTitle || sectionSubtitle) && (
                    <div className="text-center mb-16">
                        {sectionTitle && (
                            <h2 className="text-3xl md:text-4xl font-bold text-[#2b5464] mb-4 font-arabic">
                                {sectionTitle}
                            </h2>
                        )}
                        {sectionSubtitle && (
                            <p className="text-lg text-slate-500 max-w-2xl mx-auto font-arabic">
                                {sectionSubtitle}
                            </p>
                        )}
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.slice(0, 3).map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group"
                        >
                            <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#e3ecf0] text-[#16c1f5] group-hover:bg-[#16c1f5] group-hover:text-white transition-colors duration-300 shadow-inner">
                                <div className="text-3xl">
                                    {feature.icon}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold text-[#2b5464] mb-3 font-arabic">
                                {feature.title}
                            </h3>
                            <p className="text-slate-500 font-arabic leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
