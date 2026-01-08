import { MapPin, Plus, Minus } from 'lucide-react';

export function LocationsMap() {
    return (
        <div className="bg-white p-2 rounded-xl shadow-sm border border-slate-100">
            <div className="relative w-full h-80 rounded-lg overflow-hidden bg-slate-200 group">

                {/* Mock Background Image */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center opacity-80 group-hover:scale-105 transition-transform duration-700"></div>

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>

                {/* Controls */}
                <div className="absolute top-4 right-4 flex flex-col gap-1">
                    <button className="bg-white p-2 rounded-t-lg shadow-lg hover:bg-slate-50 text-slate-700"><Plus size={16} /></button>
                    <button className="bg-white p-2 rounded-b-lg shadow-lg hover:bg-slate-50 text-slate-700 border-t border-slate-100"><Minus size={16} /></button>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-3 py-2 rounded-lg shadow-lg text-xs space-y-1.5 border border-white/50">
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                        <span className="text-slate-700 font-medium">Sede Activa</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-slate-400"></div>
                        <span className="text-slate-700 font-medium">Sede Inactiva</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full border-2 border-blue-500"></div>
                        <span className="text-slate-700 font-medium">Geocerca</span>
                    </div>
                </div>

                {/* Pins */}
                <div className="absolute top-1/3 left-1/4 animate-bounce">
                    <MapPin className="text-red-500 drop-shadow-lg" size={48} fill="currentColor" />
                </div>
                <div className="absolute bottom-1/3 right-1/3 hover:-translate-y-2 transition-transform">
                    <MapPin className="text-red-500 drop-shadow-lg" size={48} fill="currentColor" />
                </div>
                <div className="absolute top-1/2 left-1/2 hover:-translate-y-2 transition-transform">
                    <MapPin className="text-red-500 drop-shadow-lg" size={32} fill="currentColor" />
                </div>
            </div>
        </div>
    );
}
