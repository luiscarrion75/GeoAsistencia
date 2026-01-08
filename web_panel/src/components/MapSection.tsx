import { MapPin } from 'lucide-react';

export function MapSection() {
    return (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-lg font-semibold text-slate-800 mb-4">Mapa de Sedes</h3>

            {/* Placeholder del mapa - En producción aquí iría un Google Maps o Leaflet */}
            <div className="relative w-full h-64 bg-slate-200 rounded-xl overflow-hidden flex items-center justify-center bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=-0.180653,-78.467834&zoom=13&size=600x300&maptype=roadmap&style=feature:all|element:all|saturation:-100&key=YOUR_API_KEY_HERE')] bg-cover bg-center">
                {/* Fallback visual si no carga la imagen */}
                <div className="absolute inset-0 bg-blue-900/10 backdrop-blur-[1px]"></div>

                {/* Marcadores simulados */}
                <div className="absolute top-1/3 left-1/4 flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-lg animate-bounce">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs font-bold text-slate-700">Sede Central (45)</span>
                </div>

                <div className="absolute bottom-1/3 right-1/3 flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-lg">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-xs font-bold text-slate-700">Sucursal Norte (7)</span>
                </div>

            </div>
            <div className="absolute bottom-6 right-6">
                <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow-lg hover:bg-blue-700 transition-colors">
                    Talk with Us
                </button>
            </div>
        </div>
    );
}
