export function AttendanceChart() {
    const data = [
        { time: '08:00', count: 15, total: 20 },
        { time: '08:30', count: 25, total: 30 },
        { time: '09:00', count: 8, total: 10 },
        { time: '09:30', count: 4, total: 5 },
        { time: '10:00', count: 2, total: 5 },
    ];

    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-full">
            <h3 className="text-lg font-semibold text-slate-800 mb-6">Marcas por Hora</h3>
            <div className="space-y-6">
                {data.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <span className="text-sm font-medium text-slate-500 w-12">{item.time}</span>
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-blue-600 rounded-full"
                                style={{ width: `${(item.count / 30) * 100}%` }} // Normalizado arbitrariamente para efecto visual
                            ></div>
                        </div>
                        <span className="text-sm font-bold text-slate-700 w-6 text-right">{item.count}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
