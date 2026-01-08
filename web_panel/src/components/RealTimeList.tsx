import { Eye, CheckCircle2, XCircle, Clock, MapPin } from 'lucide-react';

export function RealTimeList() {
    const employees = [
        { name: 'María González', site: 'Sede Central - Quito', address: 'Av. República del Salvador N34-183', time: '08:30', status: 'inside', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
        { name: 'Carlos Mendoza', site: 'Sede Central - Quito', address: 'Av. República del Salvador N34-183', time: '08:15', status: 'inside', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
        { name: 'Ana Rodríguez', site: 'Sucursal Norte', address: 'Av. Eloy Alfaro N45-123', time: '08:45', status: 'outside', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
        { name: 'Luis Pérez', site: 'Sede Central - Quito', address: 'Sin ubicación', time: '--:--', status: 'none', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
        { name: 'Patricia Silva', site: 'Sucursal Sur', address: 'Av. Maldonado S24-567', time: '08:20', status: 'inside', avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
        { name: 'Roberto Morales', site: 'Sucursal Norte', address: 'Av. Eloy Alfaro N45-123', time: '08:10', status: 'inside', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80' },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'inside':
                return (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs font-bold border border-green-200 w-32 justify-center">
                        <CheckCircle2 size={14} /> Dentro de zona
                    </span>
                );
            case 'outside':
                return (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs font-bold border border-red-200 w-32 justify-center">
                        <XCircle size={14} /> Fuera de zona
                    </span>
                );
            case 'none':
                return (
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-500 text-xs font-bold border border-slate-200 w-32 justify-center">
                        <Clock size={14} /> Sin marcar
                    </span>
                );
            default:
                return null;
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden mb-8">
            <div className="p-6 border-b border-slate-100">
                <h3 className="font-bold text-slate-800">Estado en Tiempo Real (8 empleados)</h3>
            </div>

            <div className="divide-y divide-slate-50">
                {employees.map((emp, idx) => (
                    <div key={idx} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">

                        {/* User Info */}
                        <div className="flex items-center gap-4 flex-1">
                            <img src={emp.avatar} alt={emp.name} className="w-10 h-10 rounded-full object-cover" />
                            <div>
                                <h4 className="font-bold text-slate-800 text-sm">{emp.name}</h4>
                                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                                    <span className="flex items-center gap-1"><MapPin size={10} /> {emp.site}</span>
                                    <span className="hidden md:inline text-slate-300">|</span>
                                    <span className="hidden md:inline">{emp.address}</span>
                                </div>
                            </div>
                        </div>

                        {/* Status & Time */}
                        <div className="flex items-center justify-between md:justify-end gap-6 md:gap-12 w-full md:w-auto">
                            <div className="text-right">
                                <span className="block text-[10px] uppercase text-slate-400 font-bold">Entrada</span>
                                <span className="font-mono font-bold text-slate-800 text-sm">{emp.time}</span>
                            </div>

                            {getStatusBadge(emp.status)}

                            <button className="text-slate-400 hover:text-blue-600 transition-colors">
                                <Eye size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
