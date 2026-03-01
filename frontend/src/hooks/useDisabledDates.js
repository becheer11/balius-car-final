import { useState, useEffect } from 'react';
import api from '../utils/api';

export const useDisabledDates = (poste) => {
    const [disabledDates, setDisabledDates] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!poste) return;

        const fetchDisabledDates = async () => {
            try {
                const { data } = await api.get(`/rdv/disabled-dates/${encodeURIComponent(poste)}`);
                setDisabledDates(data); // { dates: [], times: [] }
            } catch (error) {
                console.error('Failed to fetch disabled dates', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDisabledDates();
    }, [poste]);

    return { disabledDates, loading };
};
