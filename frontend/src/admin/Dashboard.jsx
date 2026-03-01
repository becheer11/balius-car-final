import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    Calendar,
    Settings,
    LogOut,
    Clock,
    CheckCircle2,
    Users,
    Search
} from 'lucide-react';
import RdvTable from './components/RdvTable';
import BigCalendar from './components/BigCalendar';
import SettingsPanel from './components/SettingsPanel';
import api from '../utils/api';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('appointments');
    const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0 });
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('admin_token');
        if (!token) navigate('/admin/login');
        fetchStats();
    }, [navigate]);

    const fetchStats = async () => {
        try {
            const { data } = await api.get('/rdv');
            setStats({
                total: data.length,
                pending: data.filter(r => r.type === 0).length,
                confirmed: data.filter(r => r.type === 1).length
            });
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_user');
        navigate('/admin/login');
    };

    const menuItems = [
        { id: 'appointments', label: 'Appointments', icon: LayoutDashboard },
        { id: 'calendar', label: 'Calendar', icon: Calendar },
        { id: 'settings', label: 'Settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen pt-24 pb-12 px-6 lg:px-12 flex flex-col lg:flex-row gap-8 max-w-[1600px] mx-auto">
            {/* Sidebar */}
            <aside className="lg:w-72 flex-shrink-0">
                <div className="glass p-6 rounded-[32px] sticky top-32">
                    <div className="space-y-2 mb-8">
                        {menuItems.map(item => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold transition-all ${activeTab === item.id
                                        ? 'bg-red-500 text-white shadow-lg shadow-red-500/20'
                                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                    }`}
                            >
                                <item.icon className="w-5 h-5" />
                                {item.label}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-4 p-4 rounded-2xl font-bold text-gray-500 hover:text-red-500 hover:bg-red-500/5 transition-all mt-10 border border-transparent hover:border-red-500/20"
                    >
                        <LogOut className="w-5 h-5" />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { label: 'Total Requests', val: stats.total, icon: Users, color: 'blue' },
                        { label: 'Pending Slots', val: stats.pending, icon: Clock, color: 'orange' },
                        { label: 'Confirmed', val: stats.confirmed, icon: CheckCircle2, color: 'green' }
                    ].map((s, i) => (
                        <div key={i} className="glass p-6 rounded-[32px] flex items-center gap-6 group hover:translate-y-[-4px] transition-all">
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-${s.color}-500/10 text-${s.color}-500 border border-${s.color}-500/20`}>
                                <s.icon className="w-8 h-8" />
                            </div>
                            <div>
                                <div className="text-gray-500 font-bold uppercase text-[10px] tracking-widest">{s.label}</div>
                                <div className="text-3xl font-black text-white italic">{s.val}</div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="glass rounded-[40px] p-8 md:p-10 min-h-[600px]">
                    {activeTab === 'appointments' && <RdvTable onUpdate={fetchStats} />}
                    {activeTab === 'calendar' && <BigCalendar />}
                    {activeTab === 'settings' && <SettingsPanel />}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
