"use client";

import { X, Building, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '../services/api';

interface NewLocationModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialData?: any; // Add initialData for editing
}

export function NewLocationModal({ isOpen, onClose, initialData }: NewLocationModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        lat: '',
        lng: ''
    });
    const [radius, setRadius] = useState(50);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const isEditing = !!initialData;

    useEffect(() => {
        if (isOpen) {
            if (initialData) {
                setFormData({
                    name: initialData.nombreSede,
                    address: initialData.direccion || '',
                    lat: initialData.latitud.toString(),
                    lng: initialData.longitud.toString()
                });
                setRadius(initialData.radioMetros);
            } else {
                setFormData({ name: '', address: '', lat: '', lng: '' });
                setRadius(50);
            }
            setError('');
            setLoading(false);
        }
    }, [isOpen, initialData]);

    const handleSubmit = async () => {
        setLoading(true);
        setError('');
        try {
            const payload = {
                nombreSede: formData.name,
                // direccion: formData.address, // Backend might not support address yet, but sending it just in case or for future
                latitud: parseFloat(formData.lat),
                longitud: parseFloat(formData.lng),
                radioMetros: radius
            };

            if (isEditing) {
                await api.updateSede(initialData.idSede, payload);
            } else {
                await api.createSede(payload);
            }
            onClose();
        } catch (err) {
            setError(isEditing ? 'Error al actualizar sede.' : 'Error al crear sede. Verifica los datos.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-blue-600">
                        <Building size={20} />
                        <h3 className="font-bold text-lg">{isEditing ? 'Editar Sede' : 'Nueva Sede'}</h3>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Scrollable Body */}
                <div className="p-6 space-y-5 overflow-y-auto">

                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm font-medium">
                            {error}
                        </div>
                    )}

                    {/* Name */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Nombre de la Sede <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Ej: Sede Central, Sucursal Norte..."
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400"
                        />
                    </div>

                    {/* Address */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Dirección</label>
                        <input
                            type="text"
                            value={formData.address}
                            onChange={e => setFormData({ ...formData, address: e.target.value })}
                            placeholder="Dirección completa de la sede"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400"
                        />
                    </div>

                    {/* Coords */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Latitud <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={formData.lat}
                                onChange={e => setFormData({ ...formData, lat: e.target.value })}
                                placeholder="-0.1807"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400 font-mono"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Longitud <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={formData.lng}
                                onChange={e => setFormData({ ...formData, lng: e.target.value })}
                                placeholder="-78.4678"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400 font-mono"
                            />
                        </div>
                    </div>

                    {/* Radius Slider */}
                    <div>
                        <div className="flex justify-between items-center mb-1.5">
                            <label className="text-sm font-bold text-slate-700">Radio de Geocerca (metros)</label>
                            <span className="text-sm font-bold text-slate-800">{radius}m</span>
                        </div>
                        <input
                            type="range"
                            min="10"
                            max="200"
                            step="5"
                            value={radius}
                            onChange={(e) => setRadius(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                        <p className="text-xs text-slate-500 mt-1">Área donde los usuarios pueden marcar asistencia</p>
                    </div>

                    {/* Preview Box */}
                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                        <span className="block text-xs font-bold text-slate-500 mb-2">Vista Previa de Geocerca:</span>
                        <div className="w-full h-32 bg-slate-200 rounded-lg relative overflow-hidden flex items-center justify-center">
                            {/* Mock Map Background */}
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-400 to-slate-200"></div>

                            {/* Center Point */}
                            <div className="w-3 h-3 bg-blue-600 rounded-full z-10 border-2 border-white shadow-sm"></div>

                            {/* Radius Circle */}
                            <div
                                className="absolute bg-blue-500/20 border border-blue-500 rounded-full transition-all duration-300"
                                style={{
                                    width: `${radius}px`,
                                    height: `${radius}px`,
                                }}
                            ></div>
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex gap-3">
                    <button
                        onClick={onClose}
                        className="flex-1 px-4 py-2 bg-white border border-slate-300 text-slate-700 font-bold rounded-lg hover:bg-slate-50 transition-colors"
                    >
                        Cancelar
                    </button>
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex-1 px-4 py-2 bg-blue-500 text-white font-bold rounded-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-200 disabled:opacity-50 flex justify-center items-center gap-2"
                    >
                        {loading && <Loader2 size={18} className="animate-spin" />}
                        {loading ? (isEditing ? 'Guardando...' : 'Creando...') : (isEditing ? 'Guardar Cambios' : 'Crear Sede')}
                    </button>
                </div>
            </div>
        </div>
    );
}
