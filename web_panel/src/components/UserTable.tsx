import { User, Eye, CheckCircle2, XCircle, AlertCircle, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { api } from '../services/api';

interface UserRowProps {
    id: string; // identificadorPublico
    sede: string; // idSede mapped (or raw)
    role: string;
    status: 'normal' | 'absent' | 'exception';
    time: string;
    internalId: number; // idUsuario for link
}

const UserRow = ({ id, sede, role, status, time, internalId }: UserRowProps) => {
    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'normal':
                return (
                    <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} className="text-green-500" />
                        <span className="text-sm text-slate-700 font-medium">Asistencia Normal</span>
                    </div>
                );
            case 'absent':
                return (
                    <div className="flex items-center gap-2">
                        <XCircle size={16} className="text-slate-400" />
                        <span className="text-sm text-slate-500 font-medium">Sin Registro</span>
                    </div>
                );
            case 'exception':
                return (
                    <div className="flex items-center gap-2">
                        <AlertCircle size={16} className="text-orange-500" />
                        <span className="text-sm text-slate-700 font-medium">Excepción Pendiente</span>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <tr className="border-b border-slate-50 last:border-none hover:bg-slate-50/50 transition-colors">
            <td className="py-4 px-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-full text-slate-500">
                        <User size={18} />
                    </div>
                    <span className="font-bold text-slate-700 text-sm">{id}</span>
                </div>
            </td>
            <td className="py-4 px-4 text-sm text-slate-600">Sede #{sede}</td>
            <td className="py-4 px-4 text-sm text-slate-600">{role}</td>
            <td className="py-4 px-4">{getStatusBadge(status)}</td>
            <td className="py-4 px-4 text-sm text-slate-600 font-mono">{time}</td>
            <td className="py-4 px-4">
                <Link href={`/users/${internalId}`} className="flex items-center gap-2 px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200">
                    <Eye size={14} />
                    Ver Detalle
                </Link>
            </td>
        </tr>
    );
};

export function UserTable() {
    const [users, setUsers] = useState<UserRowProps[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
        // Poll every 30 seconds
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, []);

    const fetchData = async () => {
        try {
            const [usersData, statusesData] = await Promise.all([
                api.getUsers(),
                api.getTodayStatusAll()
            ]);

            // Transform data
            const mappedUsers: UserRowProps[] = usersData.map((u: any) => {
                const statusInfo = statusesData[u.idUsuario];
                let status: 'normal' | 'absent' | 'exception' = 'absent';
                let time = '--:--';

                if (statusInfo) {
                    status = 'normal';
                    time = statusInfo.lastTime;
                }

                return {
                    id: u.identificadorPublico,
                    sede: u.idSede.toString(),
                    role: u.rol,
                    status: status,
                    time: time,
                    internalId: u.idUsuario
                };
            });
            setUsers(mappedUsers);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-10 flex justify-center">
                <Loader2 className="animate-spin text-blue-500" />
            </div>
        );
    }

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
                <h3 className="text-lg font-semibold text-slate-800">Lista de Usuarios ({users.length})</h3>
                <p className="text-xs text-slate-500 mt-1">Información anonimizada para protección de datos personales</p>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="py-3 px-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">ID Público</th>
                            <th className="py-3 px-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Sede</th>
                            <th className="py-3 px-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Rol</th>
                            <th className="py-3 px-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Estado del Día</th>
                            <th className="py-3 px-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Última Marca</th>
                            <th className="py-3 px-4 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length > 0 ? (
                            users.map((user, index) => (
                                <UserRow key={index} {...user} />
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="text-center py-10 text-slate-400">
                                    No hay usuarios registrados
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
