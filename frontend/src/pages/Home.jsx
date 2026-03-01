import React from 'react';
import { Zap, Search, Cog, MessageSquare } from 'lucide-react';
import ServiceCard from '../components/ServiceCard';

const Home = () => {
    const services = [
        {
            title: "Fast Service",
            icon: Zap,
            description: "Oil change, filters, and quick maintenance while you wait.",
            link: "/book/fast-service",
            colorClass: "from-blue-500 to-cyan-500"
        },
        {
            title: "Diagnostics",
            icon: Search,
            description: "Advanced scanning and troubleshooting for electrical and mechanical issues.",
            link: "/book/diagnostics",
            colorClass: "from-purple-500 to-indigo-500"
        },
        {
            title: "Engine Replacement",
            icon: Cog,
            description: "Full engine swaps and overhaul. Spans 3 days for maximum precision.",
            link: "/book/engine-replacement",
            colorClass: "from-orange-500 to-red-500"
        },
        {
            title: "Reclamation",
            icon: MessageSquare,
            description: "Warranty claims and quality assurance follow-ups.",
            link: "/book/reclamation",
            colorClass: "from-teal-500 to-emerald-500"
        }
    ];

    return (
        <div className="pt-32 min-h-screen">
            <section className="px-6 text-center max-w-5xl mx-auto mb-32">
                <h1 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter uppercase mb-6 animate-pulse-slow">
                    Precision <span className="text-red-500">Performance</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    The ultimate care for your vehicle. Expert technicians, state-of-the-art diagnostics, and a commitment to automotive excellence.
                </p>
            </section>

            <section className="px-6 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((s, i) => (
                        <ServiceCard key={i} {...s} />
                    ))}
                </div>
            </section>

            <section className="mt-40 px-6 py-20 bg-gradient-to-b from-transparent to-red-500/5 relative overflow-hidden rounded-[80px]">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <h2 className="text-4xl font-black text-white uppercase italic mb-6">Experience the Difference</h2>
                    <p className="text-gray-400 text-lg mb-10">From quick checkups to complex engine rebuilds, Balius Garage is your trusted partner on the road.</p>
                    <div className="flex flex-wrap justify-center gap-12">
                        {[
                            { val: "15k+", label: "Tasks Done" },
                            { val: "99%", label: "Satisfaction" },
                            { val: "10+", label: "Expert Techs" }
                        ].map((stat, i) => (
                            <div key={i}>
                                <div className="text-4xl font-black text-red-500 italic mb-1">{stat.val}</div>
                                <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
