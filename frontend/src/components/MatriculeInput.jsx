import React, { useState, useEffect } from 'react';

const MatriculeInput = ({ onChange }) => {
    const [country, setCountry] = useState('TN');
    const [part1, setPart1] = useState('');
    const [part2, setPart2] = useState('');
    const [other, setOther] = useState('');

    useEffect(() => {
        if (country === 'TN') {
            onChange(part1 && part2 ? `${part1} Tunis ${part2}` : '');
        } else {
            onChange(other ? `${country} : ${other}` : '');
        }
    }, [country, part1, part2, other]);

    return (
        <div className="space-y-4">
            <div className="flex gap-2">
                {['TN', 'LY', 'DZ', 'Other'].map((c) => (
                    <button
                        key={c}
                        type="button"
                        onClick={() => setCountry(c)}
                        className={`px-4 py-2 rounded-xl border transition-all font-bold text-xs ${country === c
                                ? 'bg-red-500 border-red-500 text-white shadow-lg shadow-red-500/20'
                                : 'bg-gray-800 border-gray-700 text-gray-400 hover:border-gray-600'
                            }`}
                    >
                        {c === 'TN' ? 'Tunisia 🇹🇳' : c === 'LY' ? 'Libya 🇱🇾' : c === 'DZ' ? 'Algeria 🇩🇿' : 'Other 🏳️'}
                    </button>
                ))}
            </div>

            {country === 'TN' ? (
                <div className="flex items-center gap-4 bg-gray-800 p-2 rounded-2xl border border-gray-700">
                    <input
                        type="text"
                        placeholder="123"
                        maxLength={3}
                        value={part1}
                        onChange={(e) => setPart1(e.target.value.replace(/\D/g, ''))}
                        className="bg-transparent text-center text-3xl font-black w-24 outline-none text-white placeholder-gray-600"
                    />
                    <div className="h-12 w-[2px] bg-gray-700"></div>
                    <span className="text-2xl font-black text-red-500 uppercase italic">تونس</span>
                    <div className="h-12 w-[2px] bg-gray-700"></div>
                    <input
                        type="text"
                        placeholder="4567"
                        maxLength={4}
                        value={part2}
                        onChange={(e) => setPart2(e.target.value.replace(/\D/g, ''))}
                        className="bg-transparent text-center text-3xl font-black w-32 outline-none text-white placeholder-gray-600"
                    />
                </div>
            ) : (
                <input
                    type="text"
                    placeholder="Enter plate number..."
                    value={other}
                    onChange={(e) => setOther(e.target.value)}
                    className="input-field"
                />
            )}
        </div>
    );
};

export default MatriculeInput;
