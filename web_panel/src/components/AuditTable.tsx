import { FileX } from 'lucide-react';

export function AuditTable() {
    const records: any[] = []; // Empty state simulation

    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden min-h-[300px] flex flex-col">
            <div className="p-6 border-b border-slate-100">
                <h3 className="font-bold text-slate-800">Registros de Auditoría ({records.length})</h3>
            </div>

            {records.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                    <div className="p-4 bg-slate-50 rounded-full mb-4">
                        <FileX className="text-slate-300" size={32} />
                    </div>
                    <p className="text-slate-500 font-medium">No se encontraron registros con los filtros aplicados</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    {/* Table structure would go here */}
                    <p className="p-6">Tabla con datos...</p>
                </div>
            )}
        </div>
    );
}
