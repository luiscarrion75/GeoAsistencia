import Link from 'next/link';
import { Users, Building, LayoutDashboard, FileText } from 'lucide-react';

export function QuickActions() {
    const actions = [
        { label: 'Gestión de Usuarios', icon: Users, href: '/users' },
        { label: 'Gestión de Sedes', icon: Building, href: '/sedes' },
        { label: 'Dashboard Asistencia', icon: LayoutDashboard, href: '/attendance' },
        { label: 'Auditoría', icon: FileText, href: '/audit' },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 mb-6">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Accesos Rápidos</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {actions.map((action, index) => (
                    <Link key={index} href={action.href} className="flex flex-col items-center justify-center p-6 border border-slate-100 rounded-xl hover:bg-slate-50 hover:border-blue-200 transition-all group">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-full mb-3 group-hover:bg-blue-100 group-hover:scale-110 transition-transform">
                            <action.icon size={24} />
                        </div>
                        <span className="text-sm font-medium text-slate-700">{action.label}</span>
                    </Link>
                ))}
            </div>
        </div>
    );
}
