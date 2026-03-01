import { useState, useEffect } from 'react';
import api from '../utils/api';

export const useSettings = () => {
    const [settings, setSettings] = useState({
        business_hours_start: '09:00',
        business_hours_end: '17:00'
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const { data } = await api.get('/settings');
                // If settings are not set yet, fallback to defaults
                setSettings({
                    business_hours_start: data.business_hours_start || '09:00',
                    business_hours_end: data.business_hours_end || '17:00'
                });
            } catch (error) {
                console.error('Failed to fetch settings', error);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    return { settings, loading };
};
