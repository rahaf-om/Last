import { motion } from 'framer-motion';
import { FaClipboardList, FaRobot, FaStethoscope, FaFileMedicalAlt, FaAward } from 'react-icons/fa';
import CountUp from 'react-countup';

interface HowItWorksProps {
    t: any;
    lang: 'ar' | 'en';
}

const HowItWorks = ({ t, lang }: HowItWorksProps) => {
    const steps = [
        { icon: <FaClipboardList className="text-3xl" />, ...t.steps[0] },
        { icon: <FaRobot className="text-3xl" />, ...t.steps[1] },
        { icon: <FaStethoscope className="text-3xl" />, ...t.steps[2] },
        { icon: <FaFileMedicalAlt className="text-3xl" />, ...t.steps[3] }
    ];

    const stats = [
        { value: 136, label: lang === 'ar' ? "عرضاً طبياً مغطى" : "Medical Symptoms Covered", suffix: "" },
        { value: 2557, label: lang === 'ar' ? "سؤالاً ذكياً متفرعاً" : "Smart Branching Questions", suffix: "" },
        { value: 95, label: lang === 'ar' ? "دقة التشخيص الأولية" : "Initial Diagnostic Accuracy", suffix: "%" }
    ];

    return (
        <section
            id="how-it-works"
            className="py-24 bg-white relative overflow-hidden"
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
        >
            {/* Background Subtle Elements */}
            <div className={`absolute top-0 ${lang === 'ar' ? 'right-0' : 'left-0'} w-1/2 h-full bg-[#f8fafc] -z-10 ${lang === 'ar' ? 'skew-x-6 translate-x-32' : '-skew-x-6 -translate-x-32'}`}></div>

            <div className="container mx-auto px-4">
                <div className={`flex flex-col lg:flex-row items-center gap-16 ${lang === 'en' ? 'text-left' : 'text-right'}`}>

                    {/* Left Side: Visual Flow */}
                    <div className="w-full lg:w-3/5">
                        <motion.div
                            initial={{ opacity: 0, x: lang === 'ar' ? 50 : -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <h2 className="text-4xl font-bold text-[#2b5464] mb-8 font-arabic leading-tight">
                                {t.title}
                            </h2>
                            <p className="text-lg text-slate-500 mb-12 font-arabic max-w-xl">
                                {t.description}
                            </p>

                            {/* Vertical Stepper */}
                            <div className="space-y-12 relative">
                                {/* Connecting Line */}
                                <div className={`absolute top-0 ${lang === 'ar' ? 'right-8 mr-[-2px]' : 'left-8 ml-[-2px]'} w-1 h-full bg-slate-100 z-0`}></div>

                                {steps.map((step, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: lang === 'ar' ? 30 : -30 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: index * 0.2 }}
                                        viewport={{ once: true }}
                                        className="relative z-10 flex items-start gap-8"
                                    >
                                        <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-white border-2 border-slate-100 flex items-center justify-center text-[#16c1f5] shadow-lg group-hover:border-[#16c1f5] transition-colors">
                                            {step.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-[#2b5464] mb-2 font-arabic">{step.title}</h3>
                                            <p className="text-slate-500 font-arabic leading-relaxed max-w-md">{step.description}</p>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Badge & Stats */}
                    <div className="w-full lg:w-2/5 flex flex-col items-center">
                        {/* Endorsement Badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, rotate: lang === 'ar' ? -10 : 10 }}
                            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                            transition={{ duration: 1, type: "spring" }}
                            viewport={{ once: true }}
                            className="bg-white p-10 rounded-[4rem] shadow-2xl border border-slate-100 text-center relative mb-16"
                        >
                            <div className="w-48 h-48 mx-auto mb-6 bg-gradient-to-br from-[#2b5464] to-[#16c1f5] rounded-full flex flex-col items-center justify-center text-white relative shadow-inner overflow-hidden border-8 border-slate-50">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="absolute inset-0 border-4 border-dashed border-white/20 rounded-full scale-90"
                                />
                                <FaAward className="text-6xl mb-1 relative z-10" />
                                <div className="text-[10px] uppercase tracking-widest font-bold opacity-80 relative z-10">Harvard Medical</div>
                                <div className="text-[10px] uppercase tracking-widest font-bold opacity-80 relative z-10">Collaboration</div>
                            </div>
                            <h4 className="text-2xl font-bold text-[#2b5464] font-arabic mb-4">
                                {lang === 'ar' ? 'اعتماد طبي عالمي' : 'Global Medical Accreditation'}
                            </h4>
                            <p className="text-slate-500 font-arabic text-sm leading-relaxed">
                                {lang === 'ar'
                                    ? 'محتوى طبي مُحدث ومدقق بالتعاون مع'
                                    : 'Medical content updated and verified in collaboration with'}
                                <br />
                                <span className="text-[#16c1f5] font-bold">Harvard Medical School</span> {lang === 'ar' ? 'و' : '&'} <span className="text-[#16c1f5] font-bold">Mayo Clinic</span>
                            </p>
                        </motion.div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 gap-6 w-full max-w-xs">
                            {stats.map((stat, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.8 + index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="bg-[#2b5464] p-6 rounded-2xl text-center border-b-4 border-[#16c1f5]"
                                >
                                    <div className="text-3xl font-bold text-white mb-1 leading-none">
                                        <CountUp end={stat.value} duration={3} />
                                        <span>{stat.suffix}</span>
                                    </div>
                                    <div className="text-white/70 font-arabic text-sm mt-1">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Dynamic Questioning Logic Highlight */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    viewport={{ once: true }}
                    className={`mt-24 p-8 bg-gradient-to-r from-[#16c1f5]/10 to-transparent rounded-3xl border-[#16c1f5] ${lang === 'ar' ? 'border-r-8' : 'border-l-8'}`}
                >
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="flex-shrink-0 bg-white p-4 rounded-full shadow-md">
                            <FaRobot className="text-4xl text-[#16c1f5]" />
                        </div>
                        <div>
                            <h4 className="text-2xl font-bold text-[#2b5464] mb-3 font-arabic">
                                {lang === 'ar' ? 'منطق الأسئلة الديناميكية' : 'Dynamic Questioning Logic'}
                            </h4>
                            <p className="text-slate-600 font-arabic leading-relaxed">
                                {lang === 'ar'
                                    ? 'يستخدم المحرك خوارزميات "غابة القرار" (Decision Forest) المتقدمة. لا يتم إهدار وقت المستخدم بأسئلة عشوائية؛ فكل إجابة تفتح مساراً طبياً جديداً يستبعد الاحتمالات غير المنطقية ويركز على الأدلة المتزايدة، مما يقلل وقت التشخيص بنسبة 60% مع الحفاظ على أعلى مستويات الدقة.'
                                    : 'The engine uses advanced "Decision Forest" algorithms. Users time is not wasted with random questions; every answer opens a new medical path that excludes illogical possibilities and focuses on mounting evidence, reducing diagnosis time by 60% while maintaining the highest levels of accuracy.'}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HowItWorks;
