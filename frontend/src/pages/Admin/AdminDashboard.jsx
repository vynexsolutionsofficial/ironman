import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../features/auth/AuthContext';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalProducts: 0,
        totalVariants: 0,
        lowStock: 0,
        recentGear: []
    });
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await fetch('/api/admin/stats', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await response.json();
                setStats(data);
            } catch (error) {
                console.error('FAILED TO FETCH MISSION STATS:', error);
            } finally {
                setIsLoading(false);
            }
        };
        if (token) fetchStats();
    }, [token]);

    const cards = [
        { title: 'TOTAL ARMORY NODES', value: stats.totalProducts, unit: 'PRODUCTS', icon: '📦', color: 'primary' },
        { title: 'TOTAL ACTIVE VARIANTS', value: stats.totalVariants, unit: 'UNITS', icon: '🔋', color: 'blue' },
        { title: 'CRITICAL SUPPLY LEVEL', value: stats.lowStock, unit: 'WARNINGS', icon: '⚠️', color: 'red' }
    ];

    if (isLoading) return <div className="p-10 text-primary font-black animate-pulse bg-black h-screen">SYNCHRONIZING WITH COMMAND CENTER...</div>;

    return (
        <div className="admin-dashboard space-y-12">
            <header>
                <h2 className="text-4xl font-black tracking-tighter uppercase mb-2">OPERATIONAL CONTROL</h2>
                <p className="text-[10px] font-black tracking-widest text-white/40 uppercase">Fleet Status // Global Inventory Metrics</p>
            </header>

            {/* METRICS CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {cards.map((card, idx) => (
                    <motion.div 
                        key={card.title}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white/5 border border-white/10 p-10 rounded-sm relative overflow-hidden group"
                    >
                        <div className="relative z-10">
                            <label className="text-[10px] font-black tracking-[0.2em] text-white/40 mb-6 block">{card.title}</label>
                            <div className="flex items-baseline gap-3">
                                <span className={`text-6xl font-black tracking-tighter ${card.color === 'primary' ? 'text-primary' : card.color === 'red' ? 'text-red-500' : 'text-blue-400'}`}>
                                    {card.value}
                                </span>
                                <span className="text-[10px] font-black text-white/20 uppercase tracking-widest">{card.unit}</span>
                            </div>
                        </div>
                        <div className="absolute right-[-10%] bottom-[-10%] text-9xl opacity-[0.03] group-hover:rotate-12 transition-transform duration-700">
                            {card.icon}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* RECENT ACTIVITY */}
            <div className="bg-white/5 border border-white/10 p-10 rounded-sm">
                <h3 className="text-xl font-black tracking-tighter mb-10 flex items-center gap-4">
                    <span className="w-1 h-6 bg-primary"></span>
                    RECENT DEPLOYMENT LOG
                </h3>
                <div className="space-y-4">
                    {stats.recentGear && stats.recentGear.map((product, idx) => (
                        <div key={product._id} className="flex items-center justify-between p-4 border border-white/5 hover:bg-white/2 transition-all">
                            <div className="flex items-center gap-6">
                                <span className="text-[10px] font-black text-white/10">0{idx + 1}</span>
                                <div className="w-10 h-10 border border-white/10 grayscale">
                                    <img src={product.baseImage} className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h4 className="font-black text-xs tracking-tight">{product.name}</h4>
                                    <p className="text-[9px] text-white/20 font-black uppercase tracking-widest">{product.category}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="text-[9px] font-black text-primary/60 uppercase">COMMISSIONED</div>
                                <div className="text-[10px] font-black text-white/40">{new Date(product.createdAt).toLocaleDateString()}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
