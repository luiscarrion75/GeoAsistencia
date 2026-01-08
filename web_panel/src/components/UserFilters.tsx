"use client";

import { Search, RotateCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function UserFilters() {
    const [sedes, setSedes] = useState<any[]>([]);

    useEffect(() => {
        api.getSedes()
            .then(data => setSedes(data))
            .catch(console.error);
    }, []);

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 w-full">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Buscar por ID</label>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="DOC-001, DOC-002..."
                        className="w-full pl-3 pr-10 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                        disabled
                    />
                </div>
            </div>

            <div className="flex-1 w-full relative">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Filtrar por Sede</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-blue-500 appearance-none bg-white">
                    <option value="">Todas las Sedes</option>
                    {sedes.map((sede: any) => (
                        <option key={sede.idSede} value={sede.idSede}>
                            {sede.nombreSede}
                        </option>
                    ))}
                </select>
                {/* Chevron customizado se podría agregar con CSS, por ahora usamos default */}
            </div>

            <div className="flex-1 w-full">
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Estado del Día</label>
                <select className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm text-slate-600 focus:outline-none focus:border-blue-500 appearance-none bg-white">
                    <option>Todos los Estados</option>
                    <option>Asistencia Normal</option>
                    <option>Excepción</option>
                    <option>Sin Registro</option>
                </select>
            </div>

            <button className="flex items-center justify-center gap-2 px-6 py-2 bg-slate-100 text-slate-600 font-medium rounded-lg hover:bg-slate-200 transition-colors text-sm w-full md:w-auto mt-4 md:mt-0">
                <RotateCw size={16} />
                Actualizar
            </button>
        </div>
    );
}
