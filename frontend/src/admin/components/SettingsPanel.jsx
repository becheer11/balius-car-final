import React, { useState, useEffect } from 'react';
import { Save, Clock, AlertCircle, CheckCircle2 } from 'lucide-react';
import api from '../../utils/api';

const SettingsPanel = () => {
    const [formData, setFormData] = useState({
        business_hours_start: '09:00',
        business_hours_end: '17:00'
    });
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        try {
            const { data } = await api.get('/settings');
            if (data) setFormData(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        try {
            await api.put('/settings', formData);
            setStatus({ type: 'success', message: 'Settings updated successfully' });
        } catch (err) {
            setStatus({ type: 'error', message: 'Failed to update settings' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-2xl space-y-12">
            <div>
                <h2 className="text-3xl font-black text-white uppercase italic tracking-tighter">System settings</h2>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-[3px] mt-1">Configure global garage parameters</p>
            </div>

            <form onSubmit={handleUpdate} className="space-y-10">
                <div className="glass p-10 rounded-[40px] border-white/5 space-y-8">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="bg-red-500/10 p-3 rounded-xl">
                            <Clock className="w-6 h-6 text-red-500" />
                        </div>
                        <div>
                            <h3 className="font-bold text-white text-lg">Business Hours</h3>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Active booking window for clients</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Opening Time</label>
                            <input
                                type="time"
                                className="input-field"
                                value={formData.business_hours_start}
                                onChange={e => setFormData({ ...formData, business_hours_start: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest px-1">Closing Time</label>
                            <input
                                type="time"
                                className="input-field"
                                value={formData.business_hours_end}
                                onChange={e => setFormData({ ...formData, business_hours_end: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                {status.message && (
                    <div className={`p-4 rounded-2xl flex items-center gap-3 font-bold text-sm ${status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}>
                        {status.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                        {status.message}
                    </div>
                )}

                <button
                    disabled={loading}
                    type="submit"
                    className="btn-primary flex items-center gap-3 px-10"
                >
                    {loading ? 'Saving...' : (
                        <>Save Changes <Save className="w-5 h-5" /></>
                    )}
                </button>
            </form>
        </div>
    );
};

export default SettingsPanel;
