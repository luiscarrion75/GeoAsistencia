import { AlertTriangle } from 'lucide-react';

export function ExceptionList() {
    const exceptions = [
        { id: 'DOC-001', site: 'Sede Central', time: '08:45', type: 'late' },
        { id: 'DOC-015', site: 'Sucursal Norte', time: '09:15', type: 'late' },
        { id: 'DOC-032', site: 'Sede Central', time: '08:30', type: 'absent' },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold text-slate-800">Excepciones Pendientes</h3>
                <button className="text-blue-600 text-sm font-medium hover:underline">Ver todas</button>
            </div>

            <div className="space-y-4">
                {exceptions.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-orange-50/50 rounded-lg border border-orange-100">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-full text-orange-500 shadow-sm">
                                <AlertTriangle size={16} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-slate-800">{item.id}</p>
                                <p className="text-xs text-slate-500">{item.site} • {item.time}</p>
                            </div>
                        </div>
                        <button className="px-4 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors">
                            Revisar
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
