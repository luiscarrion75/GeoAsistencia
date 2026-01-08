"use client";

import { ArrowLeft, ShieldCheck, Download, Info } from 'lucide-react';
import Link from 'next/link';
import { AuditStats } from '@/components/AuditStats';
import { AuditFilters } from '@/components/AuditFilters';
import { AuditTable } from '@/components/AuditTable';

export default function AuditPage() {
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
                            <h1 className="text-xl font-bold text-slate-800 leading-none">Registro de Auditoría</h1>
                            <p className="text-xs text-slate-500 mt-1">Trazabilidad completa - Cumplimiento LOPDP Ecuador</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors">
                            <Download size={16} />
                            Exportar
                        </button>

                        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg border border-blue-100">
                            <ShieldCheck size={16} />
                            <span className="text-sm font-bold">Auditoría Activa</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Info Box */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex gap-3 text-blue-800 mb-8">
                    <Info className="shrink-0 mt-0.5" size={20} />
                    <div>
                        <h4 className="font-bold text-sm mb-1">Registro de Auditoría - LOPDP Ecuador</h4>
                        <p className="text-xs opacity-90 leading-relaxed">
                            Todos los accesos a datos personales son registrados automáticamente. Este registro cumple con los requisitos de trazabilidad establecidos en la Ley Orgánica de Protección de Datos Personales.
                        </p>
                    </div>
                </div>

                <AuditFilters />
                <AuditStats />
                <AuditTable />

            </main>
        </div>
    );
}
