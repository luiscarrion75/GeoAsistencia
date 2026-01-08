"use client";

import { Eye, ShieldCheck, User as UserIcon } from 'lucide-react';

interface UserInfoCardProps {
    user: any; // Ideally typed
    isRevealed: boolean;
    onRevealRequest: () => void;
}

export function UserInfoCard({ user, isRevealed, onRevealRequest }: UserInfoCardProps) {
    if (!user) return null;

    // Masked Data
    const maskedName = '***** *****';
    const maskedEmail = '********';
    const maskedPhone = '********';

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 mb-6 relative overflow-hidden">

            {/* Background decoration for revealed state */}
            {isRevealed && (
                <div className="absolute top-0 right-0 p-32 bg-orange-50 rounded-bl-full -mr-16 -mt-16 opacity-50 pointer-events-none"></div>
            )}

            <div className="flex justify-between items-start mb-8 relative z-10">
                <h3 className="text-lg font-bold text-slate-800">Información del Colaborador</h3>

                {!isRevealed && (
                    <button
                        onClick={onRevealRequest}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-50 text-orange-600 hover:bg-orange-100 rounded-lg text-sm font-semibold transition-colors border border-orange-100"
                    >
                        <Eye size={16} />
                        Revelar Identidad
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                {/* Public Information */}
                <div className="space-y-6">
                    <div>
                        <span className="block text-xs uppercase text-slate-400 font-bold tracking-wider mb-1">ID Público</span>
                        <p className="text-xl font-bold text-slate-800">{user.identificadorPublico}</p>
                    </div>
                    <div>
                        <span className="block text-sm text-slate-500 font-medium mb-1">Sede Asignada</span>
                        <p className="text-base text-slate-700">Sede #{user.idSede}</p>
                    </div>
                    <div>
                        <span className="block text-sm text-slate-500 font-medium mb-1">Rol</span>
                        <p className="text-base text-slate-700 capitalize">{user.rol}</p>
                    </div>
                    <div>
                        <span className="block text-sm text-slate-500 font-medium mb-1">Estado</span>
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold border ${user.estado === 'activo' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                            <ShieldCheck size={12} />
                            {user.estado === 'activo' ? 'Activo' : 'Inactivo'}
                        </span>
                    </div>
                </div>

                {/* Private Information (Protected) */}
                <div className="space-y-6">
                    <div className="flex items-center gap-4 mb-6">
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 ${isRevealed ? 'bg-white shadow-md' : 'bg-slate-200'}`}>
                            {isRevealed ? (
                                <UserIcon className="text-slate-600" size={32} />
                            ) : (
                                <UserIcon className="text-slate-400" size={32} />
                            )}
                        </div>

                        {!isRevealed ? (
                            <div className="flex flex-col gap-2">
                                <div className="h-6 w-24 bg-slate-200 rounded animate-pulse"></div>
                                <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                                    <ShieldCheck size={10} /> Identidad oculta
                                </span>
                            </div>
                        ) : (
                            <div className="animate-in slide-in-from-left-2 duration-300">
                                <p className="font-bold text-slate-800 text-lg">{user.nombre} {user.apellido}</p>
                                <p className="text-xs text-slate-500">Identidad revelada</p>
                            </div>
                        )}
                    </div>

                    {/* Fields */}
                    <div className="space-y-6">
                        {/* Email */}
                        <div>
                            <span className="block text-sm text-slate-500 font-medium mb-1">Correo Electrónico</span>
                            {isRevealed ? (
                                <p className="text-base text-slate-700 font-medium animate-in fade-in duration-500">{user.email || 'No registrado'}</p>
                            ) : (
                                <div className="flex items-center gap-1">
                                    <div className="h-5 w-24 bg-slate-200 rounded blur-[2px]"></div>
                                    <span className="text-slate-400">@...</span>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
