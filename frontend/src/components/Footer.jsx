import React from 'react';

const Footer = () => {
    return (
        <footer className="py-12 px-6 border-t border-gray-800 bg-black/50 mt-20">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
                <div>
                    <h2 className="text-3xl font-black uppercase text-white italic tracking-tighter">Balius <span className="text-red-500">Garage</span></h2>
                    <p className="text-gray-400 mt-2 max-w-md">The most premium automotive service experience. Professional diagnostics and fast service for your beloved vehicle.</p>
                </div>
                <div className="flex flex-col md:flex-row gap-10">
                    <div>
                        <h4 className="font-bold text-white mb-4">Contact</h4>
                        <p className="text-gray-400">Tunis, Tunisia</p>
                        <p className="text-gray-400">+216 12 345 678</p>
                    </div>
                    <div>
                        <h4 className="font-bold text-white mb-4">Hours</h4>
                        <p className="text-gray-400">Mon - Fri: 09:00 - 17:00</p>
                        <p className="text-gray-400">Sat: 09:00 - 12:00</p>
                    </div>
                </div>
            </div>
            <div className="mt-12 text-center text-gray-500 text-sm">
                &copy; {new Date().getFullYear()} Balius Car Garage. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
