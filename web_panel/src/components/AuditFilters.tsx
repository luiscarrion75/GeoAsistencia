import { RefreshCw } from 'lucide-react';

export function AuditFilters() {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">

                {/* Search */}
                <div className="md:col-span-4">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Buscar Administrador</label>
                    <input
                        type="text"
                        placeholder="Nombre del administrador..."
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400"
                    />
                </div>

                {/* Action Type */}
                <div className="md:col-span-3">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Tipo de Acción</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all">
                        <option>Todas las Acciones</option>
                        <option>Login</option>
                        <option>Revelado de Identidad</option>
                        <option>Creación de Usuario</option>
                        <option>Edición de Sede</option>
                    </select>
                </div>

                {/* Amount/Period */}
                <div className="md:col-span-3">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Período</label>
                    <select className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all">
                        <option>Hoy</option>
                        <option>Ayer</option>
                        <option>Última Semana</option>
                        <option>Último Mes</option>
                    </select>
                </div>

                {/* Refresh Button */}
                <div className="md:col-span-2">
                    <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 font-bold rounded-lg text-sm hover:bg-slate-200 transition-colors">
                        <RefreshCw size={16} />
                        Actualizar
                    </button>
                </div>

            </div>
        </div>
    );
}
