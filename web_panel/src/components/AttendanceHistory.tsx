import { CheckCircle2, AlertCircle, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

interface AttendanceHistoryProps {
    idUsuario: number;
}

export function AttendanceHistory({ idUsuario }: AttendanceHistoryProps) {
    const [history, setHistory] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (idUsuario) {
            api.getAttendanceHistory(idUsuario)
                .then(data => setHistory(data))
                .catch(console.error)
                .finally(() => setLoading(false));
        }
    }, [idUsuario]);

    if (loading) return <div className="p-4 text-center text-slate-400">Cargando historial...</div>;

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8">
            <h3 className="text-lg font-bold text-slate-800 mb-6">Historial de Asistencia</h3>

            {history.length === 0 && (
                <div className="text-center py-8 text-slate-500">
                    No hay registros de asistencia.
                </div>
            )}

            <div className="space-y-4">
                {history.map((record, index) => {
                    const dateObj = new Date(record.fecha);
                    const dateStr = dateObj.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
                    const timeStr = dateObj.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });

                    return (
                        <div key={index} className="flex flex-col md:flex-row md:items-center justify-between p-4 border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors">
                            <div className="flex gap-4">
                                <div className="mt-1">
                                    <CheckCircle2 className="text-green-500 bg-green-50 rounded-full" size={20} />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="font-bold text-slate-800 capitalize">{record.tipo} - {timeStr}</span>
                                    </div>
                                    <p className="text-sm text-slate-500 capitalize">{dateStr}</p>
                                </div>
                            </div>

                            <div className={`mt-3 md:mt-0 inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border border-slate-200 bg-slate-50 text-slate-600`}>
                                lat: {record.latitud.toFixed(4)}, lng: {record.longitud.toFixed(4)}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}
