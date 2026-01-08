import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string;
  subtitle: string;
  icon: LucideIcon;
  iconColor?: string;
  statusColor?: string;
}

export function StatCard({ title, value, subtitle, icon: Icon, iconColor = "text-blue-500", statusColor }: StatCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
          <h3 className={`text-2xl font-bold ${statusColor || 'text-slate-800'}`}>{value}</h3>
          <p className="text-slate-400 text-xs mt-2">{subtitle}</p>
        </div>
        <div className={`p-2 rounded-lg bg-slate-50`}>
          <Icon size={20} className={iconColor} />
        </div>
      </div>
    </div>
  );
}
