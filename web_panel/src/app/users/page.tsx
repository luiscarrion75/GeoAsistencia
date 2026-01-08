"use client";

import { useState } from 'react';
import { ArrowLeft, ShieldCheck, UserPlus } from 'lucide-react';
import Link from 'next/link';
import { UserStats } from '@/components/UserStats';
import { UserFilters } from '@/components/UserFilters';
import { UserTable } from '@/components/UserTable';
import { NewUserModal } from '@/components/NewUserModal';

export default function UsersPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-10">

            {/* Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold text-slate-800 leading-none">Gestión de Usuarios</h1>
                            </div>
                            <p className="text-xs text-slate-500 mt-1">Control de asistencia y personal</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden md:flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg">
                            <ShieldCheck size={16} className="text-blue-600" />
                            <span className="text-xs font-semibold text-blue-700">Modo Privacidad Activado (LOPDP)</span>
                        </div>

                        <button
                            onClick={() => setIsModalOpen(true)}
                            className="flex items-center gap-2 bg-blue-900 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-800 transition-colors shadow-lg shadow-blue-900/20"
                        >
                            <UserPlus size={18} />
                            Crear Usuario
                        </button>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

                {/* LOPDP Alert */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex gap-3 text-yellow-800">
                    <ShieldCheck className="shrink-0" />
                    <div>
                        <p className="font-bold text-sm">Aviso de Privacidad</p>
                        <p className="text-sm opacity-90">Los datos personales están ofuscados por defecto. El acceso a la identidad real requiere justificación auditada.</p>
                    </div>
                </div>

                <UserStats />
                <UserFilters />
                <UserTable />
            </main>

            <NewUserModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />

        </div>
    );
}
