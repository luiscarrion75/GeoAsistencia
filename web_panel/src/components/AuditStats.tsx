
export function AuditStats() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {/* Total */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                <h3 className="text-3xl font-bold text-slate-800 mb-1">6</h3>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Total Registros</p>
            </div>

            {/* Identity Reveals */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                <h3 className="text-3xl font-bold text-orange-600 mb-1">3</h3>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Revelaciones de Identidad</p>
            </div>

            {/* Success */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                <h3 className="text-3xl font-bold text-green-500 mb-1">5</h3>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Accesos Exitosos</p>
            </div>

            {/* Failed */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center text-center">
                <h3 className="text-3xl font-bold text-red-600 mb-1">1</h3>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Intentos Fallidos</p>
            </div>
        </div>
    );
}
