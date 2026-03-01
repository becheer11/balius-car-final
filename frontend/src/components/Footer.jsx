import React from 'react';
import { Zap, Star, ZapIcon, Search, Clock } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black pt-24 pb-12 border-t border-[#1a1a1a]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
                    <div className="md:col-span-5 space-y-8">
                        <img src="/logo.png" alt="BALIUS CAR" className="h-8 mb-6" />
                        <p className="text-gray-500 text-lg leading-relaxed max-w-sm">
                            L'expertise automobile au service de votre passion. Nous prenons soin de votre véhicule avec rigueur et professionnalisme.
                        </p>
                        <div className="flex gap-6 mt-8">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all">
                                <Zap size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all">
                                <Star size={18} />
                            </a>
                        </div>
                    </div>

                    <div className="md:col-span-3 space-y-8">
                        <h4 className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em]">Navigation</h4>
                        <ul className="space-y-4">
                            {['Accueil', 'Nos Services', 'À Propos', 'Contact'].map((link) => (
                                <li key={link}>
                                    <a href={link === 'Accueil' ? '/' : `#${link.toLowerCase().replace(' ', '-')}`} className="text-gray-400 hover:text-white font-bold uppercase tracking-widest text-xs transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4 space-y-8">
                        <h4 className="text-red-500 text-[10px] font-black uppercase tracking-[0.4em]">Contact</h4>
                        <ul className="space-y-6">
                            <li className="flex items-start gap-4">
                                <div className="text-red-500 mt-1"><ZapIcon size={16} /></div>
                                <span className="text-gray-400 text-sm font-medium leading-relaxed uppercase tracking-tighter">Tunis, Tunisie <br /> ZI Charguia II</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="text-red-500"><Search size={16} /></div>
                                <span className="text-gray-400 text-sm font-bold tracking-widest">+216 71 000 000</span>
                            </li>
                            <li className="flex items-center gap-4">
                                <div className="text-red-500"><Clock size={16} /></div>
                                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">Lun–Sam : 08h–18h</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-12 border-t border-[#111] flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-gray-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                        © {new Date().getFullYear()} BALIUS CAR. Tous droits réservés.
                    </div>
                    <div className="text-gray-800 text-[10px] font-black uppercase tracking-[0.4em]">
                        Fait avec <span className="text-red-950">❤</span> à Tunis
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
