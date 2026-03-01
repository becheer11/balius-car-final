import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const ServiceCard = ({ title, icon: Icon, description, link, colorClass }) => {
    return (
        <Link
            to={link}
            className="group relative block overflow-hidden rounded-3xl transition-all duration-500 hover:-translate-y-2"
        >
            <div className={`absolute inset-0 bg-gradient-to-br ${colorClass} opacity-10 group-hover:opacity-20 transition-opacity`}></div>
            <div className="glass p-8 h-full flex flex-col items-start gap-6 relative z-10 border-white/5 group-hover:border-red-500/30 transition-colors">
                <div className={`p-4 rounded-2xl bg-gray-800 text-white group-hover:scale-110 transition-transform duration-500 shadow-xl group-hover:bg-red-500`}>
                    <Icon className="w-8 h-8" />
                </div>

                <div>
                    <h3 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-red-500 transition-colors uppercase italic">{title}</h3>
                    <p className="text-gray-400 group-hover:text-gray-300 transition-colors leading-relaxed">{description}</p>
                </div>

                <div className="mt-auto flex items-center gap-2 text-red-500 font-bold group-hover:gap-4 transition-all uppercase text-sm tracking-widest">
                    Book Now <ArrowRight className="w-4 h-4" />
                </div>
            </div>
        </Link>
    );
};

export default ServiceCard;
