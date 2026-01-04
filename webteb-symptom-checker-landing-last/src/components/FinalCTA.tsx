import { motion } from 'framer-motion';
import { Button } from './Button';

const FinalCTA = () => {
    return (
        <section className="py-24 bg-[#2b5464] relative overflow-hidden" dir="rtl">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#16c1f5] opacity-10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>

            <div className="container mx-auto px-4 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 font-arabic leading-relaxed">
                        انضم إلى مئات المؤسسات التي تثق بـ "ويب طب تشيكر" لتقديم أدق التشخيصات الطبية لعملائها. فريقنا جاهز لمساعدتك في عملية الدمج التقني.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Button
                            variant="primary"
                            size="lg"
                            className="w-full sm:w-auto shadow-2xl hover:scale-105 transition-transform"
                        >
                            ابدأ الشراكة الآن
                        </Button>
                        <Button
                            variant="secondary"
                            size="lg"
                            className="w-full sm:w-auto bg-white/10 text-white border-white/20 hover:bg-white/20"
                        >
                            تحدث مع خبراء التقنية
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default FinalCTA;
