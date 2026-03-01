import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
    Zap, Search, Settings, Shield, Star,
    ChevronRight, CheckCircle2, ZapIcon,
    ShieldCheck, Clock, Award, Users
} from 'lucide-react';
import { format } from 'date-fns';

const useScrollReveal = () => {
    const [revealed, setRevealed] = useState({});
    const observer = useRef(null);

    useEffect(() => {
        observer.current = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setRevealed(prev => ({ ...prev, [entry.target.id]: true }));
                }
            });
        }, { threshold: 0.1 });

        const sections = document.querySelectorAll('section[id]');
        sections.forEach(section => observer.current.observe(section));

        return () => observer.current.disconnect();
    }, []);

    return (id) => revealed[id];
};

const Home = () => {
    const [isVisible, setIsVisible] = useState(false);
    const isRevealed = useScrollReveal();

    useEffect(() => {
        setIsVisible(true);
    }, []);

    const services = [
        {
            id: 'fast-service',
            title: "Fast Service",
            desc: "Entretien rapide et réparations express. Remise sur route garantie.",
            icon: <Zap className="w-6 h-6 text-red-500" />,
            badge: "2-4 heures",
            path: "/book/fast-service"
        },
        {
            id: 'diagnostics',
            title: "Diagnostics",
            desc: "Analyse électronique avancée de votre véhicule avec équipements de dernière génération.",
            icon: <Search className="w-6 h-6 text-red-500" />,
            badge: "Analyse complète",
            path: "/book/diagnostics"
        },
        {
            id: 'engine-replacement',
            title: "Engine Replacement",
            desc: "Remplacement complet du moteur. Service premium avec pièces certifiées.",
            icon: <Settings className="w-6 h-6 text-red-500" />,
            badge: "3 jours",
            path: "/book/engine-replacement"
        },
        {
            id: 'reclamation',
            title: "Réclamation & Garantie",
            desc: "Service après-vente et gestion des garanties. Votre satisfaction, notre priorité.",
            icon: <Shield className="w-6 h-6 text-red-500" />,
            badge: "SAV",
            path: "/book/reclamation"
        }
    ];

    const stats = [
        { value: "2500+", label: "Clients Satisfaits" },
        { value: "15 Ans", label: "d'Expérience" },
        { value: "4", label: "Services Premium" }
    ];

    const testimonials = [
        {
            text: "Service rapide et professionnel. Mon véhicule a été réparé en moins de 3 heures. Je recommande vivement Balius Car !",
            name: "Ahmed B.",
            location: "Tunis",
            initials: "AB"
        },
        {
            text: "Le diagnostic était précis et le devis transparent. Équipe très compétente et matériel de haute technologie.",
            name: "Sonia M.",
            location: "La Marsa",
            initials: "SM"
        },
        {
            text: "Remplacement moteur effectué dans les délais annoncés. Qualité irréprochable des pièces utilisées.",
            name: "Karim T.",
            location: "Ariana",
            initials: "KT"
        }
    ];

    return (
        <div className="bg-black text-white selection:bg-red-500/30 selection:text-white">

            {/* SECTION 2 — HERO */}
            <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
                {/* Background Video */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <div className="absolute inset-0 bg-black/60 z-10 transition-opacity duration-1000"></div>
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover scale-105 animate-[slow-zoom_20s_ease-in-out_infinite]"
                    >
                        <source src="/vid.mp4" type="video/mp4" />
                    </video>
                    {/* Radial Glow Overlay */}
                    <div className="absolute inset-0 z-20 bg-[radial-gradient(circle_at_center,transparent_0%,black_90%)] opacity-80"></div>
                </div>

                <style>{`
                    @keyframes slow-zoom {
                        0%, 100% { transform: scale(1.05); }
                        50% { transform: scale(1.15); }
                    }
                `}</style>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-30 w-full">
                    {/* Left Content */}
                    <div className="lg:col-span-7 flex flex-col justify-center space-y-8">
                        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 border border-red-500/40 bg-red-500/5 text-red-500 text-xs font-black uppercase tracking-[0.4em] rounded-full backdrop-blur-md">
                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                                Garage Premium · Tunis
                            </span>
                        </div>

                        <h1 className={`font-display lowercase tracking-tighter leading-[0.85] transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <span className="block text-white text-[clamp(60px,8vw,120px)] font-black uppercase italic">Votre voiture,</span>
                            <span className="block text-white text-[clamp(60px,8vw,120px)] font-black uppercase italic">Notre</span>
                            <span className="block text-red-500 text-[clamp(60px,8vw,120px)] font-black uppercase italic drop-shadow-[0_0_30px_rgba(239,68,68,0.3)]">Passion.</span>
                        </h1>

                        <p className={`text-gray-300 text-lg md:text-xl max-w-xl transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            Découvrez une expérience automobile d'élite. Technologie de pointe, précision absolue et service personnalisé au cœur de Tunis.
                        </p>

                        <div className={`w-16 h-0.5 bg-red-500 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'} origin-left`}></div>

                        <div className={`flex flex-wrap gap-4 pt-4 transition-all duration-1000 delay-900 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            <Link
                                to="/book/fast-service"
                                className="bg-red-500 hover:bg-red-600 text-white px-10 py-5 text-sm uppercase tracking-widest font-black rounded-none transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl shadow-red-500/40"
                            >
                                Prendre Rendez-vous →
                            </Link>
                            <a
                                href="#services"
                                className="border border-white/20 hover:border-red-500/50 text-white px-10 py-5 text-sm uppercase tracking-widest font-bold transition-all duration-300 hover:text-red-400 backdrop-blur-md"
                            >
                                Nos Services
                            </a>
                        </div>

                        <div className={`grid grid-cols-3 gap-8 pt-12 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                            {stats.map((s, idx) => (
                                <div key={idx} className="space-y-1 border-l border-white/10 pl-6 first:border-0 first:pl-0">
                                    <div className="font-display text-4xl text-white font-black italic uppercase tracking-tighter">{s.value}</div>
                                    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold font-sans">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right Content — Visual Decor */}
                    <div className="lg:col-span-5 hidden lg:flex items-center justify-center relative">
                        <div className={`relative transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                            {/* CSS Visual Effect */}
                            <div className="w-80 h-80 rounded-full border border-red-500/20 shadow-[0_0_80px_rgba(239,68,68,0.2),inset_0_0_80px_rgba(239,68,68,0.05)] flex items-center justify-center backdrop-blur-sm bg-black/10">
                                <div className="absolute inset-0 border border-red-500/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
                                <div className="absolute inset-[-20px] border border-red-500/5 rounded-full animate-[spin_30s_linear_infinite_reverse]"></div>
                                <img src="/logo2.png" alt="" className="w-40 opacity-60 filter drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 3 — NOS SERVICES */}
            <section id="services" className={`py-32 bg-[#050505] transition-all duration-1000 ${isRevealed('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-20 space-y-4">
                        <span className="text-red-500 text-xs font-black uppercase tracking-[0.4em]">Nos Services</span>
                        <h2 className="font-display text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter">L'Excellence Automobile</h2>
                        <p className="text-gray-400 max-w-xl text-lg">Choisissez le service adapté à votre véhicule parmi nos prestations d'élite.</p>
                        <div className="w-24 h-px bg-gradient-to-r from-red-500 to-transparent"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {services.map((s, idx) => (
                            <Link
                                key={s.id}
                                to={s.path}
                                className={`group bg-[#111] border border-[#1f1f1f] hover:border-red-500/30 rounded-xl p-8 md:p-12 transition-all duration-700 hover:bg-[#161616] hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(239,68,68,0.1)] flex flex-col justify-between delay-[${idx * 100}ms]`}
                            >
                                <div className="space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl group-hover:bg-red-500 group-hover:text-white transition-colors">
                                            {s.icon}
                                        </div>
                                        <span className="bg-red-500/10 text-red-400 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-sm border border-red-500/10">
                                            {s.badge}
                                        </span>
                                    </div>
                                    <h3 className="text-3xl font-black uppercase italic tracking-tighter text-white">{s.title}</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed">{s.desc}</p>
                                </div>
                                <div className="pt-8 flex items-center text-red-400 font-black uppercase tracking-widest text-xs group-hover:gap-2 transition-all">
                                    Réserver <ChevronRight className="w-4 h-4" />
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 4 — POURQUOI NOUS CHOISIR */}
            <section id="about" className={`py-32 bg-[#0a0a0a] relative overflow-hidden transition-all duration-1000 ${isRevealed('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    <div className="space-y-8">
                        <span className="text-red-500 text-xs font-black uppercase tracking-[0.4em]">Pourquoi Nous ?</span>
                        <h2 className="font-display text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter">
                            Qualité. Confiance. <span className="text-red-500">Excellence.</span>
                        </h2>
                        <div className="relative pt-12">
                            <div className="font-display text-[150px] md:text-[200px] text-red-500 leading-none font-black italic lowercase tracking-tighter opacity-100">15+</div>
                            <div className="absolute top-1/2 left-0 -translate-y-1/2 mt-8">
                                <div className="text-white text-3xl font-black uppercase italic tracking-tighter">Années d'Expérience</div>
                                <p className="text-gray-500 text-lg max-w-sm mt-4">Nous allions expertise artisanale et technologies de pointe pour offrir le meilleur à votre véhicule.</p>
                            </div>
                        </div>
                        <img src="/logo2.png" alt="" className="w-32 opacity-15 grayscale mt-12" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
                        {[
                            { title: "Techniciens certifiés", icon: <Award /> },
                            { title: "Équipements dernier cri", icon: <ZapIcon /> },
                            { title: "Pièces d'origine", icon: <ShieldCheck /> },
                            { title: "Réservation 24h/7j", icon: <Clock /> },
                            { title: "Devis transparent", icon: <Users /> },
                            { title: "Service Premium", icon: <Star /> }
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 group cursor-default">
                                <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 group-hover:bg-red-500 group-hover:text-white transition-all transform group-hover:scale-110">
                                    {React.cloneElement(item.icon, { className: "w-5 h-5" })}
                                </div>
                                <span className="text-gray-300 font-bold uppercase tracking-wider text-sm group-hover:text-white transition-colors">{item.title}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 5 — TÉMOIGNAGES */}
            <section id="testimonials" className={`py-32 bg-black transition-all duration-1000 ${isRevealed('testimonials') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20 space-y-4">
                        <span className="text-red-500 text-xs font-black uppercase tracking-[0.4em]">Témoignages</span>
                        <h2 className="font-display text-5xl md:text-6xl font-black text-white uppercase italic tracking-tighter">Ce Que Disent Nos Clients</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((t, idx) => (
                            <div key={idx} className="bg-[#0f0f0f] border border-[#1f1f1f] rounded-2xl p-8 hover:border-red-500/20 transition-all duration-300 hover:bg-[#141414]">
                                <div className="flex gap-1 mb-6">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 text-red-500 fill-red-500" />)}
                                </div>
                                <p className="text-gray-300 text-lg leading-relaxed italic">"{t.text}"</p>
                                <div className="w-8 h-px bg-red-500/40 my-8"></div>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500 font-display text-xl font-black italic uppercase tracking-tighter">
                                        {t.initials}
                                    </div>
                                    <div>
                                        <div className="text-white font-bold uppercase tracking-wider text-sm">{t.name}</div>
                                        <div className="text-gray-500 text-xs font-medium uppercase tracking-widest">{t.location}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 6 — CTA FINAL */}
            <section id="contact" className={`py-32 relative overflow-hidden bg-gradient-to-br from-red-950/20 via-black to-black border-y border-red-900/10 transition-all duration-1000 ${isRevealed('contact') ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border border-red-500/5 rounded-full"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-red-500/10 rounded-full"></div>
                </div>

                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <img src="/logo2.png" alt="" className="w-20 mx-auto opacity-30 mb-8 filter grayscale" />
                    <h2 className="font-display text-6xl md:text-8xl font-black text-white uppercase italic tracking-tighter mb-8 leading-none">
                        Prêt à Confier <br /> Votre Véhicule ?
                    </h2>
                    <p className="text-gray-400 text-xl mb-12 max-w-xl mx-auto">Prenez rendez-vous en ligne en moins de 2 minutes et profitez d'un service d'excellence.</p>

                    <Link
                        to="/book/fast-service"
                        className="inline-block bg-red-500 hover:bg-red-600 text-white px-12 py-6 text-lg uppercase tracking-[0.2em] font-black rounded-none transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(239,68,68,0.3)] hover:shadow-[0_0_70px_rgba(239,68,68,0.5)]"
                    >
                        Prendre Rendez-vous Maintenant
                    </Link>

                    <div className="mt-8 flex items-center justify-center gap-6 text-gray-500 text-xs font-black uppercase tracking-[0.2em]">
                        <span>Disponible 6j/7</span>
                        <span className="w-1 h-1 bg-red-900 rounded-full"></span>
                        <span>08h–18h</span>
                        <span className="w-1 h-1 bg-red-900 rounded-full"></span>
                        <span>Tunis, Tunisie</span>
                    </div>
                </div>
            </section>
        </div>
    );
};


export default Home;
