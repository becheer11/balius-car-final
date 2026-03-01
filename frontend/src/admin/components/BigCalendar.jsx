import React, { useState, useEffect } from 'react';
import {
    format,
    startOfMonth,
    endOfMonth,
    startOfWeek,
    endOfWeek,
    eachDayOfInterval,
    isSameMonth,
    isSameDay,
    addMonths,
    subMonths
} from 'date-fns';
import { ChevronLeft, ChevronRight, Info } from 'lucide-react';
import api from '../../utils/api';

const BigCalendar = () => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [appointments, setAppointments] = useState([]);
    const [selectedDay, setSelectedDay] = useState(null);

    useEffect(() => {
        fetchAppointments();
    }, [currentMonth]);

    const fetchAppointments = async () => {
        try {
            const { data } = await api.get('/rdv', { params: { status: 'confirmed' } });
            setAppointments(data);
        } catch (err) {
            console.error(err);
        }
    };

    const days = eachDayOfInterval({
        start: startOfWeek(startOfMonth(currentMonth)),
        end: endOfWeek(endOfMonth(currentMonth)),
    });

    const getDayAppointments = (day) => {
        return appointments.filter(r => isSameDay(new Date(r.date_rdv), day));
    };

    const getPosteColor = (p) => {
        if (p === 'Fast service') return 'bg-blue-500';
        if (p === 'Diagnostics') return 'bg-purple-500';
        if (p === 'Engine Replacement') return 'bg-orange-500';
        return 'bg-teal-500';
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">Schedule Overview</h2>
                    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[3px] mt-1">Confirmed appointments monthly view</p>
                </div>
                <div className="flex items-center gap-4 glass p-1 rounded-2xl">
                    <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-3 hover:bg-white/5 rounded-xl transition-all">
                        <ChevronLeft className="w-5 h-5 text-gray-400" />
                    </button>
                    <span className="text-sm font-black uppercase tracking-widest text-white px-4">{format(currentMonth, 'MMMM yyyy')}</span>
                    <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-3 hover:bg-white/5 rounded-xl transition-all">
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-7 gap-px bg-gray-800 rounded-3xl overflow-hidden border border-gray-800">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <div key={d} className="bg-gray-900/80 p-4 text-center text-[10px] font-black text-gray-500 uppercase tracking-widest">{d}</div>
                ))}
                {days.map((day, i) => {
                    const dayAppointments = getDayAppointments(day);
                    const isCurrentMonth = isSameMonth(day, currentMonth);
                    const isToday = isSameDay(day, new Date());

                    return (
                        <div
                            key={i}
                            onClick={() => dayAppointments.length > 0 && setSelectedDay(day)}
                            className={`min-h-[140px] bg-gray-900 p-3 transition-all hover:bg-white/5 cursor-pointer relative ${!isCurrentMonth ? 'opacity-20' : ''}`}
                        >
                            <span className={`text-xs font-black ${isToday ? 'bg-red-500 text-white w-6 h-6 flex items-center justify-center rounded-lg shadow-lg shadow-red-500/30' : 'text-gray-400'}`}>
                                {format(day, 'd')}
                            </span>

                            <div className="mt-3 space-y-1">
                                {dayAppointments.slice(0, 3).map((r, idx) => (
                                    <div key={idx} className={`${getPosteColor(r.poste)} text-[10px] font-black text-white px-2 py-1 rounded-md truncate uppercase tracking-tighter shadow-sm`}>
                                        {r.last_name}
                                    </div>
                                ))}
                                {dayAppointments.length > 3 && (
                                    <div className="text-[10px] font-black text-gray-500 px-1 italic">+{dayAppointments.length - 3} more</div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-800">
                {[
                    { label: 'Fast Service', color: 'bg-blue-500' },
                    { label: 'Diagnostics', color: 'bg-purple-500' },
                    { label: 'Engine Replacement', color: 'bg-orange-500' },
                    { label: 'Reclamation', color: 'bg-teal-500' }
                ].map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${item.color}`}></div>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-tight">{item.label}</span>
                    </div>
                ))}
            </div>

            {selectedDay && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm">
                    <div className="glass w-full max-w-lg rounded-[40px] p-8 md:p-10 relative">
                        <button onClick={() => setSelectedDay(null)} className="absolute top-8 right-8 text-gray-400 hover:text-white transition-colors">
                            <ChevronRight className="w-6 h-6 rotate-45" />
                        </button>
                        <h3 className="text-xl font-black text-white uppercase italic tracking-tighter mb-6">
                            Appointments for {format(selectedDay, 'MMMM do, yyyy')}
                        </h3>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                            {getDayAppointments(selectedDay).map((r, idx) => (
                                <div key={idx} className="bg-gray-800/50 p-4 rounded-2xl border border-gray-700 flex items-center gap-4 group">
                                    <div className={`w-3 h-12 rounded-full ${getPosteColor(r.poste)}`}></div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <div className="font-bold text-white text-lg">{r.first_name} {r.last_name}</div>
                                            <div className="text-sm font-black text-white">{format(new Date(r.date_rdv), 'HH:mm')}</div>
                                        </div>
                                        <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1 flex items-center gap-2">
                                            <span className="text-red-500 italic uppercase">{r.matricule}</span> • {r.poste}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default BigCalendar;
