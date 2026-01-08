"use client";

import { X, AlertTriangle, ShieldAlert } from 'lucide-react';
import { useState, useEffect } from 'react';

interface PrivacyRevealModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export function PrivacyRevealModal({ isOpen, onClose, onConfirm }: PrivacyRevealModalProps) {
    const [justification, setJustification] = useState('');
    const [password, setPassword] = useState('');
    const [isConfirmed, setIsConfirmed] = useState(false);

    // Reset form when opening
    useEffect(() => {
        if (isOpen) {
            setJustification('');
            setPassword('');
            setIsConfirmed(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const canSubmit = justification.length > 10 && password.length > 0 && isConfirmed;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Header */}
                <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-orange-600">
                        <ShieldAlert size={20} />
                        <h3 className="font-bold text-lg">Revelar Identidad del Colaborador</h3>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
                        <X size={20} />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-6">

                    {/* Warning Box */}
                    <div className="bg-red-50 border border-red-100 rounded-lg p-4 flex gap-3">
                        <div className="text-red-600 mt-0.5"><AlertTriangle size={20} /></div>
                        <div>
                            <h4 className="text-sm font-bold text-red-700 uppercase mb-1">Advertencia Legal</h4>
                            <p className="text-sm text-red-600 leading-relaxed">
                                Esta acción será registrada y auditada conforme a LOPDP Ecuador. La identidad se ocultará automáticamente después de 15 segundos.
                            </p>
                        </div>
                    </div>

                    {/* Justification Input */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">
                            Justificación Administrativa (Obligatorio)
                        </label>
                        <textarea
                            value={justification}
                            onChange={(e) => setJustification(e.target.value)}
                            placeholder="Describe detalladamente el motivo administrativo por el cual necesitas acceder a la identidad de este colaborador..."
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none h-24 resize-none transition-all placeholder:text-slate-400"
                        />
                        <p className="text-xs text-slate-400 text-right mt-1">{justification.length}/500 caracteres</p>
                    </div>

                    {/* Password Input */}
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-1.5">
                            Contraseña del Administrador
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingresa tu contraseña de administrador"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-200 focus:border-orange-400 outline-none transition-all placeholder:text-slate-400"
                        />
                    </div>

                    {/* Checkbox */}
                    <label className="flex items-start gap-3 cursor-pointer group">
                        <input
                            type="checkbox"
                            checked={isConfirmed}
                            onChange={(e) => setIsConfirmed(e.target.checked)}
                            className="mt-1 w-4 h-4 rounded border-slate-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
                        />
                        <span className="text-sm text-slate-600 group-hover:text-slate-800 transition-colors select-none">
                            Confirmo que tengo autorización administrativa para acceder a esta información personal y que su uso es estrictamente necesario para funciones operativas legítimas.
                        </span>
                    </label>

                </div>

                {/* Footer */}
                <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col gap-4">
                    <div className="flex justify-end gap-3">
                        <button
                            onClick={onClose}
                            className="px-4 py-2 bg-white border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            onClick={onConfirm}
                            disabled={!canSubmit}
                            className={`px-6 py-2 rounded-lg font-bold text-white transition-all ${canSubmit
                                    ? 'bg-orange-400 hover:bg-orange-500 shadow-lg shadow-orange-200'
                                    : 'bg-slate-300 cursor-not-allowed'
                                }`}
                        >
                            Revelar Identidad
                        </button>
                    </div>
                    <p className="text-xs text-slate-400 text-center">
                        Esta acción será registrada con fecha, hora, justificación y será visible en auditorías
                    </p>
                </div>
            </div>
        </div>
    );
}
