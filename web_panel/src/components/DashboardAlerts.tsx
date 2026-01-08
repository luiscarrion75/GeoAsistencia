import { AlertTriangle, MapPin } from 'lucide-react';

export function DashboardAlerts() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h3 className="font-bold text-slate-800 mb-4">Alertas del Día</h3>
            <div className="space-y-3">

                <div className="flex items-start gap-4 p-4 rounded-lg bg-orange-50 border border-orange-100">
                    <AlertTriangle className="text-orange-600 mt-0.5" size={20} />
                    <div>
                        <h4 className="text-sm font-bold text-orange-800">2 empleados sin marcar asistencia</h4>
                        <p className="text-xs text-orange-600 mt-0.5">Se recomienda verificar su estado</p>
                    </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-lg bg-red-50 border border-red-100">
                    <MapPin className="text-red-600 mt-0.5" size={20} />
                    <div>
                        <h4 className="text-sm font-bold text-red-800">2 empleados fuera de zona autorizada</h4>
                        <p className="text-xs text-red-600 mt-0.5">Revisar ubicaciones y justificaciones</p>
                    </div>
                </div>

            </div>
        </div>
    );
}
