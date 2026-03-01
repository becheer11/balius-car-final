import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Car, User } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass px-6 py-4 flex items-center justify-between mx-4 mt-4 rounded-2xl">
            <Link to="/" className="flex items-center gap-2 group">
                <div className="bg-red-500 p-2 rounded-lg group-hover:rotate-12 transition-transform">
                    <Car className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-black tracking-tighter text-white uppercase italic">
                    Balius
                </span>
            </Link>

            <div className="flex items-center gap-6">
                <NavLink to="/" className={({ isActive }) => `font-semibold transition-colors duration-200 ${isActive ? 'text-red-500' : 'text-gray-400 hover:text-white'}`}>
                    Home
                </NavLink>
                <Link to="/admin/login" className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-xl transition-all border border-gray-700">
                    <User className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-bold text-white">Admin</span>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
