import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

interface FooterProps {
    logoUrl: string;
    lang: 'ar' | 'en';
    t: {
        description: string;
        quickLinks: string;
        link1: string;
        link2: string;
        link3: string;
        link4: string;
        legal: string;
        privacy: string;
        terms: string;
        disclaimer: string;
        contact: string;
        address: string;
        subAddress: string;
        rights: string;
        status: string;
    }
}

const Footer = ({ logoUrl, lang, t }: FooterProps) => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-slate-100 pt-20 pb-10" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand & Info */}
                    <div className={`flex flex-col gap-6 ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                        <img src={logoUrl} alt="Webteb" className={`h-10 w-fit ${lang === 'ar' ? 'ml-auto' : 'mr-auto'}`} />
                        <p className="text-slate-500 font-arabic leading-relaxed text-sm">
                            {t.description}
                        </p>
                        <div className={`flex gap-4 ${lang === 'ar' ? 'justify-start' : 'justify-start'}`}>
                            <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-[#16c1f5] hover:bg-[#16c1f5]/10 rounded-full transition-all">
                                <FaFacebook />
                            </a>
                            <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-[#16c1f5] hover:bg-[#16c1f5]/10 rounded-full transition-all">
                                <FaTwitter />
                            </a>
                            <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-[#16c1f5] hover:bg-[#16c1f5]/10 rounded-full transition-all">
                                <FaLinkedin />
                            </a>
                            <a href="#" className="p-2 bg-slate-50 text-slate-400 hover:text-[#16c1f5] hover:bg-[#16c1f5]/10 rounded-full transition-all">
                                <FaInstagram />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                        <h4 className="text-[#2b5464] font-bold font-arabic mb-6">{t.quickLinks}</h4>
                        <ul className="space-y-4 text-sm font-arabic text-slate-500">
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">{t.link1}</a></li>
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">{t.link2}</a></li>
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">{t.link3}</a></li>
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">{t.link4}</a></li>
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                        <h4 className="text-[#2b5464] font-bold font-arabic mb-6">{t.legal}</h4>
                        <ul className="space-y-4 text-sm font-arabic text-slate-500">
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">{t.privacy}</a></li>
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">{t.terms}</a></li>
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">{t.disclaimer}</a></li>
                            <li><a href="#" className="hover:text-[#16c1f5] transition-colors">HIPAA/GDPR</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className={lang === 'ar' ? 'text-right' : 'text-left'}>
                        <h4 className="text-[#2b5464] font-bold font-arabic mb-6">{t.contact}</h4>
                        <ul className="space-y-4 text-sm font-arabic text-slate-500">
                            <li className={`flex items-center gap-3 ${lang === 'ar' ? 'flex-row' : 'flex-row'}`}>
                                <FaEnvelope className="text-[#16c1f5] flex-shrink-0" />
                                <span>b2b@webteb.com</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <FaPhone className="text-[#16c1f5] flex-shrink-0" />
                                <span dir="ltr">+971 4 000 0000</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaMapMarkerAlt className="text-[#16c1f5] mt-1 flex-shrink-0" />
                                <span>{t.address} <br />{t.subAddress}</span>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-10 border-t border-slate-50 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className={`text-slate-400 font-arabic text-xs ${lang === 'ar' ? 'text-right' : 'text-left'}`}>
                        © {currentYear} WebTeb - {t.rights}
                    </p>
                    <div className="flex gap-8 text-xs font-arabic text-slate-400">
                        <span className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                            {t.status}
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
