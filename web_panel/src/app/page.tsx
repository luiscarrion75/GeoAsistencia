"use client";

import { useEffect, useState } from 'react';
import { StatCard } from '@/components/StatCard';
import { AttendanceChart } from '@/components/AttendanceChart';
import { ExceptionList } from '@/components/ExceptionList';
import { QuickActions } from '@/components/QuickActions';
import { MapSection } from '@/components/MapSection';
import { Users, AlertTriangle, MapPin, Clock, Leaf, Loader2 } from 'lucide-react';
import { api } from '@/services/api';

export default function Home() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    markedCount: 0,
    percentage: 0,
    lateCount: 0,
    exceptions: 0,
    outsideZone: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    // Poll for updates
    const interval = setInterval(fetchStats, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchStats = async () => {
    try {
      const data = await api.getDashboardStats();
      setStats(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-green-600" size={48} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-10">
      {/* Header / Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-green-600 p-1.5 rounded-lg">
              <Leaf className="text-white" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 leading-none">Panel Administrativo</h1>
              <p className="text-xs text-slate-500">Dashboard de Asistencia</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <select className="bg-slate-50 border border-slate-200 text-sm rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Hoy</option>
            </select>
            <span className="text-xs text-slate-500 flex items-center gap-1">
              <Clock size={12} /> Actualizado
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Colaboradores que Marcaron"
            value={`${stats.markedCount}/${stats.totalUsers}`}
            subtitle={`${stats.percentage}% de asistencia`}
            icon={Users}
            iconColor="text-green-500"
            statusColor="text-green-600"
          />
          <StatCard
            title="Llegadas Tardías"
            value={stats.lateCount.toString()}
            subtitle="Después de las 9:00 AM"
            icon={Clock}
            iconColor="text-orange-500"
            statusColor="text-orange-500"
          />
          {/* Note: These are still mocked or need separate API logic */}
          <StatCard
            title="Usuarios Fuera de Sede"
            value={stats.outsideZone.toString()}
            subtitle="En trabajo remoto/campo"
            icon={MapPin}
            iconColor="text-red-500"
            statusColor="text-red-500"
          />
          <StatCard
            title="Excepciones"
            value={stats.exceptions.toString()}
            subtitle="Requieren revisión"
            icon={AlertTriangle}
            iconColor="text-blue-500"
            statusColor="text-blue-600"
          />
        </div>

        {/* Charts & Lists Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-full">
            <AttendanceChart />
          </div>
          <div className="h-full">
            <ExceptionList />
          </div>
        </div>

        {/* Quick Actions */}
        <QuickActions />

        {/* Map Section */}
        <MapSection />

      </main>
    </div>
  );
}
