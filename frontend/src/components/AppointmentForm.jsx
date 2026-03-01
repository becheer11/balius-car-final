import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { setHours, setMinutes, format } from 'date-fns';
import { Upload, X, CheckCircle2, ChevronRight, Car, Fuel, PenTool } from 'lucide-react';
import api from '../utils/api';
import MatriculeInput from './MatriculeInput';
import { useDisabledDates } from '../hooks/useDisabledDates';
import { useSettings } from '../hooks/useSettings';

const AppointmentForm = ({ poste }) => {
    const { disabledDates } = useDisabledDates(poste);
    const { settings } = useSettings();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        phone: '',
        matricule: '',
        model: '',
        motor_type: 'Diesel',
        description: '',
        date_rdv: null,
    });

    const [images, setImages] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [status, setStatus] = useState({ type: '', message: '' });
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length + images.length > 5) {
            return alert("Maximum 5 images allowed");
        }

        const validFiles = files.filter(f => f.size <= 5 * 1024 * 1024);
        if (validFiles.length < files.length) {
            alert("Some images exceed 5MB limit");
        }

        setImages(prev => [...prev, ...validFiles]);
        const newPreviews = validFiles.map(f => URL.createObjectURL(f));
        setPreviews(prev => [...prev, ...newPreviews]);
    };

    const removeImage = (index) => {
        setImages(prev => prev.filter((_, i) => i !== index));
        setPreviews(prev => prev.filter((_, i) => i !== index));
    };

    const uploadToCloudinary = async (file) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || 'balius_uploads');

        const response = await fetch(
            `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`,
            { method: 'POST', body: formData }
        );
        const data = await response.json();
        if (data.error) throw new Error(data.error.message);
        return data.secure_url;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: '', message: '' });

        if (!formData.date_rdv) {
            setStatus({ type: 'error', message: 'Please select a date and time' });
            setLoading(false);
            return;
        }

        try {
            // 1. Upload images to Cloudinary first
            setStatus({ type: 'info', message: 'Uploading images to Cloudinary...' });
            const uploadedUrls = await Promise.all(images.map(img => uploadToCloudinary(img)));

            // 2. Submit everything to our backend
            setStatus({ type: 'info', message: 'Saving your appointment...' });

            const payload = {
                ...formData,
                poste,
                date_rdv: format(formData.date_rdv, 'yyyy-MM-dd HH:mm:ss'),
                cloudinary_images: uploadedUrls
            };

            await api.post('/rdv', payload);

            setStatus({ type: 'success', message: 'Booking successful! Our team will contact you soon.' });
            setFormData({
                first_name: '', last_name: '', phone: '', matricule: '',
                model: '', motor_type: 'Diesel', description: '', date_rdv: null
            });
            setImages([]); setPreviews([]);
        } catch (err) {
            console.error(err);
            setStatus({ type: 'error', message: err.message || err.response?.data?.message || 'Something went wrong' });
        } finally {
            setLoading(false);
        }
    };

    const isDateAllowed = (date) => {
        const day = date.getDay();
        if (day === 0) return false; // Sunday

        const dateStr = format(date, 'yyyy-MM-dd');
        return !disabledDates.dates?.includes(dateStr);
    };

    const isTimeExcluded = (time) => {
        if (!disabledDates.times || (poste !== 'Fast service' && poste !== 'Diagnostics')) return false;

        const timeTS = time.getTime();
        return disabledDates.times.some(dtStr => {
            const confirmedTS = new Date(dtStr).getTime();
            return Math.abs(timeTS - confirmedTS) < 2 * 60 * 1000 * 60; // 2 hours
        });
    };

    const hStart = parseInt(settings.business_hours_start.split(':')[0]);
    const mStart = parseInt(settings.business_hours_start.split(':')[1]);
    const hEnd = parseInt(settings.business_hours_end.split(':')[0]);
    const mEnd = parseInt(settings.business_hours_end.split(':')[1]);

    return (
        <div className="max-w-4xl mx-auto py-20 px-6">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-black text-white uppercase italic tracking-tighter mb-4">
                    Book <span className="text-red-500">{poste}</span>
                </h1>
                <p className="text-gray-400">Fill in the details below to schedule your appointment.</p>
            </div>

            <div className="glass rounded-[32px] overflow-hidden p-8 md:p-12">
                <form onSubmit={handleSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">First Name</label>
                            <input
                                required
                                type="text"
                                placeholder="John"
                                className="input-field"
                                value={formData.first_name}
                                onChange={e => setFormData({ ...formData, first_name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">Last Name</label>
                            <input
                                required
                                type="text"
                                placeholder="Doe"
                                className="input-field"
                                value={formData.last_name}
                                onChange={e => setFormData({ ...formData, last_name: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">Phone Number</label>
                            <PhoneInput
                                country={'tn'}
                                value={formData.phone}
                                onChange={val => setFormData({ ...formData, phone: val })}
                                containerClass="!w-full"
                                inputClass="!w-full !bg-gray-800 !border-gray-700 !text-white !rounded-xl !p-4 !h-[60px] !pl-14 focus:!border-red-500"
                                buttonClass="!bg-gray-800 !border-gray-700 !rounded-l-xl"
                                dropdownClass="!bg-gray-800 !text-white"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-2">
                                <Car className="w-4 h-4 text-red-500" /> Vehicle Plate
                            </label>
                            <MatriculeInput onChange={val => setFormData({ ...formData, matricule: val })} />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">Car Model</label>
                            <input
                                required
                                type="text"
                                placeholder="VW Golf 7"
                                className="input-field"
                                value={formData.model}
                                onChange={e => setFormData({ ...formData, model: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-2">
                                <Fuel className="w-4 h-4 text-red-500" /> Motor Type
                            </label>
                            <select
                                className="input-field bg-gray-800"
                                value={formData.motor_type}
                                onChange={e => setFormData({ ...formData, motor_type: e.target.value })}
                            >
                                <option value="Diesel">Diesel</option>
                                <option value="Essence">Essence</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1 flex items-center gap-2">
                            <PenTool className="w-4 h-4 text-red-500" /> Problem Description
                        </label>
                        <textarea
                            required
                            rows={4}
                            placeholder="Describe the issue with your vehicle..."
                            className="input-field resize-none"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            maxLength={500}
                        />
                        <div className="text-right text-xs text-gray-500 font-bold">{formData.description.length}/500</div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">Select Date & Time</label>
                        <DatePicker
                            selected={formData.date_rdv}
                            onChange={date => setFormData({ ...formData, date_rdv: date })}
                            showTimeSelect
                            minDate={new Date()}
                            filterDate={isDateAllowed}
                            filterTime={isTimeExcluded ? (time => !isTimeExcluded(time)) : undefined}
                            minTime={setHours(setMinutes(new Date(), mStart), hStart)}
                            maxTime={setHours(setMinutes(new Date(), mEnd), hEnd)}
                            dateFormat="MMMM d, yyyy h:mm aa"
                            placeholderText="Click to select a slot"
                            className="input-field"
                            calendarClassName="shadow-2xl border-none"
                        />
                    </div>

                    <div className="space-y-4">
                        <label className="text-sm font-bold text-gray-400 uppercase tracking-widest px-1">Upload Images (Max 5)</label>
                        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                            {previews.map((src, i) => (
                                <div key={i} className="relative group aspect-square rounded-2xl overflow-hidden border border-gray-700">
                                    <img src={src} className="w-full h-full object-cover" alt="Preview" />
                                    <button
                                        type="button"
                                        onClick={() => removeImage(i)}
                                        className="absolute top-2 right-2 bg-red-500 p-1 rounded-lg text-white opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                            {previews.length < 5 && (
                                <label className="aspect-square rounded-2xl border-2 border-dashed border-gray-700 flex flex-col items-center justify-center cursor-pointer hover:border-red-500/50 hover:bg-red-500/5 transition-all text-gray-500 hover:text-red-500">
                                    <Upload className="w-8 h-8 mb-2" />
                                    <span className="text-xs font-bold uppercase tracking-widest">Upload</span>
                                    <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
                                </label>
                            )}
                        </div>
                    </div>

                    {status.message && (
                        <div className={`p-4 rounded-xl flex items-center gap-3 font-bold ${status.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                            {status.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <X className="w-5 h-5" />}
                            {status.message}
                        </div>
                    )}

                    <button
                        disabled={loading}
                        type="submit"
                        className="btn-primary w-full flex items-center justify-center gap-2"
                    >
                        {loading ? 'Processing...' : (
                            <>Schedule Appointment <ChevronRight className="w-5 h-5" /></>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AppointmentForm;
