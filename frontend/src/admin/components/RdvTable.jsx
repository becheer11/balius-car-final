import React, { useState, useEffect } from 'react';
import {
    Filter,
    Search,
    Eye,
    Check,
    X,
    Trash2,
    MessageSquare,
    Phone,
    Calendar,
    Car,
    Zap,
    Search as SearchIcon,
    Cog,
    AlertCircle
} from 'lucide-react';
import api from '../../utils/api';
import { format } from 'date-fns';

const RdvTable = ({ onUpdate }) => {
    const [appointments, setAppointments] = useState([]);
    const [filterPoste, setFilterPoste] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    const [loading, setLoading] = useState(true);
    const [viewing, setViewing] = useState(null);

    useEffect(() => {
        fetchAppointments();
    }, [filterPoste, filterStatus]);

    const fetchAppointments = async () => {
        setLoading(true);
        try {
            const params = {};
            if (filterPoste) params.poste = filterPoste;
            if (filterStatus) params.status = filterStatus;
            const { data } = await api.get('/rdv', { params });
            setAppointments(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleConfirm = async (id) => {
        try {
            await api.put(`/rdv/${id}/confirm`);
            fetchAppointments();
            onUpdate();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to confirm');
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm("Are you sure you want to cancel and delete this appointment?")) return;
        try {
            await api.delete(`/rdv/${id}`);
            fetchAppointments();
            onUpdate();
        } catch (err) {
            alert(err.response?.data?.message || 'Failed to cancel');
        }
    };

    const getPosteIcon = (p) => {
        if (p === 'Fast service') return <Zap className="w-4 h-4 text-blue-400" />;
        if (p === 'Diagnostics') return <SearchIcon className="w-4 h-4 text-purple-400" />;
        if (p === 'Engine Replacement') return <Cog className="w-4 h-4 text-orange-400" />;
        return <MessageSquare className="w-4 h-4 text-teal-400" />;
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h2 className="text-2xl font-black text-white uppercase italic tracking-tighter">Recent Appointments</h2>
                    <p className="text-sm text-gray-500 font-bold uppercase tracking-widest mt-1">Manage and moderate bookings</p>
                </div>

                <div className="flex flex-wrap gap-3">
                    <select
                        className="bg-gray-800 border-gray-700 text-white rounded-xl px-4 py-2 text-sm font-bold outline-none focus:border-red-500"
                        value={filterPoste}
                        onChange={e => setFilterPoste(e.target.value)}
                    >
                        <option value="">All Services</option>
                        <option value="Fast service">Fast Service</option>
                        <option value="Diagnostics">Diagnostics</option>
                        <option value="Engine Replacement">Engine Replacement</option>
                        <option value="Reclamation">Reclamation</option>
                    </select>
                    <select
                        className="bg-gray-800 border-gray-700 text-white rounded-xl px-4 py-2 text-sm font-bold outline-none focus:border-red-500"
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                    >
                        <option value="">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto rounded-3xl border border-gray-800">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-800/50 text-gray-400 text-[10px] font-black uppercase tracking-widest border-b border-gray-800">
                            <th className="px-6 py-4">Client</th>
                            <th className="px-6 py-4">Service</th>
                            <th className="px-6 py-4">Vehicle</th>
                            <th className="px-6 py-4">Date & Time</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800 text-sm">
                        {loading ? (
                            <tr><td colSpan="6" className="px-6 py-12 text-center text-gray-500 font-bold">Loading appointments...</td></tr>
                        ) : appointments.length === 0 ? (
                            <tr><td colSpan="6" className="px-6 py-12 text-center text-gray-500 font-bold">No appointments found.</td></tr>
                        ) : appointments.map((r) => (
                            <tr key={r.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="font-bold text-white">{r.first_name} {r.last_name}</div>
                                    <div className="text-xs text-gray-500 flex items-center gap-1 mt-1 font-bold tracking-tight">
                                        <Phone className="w-3 h-3" /> {r.phone}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 font-bold text-white whitespace-nowrap">
                                        {getPosteIcon(r.poste)} {r.poste}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="font-bold text-red-500 tracking-tighter uppercase italic">{r.matricule}</div>
                                    <div className="text-xs text-gray-400 mt-1 font-bold">{r.model} • {r.motor_type}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-white font-bold">{format(new Date(r.date_rdv), 'MMM d, yyyy')}</div>
                                    <div className="text-xs text-gray-500 font-bold">{format(new Date(r.date_rdv), 'HH:mm')}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${r.type === 1
                                        ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                        : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
                                        }`}>
                                        {r.type === 1 ? 'Confirmed' : 'Pending'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2">
                                        <button
                                            onClick={() => setViewing(r)}
                                            className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-all"
                                            title="View Details"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                        {r.type === 0 && (
                                            <button
                                                onClick={() => handleConfirm(r.id)}
                                                className="p-2 hover:bg-green-500/10 rounded-lg text-green-500 transition-all border border-transparent hover:border-green-500/20"
                                                title="Confirm Appointment"
                                            >
                                                <Check className="w-4 h-4" />
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleCancel(r.id)}
                                            className="p-2 hover:bg-red-500/10 rounded-lg text-red-500 transition-all border border-transparent hover:border-red-500/20"
                                            title="Cancel/Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Viewing Modal */}
            {viewing && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
                    <div className="glass w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[40px] p-8 md:p-12 relative">
                        <button
                            onClick={() => setViewing(null)}
                            className="absolute top-8 right-8 p-2 hover:bg-gray-800 rounded-xl text-gray-400 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="flex flex-col md:flex-row gap-12">
                            <div className="flex-1 space-y-8">
                                <div>
                                    <h3 className="text-12px font-black text-red-500 uppercase tracking-[4px] mb-2">Appointment Details</h3>
                                    <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter">
                                        {viewing.first_name} {viewing.last_name}
                                    </h2>
                                </div>

                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-1">
                                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Phone</div>
                                        <div className="font-bold text-white text-lg">{viewing.phone}</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Service</div>
                                        <div className="font-bold text-white text-lg flex items-center gap-2">
                                            {getPosteIcon(viewing.poste)} {viewing.poste}
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Vehicle Plate</div>
                                        <div className="font-bold text-red-500 text-2xl uppercase italic tracking-tighter">{viewing.matricule}</div>
                                    </div>
                                    <div className="space-y-1">
                                        <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Model & Fuel</div>
                                        <div className="font-bold text-white text-lg">{viewing.model} ({viewing.motor_type})</div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest flex items-center gap-2">
                                        <AlertCircle className="w-3 h-3" /> Issue Description
                                    </div>
                                    <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 italic text-gray-300 leading-relaxed">
                                        "{viewing.description}"
                                    </div>
                                </div>
                            </div>

                            <div className="md:w-72 space-y-6">
                                <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest">vehicle photos</div>
                                <div className="grid grid-cols-2 gap-3">
                                    {viewing.images.length > 0 ? viewing.images.map((img, i) => {
                                        const src = img.startsWith('http') ? img : import.meta.env.VITE_API_URL.replace('/api', '') + img;
                                        return (
                                            <a key={i} href={src} target="_blank" rel="noreferrer">
                                                <img
                                                    src={src}
                                                    className="w-full aspect-square object-cover rounded-xl border border-gray-800 hover:border-red-500 transition-colors"
                                                    alt="Vehicle"
                                                />
                                            </a>
                                        );
                                    }) : (
                                        <div className="col-span-2 py-10 rounded-2xl border border-dashed border-gray-800 text-center text-gray-600 font-bold text-xs uppercase tracking-widest">No images</div>
                                    )}
                                </div>

                                <div className="pt-6 border-t border-gray-800">
                                    <div className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4">status controls</div>
                                    {viewing.type === 0 ? (
                                        <button
                                            onClick={() => { handleConfirm(viewing.id); setViewing(null); }}
                                            className="btn-primary w-full py-4 text-sm"
                                        >
                                            Confirm Booking
                                        </button>
                                    ) : (
                                        <div className="p-4 bg-green-500/10 text-green-400 border border-green-500/20 rounded-xl text-center font-black uppercase text-xs tracking-widest">
                                            Confirmed & Blocked
                                        </div>
                                    )}
                                    <button
                                        onClick={() => { handleCancel(viewing.id); setViewing(null); }}
                                        className="w-full mt-3 py-4 text-xs font-black uppercase tracking-widest text-red-500 hover:bg-red-500/5 rounded-xl border border-transparent hover:border-red-500/20 transition-all"
                                    >
                                        Delete record
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default RdvTable;
