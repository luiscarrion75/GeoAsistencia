"use client";

import { useState, useEffect } from 'react';
import { ArrowLeft, ShieldCheck, Eye } from 'lucide-react';
import Link from 'next/link';
import { UserInfoCard } from '@/components/UserInfoCard';
import { AttendanceHistory } from '@/components/AttendanceHistory';
import { PrivacyRevealModal } from '@/components/PrivacyRevealModal';

interface UserDetailViewProps {
    userId: string;
}

export default function UserDetailView({ userId }: UserDetailViewProps) {
    const [user, setUser] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isRevealed, setIsRevealed] = useState(false);
    const [timeLeft, setTimeLeft] = useState(0);

    // Timer Effect
    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isRevealed && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRevealed) {
            setIsRevealed(false); // Time's up
        }

        return () => clearInterval(interval);
    }, [isRevealed, timeLeft]);

    useEffect(() => {
        // Fetch User first to get internal ID
        import('../services/api').then(({ api }) => {
            const numericId = Number(userId);
            if (isNaN(numericId)) {
                console.error('Invalid User ID');
                setLoading(false);
                return;
            }

            api.getUserById(numericId)
                .then((data) => setUser(data))
                .catch(console.error)
                .finally(() => setLoading(false));
        });
    }, [userId]);

    const handleRevealConfirm = () => {
        setIsModalOpen(false);
        setIsRevealed(true);
        setTimeLeft(15); // Start 15s countdown
    };

    if (loading) {
        return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-slate-400">Cargando perfil...</div>;
    }

    if (!user) {
        return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-red-400">Usuario no encontrado</div>;
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans pb-10">

            {/* Dynamic Header */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-10 transition-colors">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/users" className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h1 className="text-xl font-bold text-slate-800 leading-none">Detalle Usuario - {user ? user.identificadorPublico : userId}</h1>
                            <p className={`text-xs mt-1 transition-colors ${isRevealed ? 'text-red-500 font-bold' : 'text-slate-500'}`}>
                                {isRevealed ? `Identidad visible por ${timeLeft}s` : 'Identidad oculta - Protección LOPDP'}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Countdown Badge */}
                        {isRevealed && (
                            <div className="flex items-center gap-2 bg-red-50 border border-red-100 px-3 py-1.5 rounded-lg animate-pulse">
                                <Eye size={16} className="text-red-500" />
                                <span className="text-xs font-bold text-red-600">Identidad Visible ({timeLeft}s)</span>
                            </div>
                        )}

                        <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg">
                            <ShieldCheck size={16} className="text-blue-600" />
                            <span className="text-xs font-semibold text-blue-700">LOPDP Protegido</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <UserInfoCard
                    user={user}
                    isRevealed={isRevealed}
                    onRevealRequest={() => setIsModalOpen(true)}
                />
                <AttendanceHistory idUsuario={user.idUsuario} />
            </main>

            <PrivacyRevealModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={handleRevealConfirm}
            />

        </div>
    );
}
