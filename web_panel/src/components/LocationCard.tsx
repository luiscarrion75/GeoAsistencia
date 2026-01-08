import { Building, MapPin, Target, Users, Edit, Power, Trash2 } from 'lucide-react';

interface LocationCardProps {
    name: string;
    address: string;
    coords: { lat: number, lng: number };
    radius: number;
    usersCount: number;
    isActive: boolean;
    onEdit?: () => void;
}

export function LocationCard({ name, address, coords, radius, usersCount, isActive, onEdit }: LocationCardProps) {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-shadow">

            {/* Icon & Info */}
            <div className="flex gap-4">
                <div className={`p-3 rounded-lg h-fit ${isActive ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-400'}`}>
                    <Building size={24} />
                </div>

                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <h3 className="font-bold text-slate-800 text-lg">{name}</h3>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-500'
                            }`}>
                            {isActive ? 'Activa' : 'Inactiva'}
                        </span>
                    </div>

                    <p className="text-slate-600 text-sm">{address}</p>

                    <div className="flex items-center gap-4 text-xs text-slate-500 mt-2">
                        <span className="flex items-center gap-1 font-mono bg-slate-50 px-1.5 py-0.5 rounded">
                            <MapPin size={12} /> {coords.lat}, {coords.lng}
                        </span>
                        <span className="flex items-center gap-1">
                            <Target size={12} /> Radio: {radius}m
                        </span>
                        <span className="flex items-center gap-1">
                            <Users size={12} /> {usersCount} usuarios
                        </span>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2 border-t pt-4 md:border-t-0 md:pt-0">
                <button className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold transition-colors ${isActive
                    ? 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                    : 'bg-green-50 text-green-700 hover:bg-green-100'
                    }`}>
                    <Power size={14} />
                    {isActive ? 'Desactivar' : 'Activar'}
                </button>

                <button
                    onClick={onEdit}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
                >
                    <Edit size={14} />
                    Editar
                </button>
            </div>

        </div>
    );
}
