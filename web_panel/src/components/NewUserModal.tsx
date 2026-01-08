"use client";

import { X, UserPlus, Info, Loader2 } from 'lucide-react';
import { useState, useEffect } from 'react';
import { api } from '../services/api';

interface NewUserModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function NewUserModal({ isOpen, onClose }: NewUserModalProps) {
    // Form state
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        publicId: 'DOC-' + Math.floor(100 + Math.random() * 900),
        sede: '1', // Default ID Sede
        role: 'employee' // Default role
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [sedes, setSedes] = useState<any[]>([]);

    // Reset and Load Sedes on open
    useEffect(() => {
        if (isOpen) {
            setFormData({
                firstName: '',
                lastName: '',
                email: '',
                password: '',
                publicId: 'DOC-' + Math.floor(10000 + Math.random() * 90000),
                sede: '', // Reset, waiting for fetch
                role: 'employee'
            });
            setError('');
            setLoading(false);

            // Fetch available sedes
            api.getSedes().then(data => {
                setSedes(data);
                if (data.length > 0) {
                    // Default to first sede
                    setFormData(prev => ({ ...prev, sede: data[0].idSede.toString() }));
                }
            }).catch(console.error);
        }
    }, [isOpen]);

    const handleCreate = async () => {
        setLoading(true);
        setError('');
        try {
            await api.createUser({
                nombre: formData.firstName,
                apellido: formData.lastName,
                email: formData.email,
                password: formData.password,
                rol: formData.role,
                idSede: Number(formData.sede)
            });
            onClose();
        } catch (err) {
            setError('Error al crear usuario. Verifica los datos.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-slate-800">
                        <h3 className="font-bold text-xl">Crear Nuevo Usuario</h3>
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

                    <div className="grid grid-cols-2 gap-4">
                        {/* Nombre */}
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Nombre <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={formData.firstName}
                                onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                placeholder="Juan"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400"
                            />
                        </div>
                        {/* Apellido */}
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-1.5">Apellido <span className="text-red-500">*</span></label>
                            <input
                                type="text"
                                value={formData.lastName}
                                onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                placeholder="Pérez"
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Email <span className="text-red-500">*</span></label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            placeholder="usuario@empresa.com"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Contraseña <span className="text-red-500">*</span></label>
                        <input
                            type="password"
                            value={formData.password}
                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                            placeholder="Mínimo 8 caracteres"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all placeholder:text-slate-400"
                        />
                    </div>

                    {/* Public ID */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">ID Público <span className="text-red-500">*</span></label>
                        <input
                            type="text"
                            value={formData.publicId}
                            readOnly
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50 text-slate-600 font-mono"
                        />
                        <p className="text-[11px] text-slate-400 mt-1">Este ID será visible en el sistema</p>
                    </div>

                    {/* Sede */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Sede <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <select
                                value={formData.sede}
                                onChange={e => setFormData({ ...formData, sede: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all appearance-none bg-white"
                                disabled={sedes.length === 0}
                            >
                                {sedes.length === 0 && <option value="">No hay sedes creadas</option>}
                                {sedes.map((sede: any) => (
                                    <option key={sede.idSede} value={sede.idSede}>
                                        {sede.nombreSede}
                                    </option>
                                ))}
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                            </div>
                        </div>
                    </div>

                    {/* Rol */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">Rol <span className="text-red-500">*</span></label>
                        <div className="relative">
                            <select
                                value={formData.role}
                                onChange={e => setFormData({ ...formData, role: e.target.value })}
                                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-400 outline-none transition-all appearance-none bg-white"
                            >
                                <option value="employee">Empleado</option>
                                <option value="supervisor">Supervisor</option>
                                <option value="admin">Administrador</option>
                            </select>
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6" /></svg>
                            </div>
                        </div>
                    </div>

                    {/* Info Box */}
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex gap-3 text-blue-700">
                        <Info size={18} className="shrink-0 mt-0.5" />
                        <p className="text-xs leading-relaxed">
                            El usuario recibirá un correo con sus credenciales de acceso. Asegúrate de que el email sea correcto.
                        </p>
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
                        onClick={handleCreate}
                        disabled={loading}
                        className="flex-1 px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200 disabled:opacity-50 flex justify-center items-center gap-2"
                    >
                        {loading && <Loader2 size={18} className="animate-spin" />}
                        {loading ? 'Creando...' : 'Crear Usuario'}
                    </button>
                </div>
            </div>
        </div>
    );
}
