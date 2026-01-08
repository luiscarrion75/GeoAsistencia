import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function UserStats() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        markedCount: 0,
        exceptions: 0,
        // derived
        missing: 0
    });

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchData = async () => {
        try {
            const data = await api.getDashboardStats();
            setStats({
                ...data,
                missing: data.totalUsers - data.markedCount
            });
        } catch (e) {
            console.error(e);
        }
    };

    const cards = [
        { label: 'Total Usuarios', value: stats.totalUsers.toString(), color: 'text-slate-800' },
        { label: 'Marcaron Hoy', value: stats.markedCount.toString(), color: 'text-green-600' },
        { label: 'Con Excepciones', value: stats.exceptions.toString(), color: 'text-orange-500' },
        { label: 'Sin Registro', value: stats.missing.toString(), color: 'text-red-500' },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {cards.map((stat, index) => (
                <div key={index} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
                    <span className={`text-2xl font-bold ${stat.color}`}>{stat.value}</span>
                    <span className="text-sm text-slate-500 font-medium">{stat.label}</span>
                </div>
            ))}
        </div>
    );
}
