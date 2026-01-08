"use client";

import { ArrowLeft, RefreshCw } from 'lucide-react';
import Link from 'next/link';
import { AttendanceSummary } from '@/components/AttendanceSummary';
import { RealTimeList } from '@/components/RealTimeList';
import { DashboardAlerts } from '@/components/DashboardAlerts';

export default function AttendancePage() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-10">

            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold text-slate-800 leading-none">Dashboard de Asistencia</h1>
                            <p className="text-xs text-slate-500 mt-1">sábado, 27 de diciembre de 2025 • 11:56:56 a. m.</p>
                        </div>
                    </div>

                    <button
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                    >
                        <RefreshCw size={18} />
                        Actualizar
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                <AttendanceSummary />

                {/* Filters Bar */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-2 overflow-x-auto">
                        <span className="text-sm font-bold text-slate-700 whitespace-nowrap mr-2">Filtrar por estado:</span>
                        <button className="px-4 py-1.5 rounded-lg bg-blue-600 text-white text-sm font-bold shadow-md shadow-blue-200">Todos</button>
                        <button className="px-4 py-1.5 rounded-lg bg-slate-50 text-slate-600 text-sm font-medium hover:bg-slate-100">Dentro</button>
                        <button className="px-4 py-1.5 rounded-lg bg-slate-50 text-slate-600 text-sm font-medium hover:bg-slate-100">Fuera</button>
                        <button className="px-4 py-1.5 rounded-lg bg-slate-50 text-slate-600 text-sm font-medium hover:bg-slate-100">Sin marcar</button>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-slate-700">Sede:</span>
                        <select className="px-3 py-1.5 border border-slate-300 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-200">
                            <option>Todas las sedes</option>
                            <option>Sede Central</option>
                            <option>Sucursal Norte</option>
                        </select>
                    </div>
                </div>

                <RealTimeList />
                <DashboardAlerts />

            </main>
        </div>
    );
}
