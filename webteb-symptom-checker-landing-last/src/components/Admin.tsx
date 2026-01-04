import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { translations as defaultTranslations } from '../utils/translations';
import { Button } from './Button';
import { FaSave, FaUndo, FaGlobe, FaChevronRight, FaChevronLeft, FaSignOutAlt, FaLock, FaUser } from 'react-icons/fa';

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [activeTab, setActiveTab] = useState('hero');
    const [activeLang, setActiveLang] = useState<'ar' | 'en'>('ar');
    const [translations, setTranslations] = useState(() => {
        const saved = localStorage.getItem('cms_translations');
        return saved ? JSON.parse(saved) : defaultTranslations;
    });
    const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (username === 'admin' && password === 'admin123') { // Simple mock auth
            setIsAuthenticated(true);
            localStorage.setItem('cms_auth', 'true');
        } else {
            setMessage({ type: 'error', text: 'بيانات الدخول خاطئة / Incorrect Credentials' });
        }
    };

    useEffect(() => {
        if (localStorage.getItem('cms_auth') === 'true') {
            setIsAuthenticated(true);
        }
    }, []);

    const handleLogout = () => {
        setIsAuthenticated(false);
        localStorage.removeItem('cms_auth');
        setUsername('');
        setPassword('');
    };

    const handleSave = () => {
        localStorage.setItem('cms_translations', JSON.stringify(translations));
        setMessage({ type: 'success', text: 'تم حفظ التغييرات بنجاح / Saved Successfully' });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleReset = () => {
        if (window.confirm('هل أنت متأكد من استعادة الإعدادات الافتراضية؟ / Are you sure you want to reset?')) {
            setTranslations(defaultTranslations);
            localStorage.removeItem('cms_translations');
            setMessage({ type: 'success', text: 'تمت استعادة الإعدادات الافتراضية / Reset to defaults' });
            setTimeout(() => setMessage(null), 3000);
        }
    };

    const updateValue = (path: string[], value: string) => {
        const newTranslations = JSON.parse(JSON.stringify(translations));
        let current = newTranslations[activeLang];
        for (let i = 0; i < path.length - 1; i++) {
            current = current[path[i]];
        }
        current[path[path.length - 1]] = value;
        setTranslations(newTranslations);
    };

    const renderInput = (label: string, value: string, path: string[]) => (
        <div className="mb-6">
            <label className="block text-sm font-bold text-[#2b5464] mb-2 uppercase tracking-wide">
                {label}
            </label>
            <textarea
                value={value}
                onChange={(e) => updateValue(path, e.target.value)}
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#16c1f5] focus:ring-2 focus:ring-[#16c1f5]/20 transition-all outline-none text-slate-700 bg-white shadow-sm"
            />
        </div>
    );

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full border border-slate-100"
                >
                    <div className="text-center mb-8">
                        <div className="h-16 w-16 bg-[#16c1f5]/10 rounded-2xl flex items-center justify-center text-[#16c1f5] text-2xl mx-auto mb-4">
                            <FaLock />
                        </div>
                        <h1 className="text-2xl font-bold text-[#2b5464]">لوحة التحكم / CMS</h1>
                        <p className="text-slate-500 mt-2">يرجى تسجيل الدخول لتعديل المحتوى</p>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div className="relative">
                            <FaUser className="absolute top-1/2 right-6 transform -translate-y-1/2 text-slate-400" />
                            <input
                                type="text"
                                placeholder="اسم المستخدم / Username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-6 py-4 pr-12 rounded-2xl border border-slate-200 outline-none focus:border-[#16c1f5] transition-all"
                            />
                        </div>
                        <div className="relative">
                            <FaLock className="absolute top-1/2 right-6 transform -translate-y-1/2 text-slate-400" />
                            <input
                                type="password"
                                placeholder="كلمة المرور / Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-6 py-4 pr-12 rounded-2xl border border-slate-200 outline-none focus:border-[#16c1f5] transition-all"
                            />
                        </div>
                        <Button className="w-full py-4 rounded-2xl">تسجيل الدخول / Login</Button>
                    </form>
                    <div className="mt-6 p-4 bg-slate-50 rounded-xl text-center text-xs text-slate-400">
                        <p>Default Credentials:</p>
                        <p>User: <strong>admin</strong> | Pass: <strong>admin123</strong></p>
                    </div>
                    {message?.type === 'error' && (
                        <p className="mt-4 text-red-500 text-center text-sm">{message.text}</p>
                    )}
                </motion.div>
            </div>
        );
    }

    const t = translations[activeLang];

    return (
        <div className="min-h-screen bg-[#f8fafc] flex">
            {/* Sidebar */}
            <aside className="w-80 bg-[#2b5464] text-white hidden lg:flex flex-col">
                <div className="p-8 border-b border-white/10">
                    <h1 className="text-xl font-bold tracking-tight">WEBTEB CMS</h1>
                    <p className="text-white/50 text-xs mt-1 uppercase tracking-widest">Admin Dashboard</p>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {['hero', 'features', 'howItWorks', 'faq', 'footer', 'nav'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`w-full text-right px-6 py-4 rounded-xl transition-all flex items-center justify-between group ${activeTab === tab ? 'bg-[#16c1f5] text-white shadow-lg' : 'hover:bg-white/5 text-white/70'
                                }`}
                        >
                            <span className="font-arabic font-bold capitalize">{tab.replace(/([A-Z])/g, ' $1')}</span>
                            <FaChevronLeft className={`text-xs transition-transform ${activeTab === tab ? 'translate-x-0' : 'translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} />
                        </button>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10 space-y-4">
                    <button onClick={handleReset} className="w-full px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 transition-colors flex items-center gap-3 text-sm font-bold">
                        <FaUndo /> استعادة الافتراضي
                    </button>
                    <button onClick={handleLogout} className="w-full px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition-colors flex items-center gap-3 text-sm font-bold">
                        <FaSignOutAlt /> تسجيل الخروج
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-w-0">
                {/* Topbar */}
                <header className="bg-white border-b border-slate-200 h-20 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm">
                    <div className="flex items-center gap-4">
                        <h2 className="text-xl font-bold text-[#2b5464] capitalize">{activeTab.replace(/([A-Z])/g, ' $1')} Content</h2>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-slate-100 p-1 rounded-xl flex gap-1">
                            <button
                                onClick={() => setActiveLang('ar')}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeLang === 'ar' ? 'bg-white shadow-sm text-[#16c1f5]' : 'text-slate-400'}`}
                            >
                                العربية
                            </button>
                            <button
                                onClick={() => setActiveLang('en')}
                                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${activeLang === 'en' ? 'bg-white shadow-sm text-[#16c1f5]' : 'text-slate-400'}`}
                            >
                                English
                            </button>
                        </div>
                        <Button size="sm" onClick={handleSave} className="flex items-center gap-2">
                            <FaSave /> حفظ / Save
                        </Button>
                        <a href="/" target="_blank" className="px-4 py-2 rounded-lg bg-[#2b5464] text-white text-xs font-bold hover:bg-[#2b5464]/90 transition-all">
                            معاينة الموقع / Preview
                        </a>
                    </div>
                </header>

                {/* Editor Area */}
                <div className="p-8 max-w-4xl mx-auto w-full">
                    {message && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`p-4 rounded-xl mb-6 text-center text-sm font-bold ${message.type === 'success' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-red-50 text-red-600 border border-red-100'
                                }`}
                        >
                            {message.text}
                        </motion.div>
                    )}

                    <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab + activeLang}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.2 }}
                            >
                                {activeTab === 'hero' && (
                                    <>
                                        {renderInput('Eyebrow', t.hero.eyebrow, ['hero', 'eyebrow'])}
                                        {renderInput('Headline', t.hero.headline, ['hero', 'headline'])}
                                        {renderInput('Sub-headline', t.hero.subheadline, ['hero', 'subheadline'])}
                                        {renderInput('CTA Button', t.hero.cta, ['hero', 'cta'])}
                                        {renderInput('Demo Button', t.hero.demoBtn, ['hero', 'demoBtn'])}
                                        {renderInput('Partnership Text', t.hero.partnership, ['hero', 'partnership'])}
                                        {renderInput('Ranking Badge', t.hero.ranking, ['hero', 'ranking'])}
                                        {renderInput('Region Text', t.hero.region, ['hero', 'region'])}
                                    </>
                                )}

                                {activeTab === 'features' && (
                                    <>
                                        {renderInput('Section Title', t.features.title, ['features', 'title'])}
                                        {renderInput('Section Subtitle', t.features.subtitle, ['features', 'subtitle'])}
                                        <div className="mt-10 pt-10 border-t border-slate-100">
                                            <h3 className="text-lg font-bold text-[#2b5464] mb-6">Feature Cards</h3>
                                            {t.features.items.map((item: any, idx: number) => (
                                                <div key={idx} className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                                    <h4 className="font-bold text-[#16c1f5] mb-4">Feature #{idx + 1}</h4>
                                                    {renderInput('Title', item.title, ['features', 'items', idx.toString(), 'title'])}
                                                    {renderInput('Description', item.description, ['features', 'items', idx.toString(), 'description'])}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}

                                {activeTab === 'howItWorks' && (
                                    <>
                                        {renderInput('Title', t.howItWorks.title, ['howItWorks', 'title'])}
                                        {renderInput('Description', t.howItWorks.description, ['howItWorks', 'description'])}
                                        <div className="mt-10 pt-10 border-t border-slate-100">
                                            <h3 className="text-lg font-bold text-[#2b5464] mb-6">Steps</h3>
                                            {t.howItWorks.steps.map((item: any, idx: number) => (
                                                <div key={idx} className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                                    <h4 className="font-bold text-[#16c1f5] mb-4">Step #{idx + 1}</h4>
                                                    {renderInput('Title', item.title, ['howItWorks', 'steps', idx.toString(), 'title'])}
                                                    {renderInput('Description', item.description, ['howItWorks', 'steps', idx.toString(), 'description'])}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}

                                {activeTab === 'faq' && (
                                    <>
                                        {renderInput('Section Title', t.faq.title, ['faq', 'title'])}
                                        {renderInput('Section Subtitle', t.faq.subtitle, ['faq', 'subtitle'])}
                                        <div className="mt-10 pt-10 border-t border-slate-100">
                                            <h3 className="text-lg font-bold text-[#2b5464] mb-6">Questions \u0026 Answers</h3>
                                            {t.faq.items.map((item: any, idx: number) => (
                                                <div key={idx} className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                                                    <h4 className="font-bold text-[#16c1f5] mb-4">Question #{idx + 1}</h4>
                                                    {renderInput('Question', item.question, ['faq', 'items', idx.toString(), 'question'])}
                                                    {renderInput('Answer', item.answer, ['faq', 'items', idx.toString(), 'answer'])}
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}

                                {activeTab === 'footer' && (
                                    <>
                                        {renderInput('Description', t.footer.description, ['footer', 'description'])}
                                        <div className="grid grid-cols-2 gap-6">
                                            {renderInput('Link 1', t.footer.link1, ['footer', 'link1'])}
                                            {renderInput('Link 2', t.footer.link2, ['footer', 'link2'])}
                                            {renderInput('Link 3', t.footer.link3, ['footer', 'link3'])}
                                            {renderInput('Link 4', t.footer.link4, ['footer', 'link4'])}
                                        </div>
                                        {renderInput('Address', t.footer.address, ['footer', 'address'])}
                                        {renderInput('Copyright Rights', t.footer.rights, ['footer', 'rights'])}
                                    </>
                                )}

                                {activeTab === 'nav' && (
                                    <div className="grid grid-cols-2 gap-6">
                                        {renderInput('Features Link', t.nav.features, ['nav', 'features'])}
                                        {renderInput('How It Works Link', t.nav.howItWorks, ['nav', 'howItWorks'])}
                                        {renderInput('FAQ Link', t.nav.faq, ['nav', 'faq'])}
                                        {renderInput('CTA Button', t.nav.cta, ['nav', 'cta'])}
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Admin;
