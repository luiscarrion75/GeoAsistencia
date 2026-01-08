import { Users, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

export function AttendanceSummary() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            {/* Total */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Total Empleados</p>
                    <h3 className="text-2xl font-bold text-slate-800">8</h3>
                </div>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Users size={20} />
                </div>
            </div>

            {/* Inside */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Dentro de Zona</p>
                    <h3 className="text-2xl font-bold text-green-600">4</h3>
                </div>
                <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                    <CheckCircle2 size={20} />
                </div>
            </div>

            {/* Outside */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Fuera de Zona</p>
                    <h3 className="text-2xl font-bold text-red-600">2</h3>
                </div>
                <div className="p-2 bg-red-50 text-red-600 rounded-lg">
                    <XCircle size={20} />
                </div>
            </div>

            {/* No Mark */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Sin Marcar</p>
                    <h3 className="text-2xl font-bold text-slate-600">2</h3>
                </div>
                <div className="p-2 bg-slate-50 text-slate-500 rounded-lg">
                    <Clock size={20} />
                </div>
            </div>

            {/* Punctuality */}
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div>
                    <p className="text-xs font-semibold text-slate-500 mb-1">Puntualidad</p>
                    <h3 className="text-2xl font-bold text-blue-600">67%</h3>
                </div>
                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <AlertCircle size={20} />
                </div>
            </div>
        </div>
    );
}
