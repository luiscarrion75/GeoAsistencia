"use client";

import { useState, useEffect } from 'react';
import { ArrowLeft, Plus, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { LocationsMap } from '@/components/LocationsMap';
import { LocationCard } from '@/components/LocationCard';
import { NewLocationModal } from '@/components/NewLocationModal';
import { api } from '@/services/api';

export default function LocationsPage() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [sedes, setSedes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingSede, setEditingSede] = useState<any>(null);

    const fetchSedes = async () => {
        try {
            const data = await api.getSedes();
            setSedes(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSedes();
    }, []);

    // Refresh list when modal closes (if created)
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingSede(null);
        fetchSedes();
    };

    const handleEdit = (sede: any) => {
        setEditingSede(sede);
        setIsModalOpen(true);
    };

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
                            <h1 className="text-xl font-bold text-slate-800 leading-none">Gestión de Sedes</h1>
                            <p className="text-xs text-slate-500 mt-1">Configuración de ubicaciones y geocercas</p>
                        </div>
                    </div>

                    <button
                        onClick={() => {
                            setEditingSede(null);
                            setIsModalOpen(true);
                        }}
                        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                    >
                        <Plus size={18} />
                        Nueva Sede
                    </button>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

                {/* Map Section */}
                <section>
                    <h2 className="text-sm font-bold text-slate-700 mb-3">Mapa de Sedes</h2>
                    <LocationsMap />
                </section>

                {/* List Section */}
                <section>
                    <h2 className="text-sm font-bold text-slate-700 mb-3">Sedes Configuradas ({sedes.length})</h2>

                    {loading ? (
                        <div className="flex justify-center p-10">
                            <Loader2 className="animate-spin text-blue-500" />
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {sedes.length > 0 ? sedes.map((sede) => (
                                <LocationCard
                                    key={sede.idSede}
                                    name={sede.nombreSede}
                                    address="Ubicación Georreferenciada" // Backend lacks address field currently
                                    coords={{ lat: Number(sede.latitud), lng: Number(sede.longitud) }}
                                    radius={Number(sede.radioMetros)}
                                    usersCount={0} // Mock for now
                                    isActive={true}
                                    onEdit={() => handleEdit(sede)}
                                />
                            )) : (
                                <div className="text-center p-10 bg-white rounded-xl border border-slate-100 text-slate-400">
                                    No hay sedes registradas.
                                </div>
                            )}
                        </div>
                    )}
                </section>

            </main>

            <NewLocationModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                initialData={editingSede}
            />

        </div>
    );
}
