import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './AdminLayout.css';

const AdminLayout = () => {
    const [isSidebarOpen, setSidebarOpen] = useState(true);
    const navigate = useNavigate();

    const navItems = [
        { path: '/admin', icon: '📊', label: 'DASHBOARD' },
        { path: '/admin/products', icon: '🛡️', label: 'ARMORY INVENTORY' },
        { path: '/admin/bulk', icon: '🚀', label: 'BULK DEPLOY' },
        { path: '/admin/orders', icon: '📦', label: 'COMMISSIONED ORDERS' },
    ];

    return (
        <div className="admin-container bg-[#080808] text-white font-outfit min-h-screen flex">
            {/* SIDEBAR */}
            <motion.aside 
                initial={false}
                animate={{ width: isSidebarOpen ? '280px' : '80px' }}
                className="admin-sidebar border-r border-white/5 bg-[#0a0a0a] flex flex-col z-50 sticky top-0 h-screen"
            >
                <div className="p-6 border-b border-white/5 flex items-center justify-between">
                    <AnimatePresence mode="wait">
                        {isSidebarOpen && (
                            <motion.span 
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="text-primary font-black tracking-widest text-sm"
                            >
                                COMMAND CENTER
                            </motion.span>
                        )}
                    </AnimatePresence>
                    <button 
                        onClick={() => setSidebarOpen(!isSidebarOpen)}
                        className="text-white/40 hover:text-primary transition-colors h-8 w-8 flex items-center justify-center bg-white/5 rounded-sm"
                    >
                        {isSidebarOpen ? '←' : '→'}
                    </button>
                </div>

                <nav className="flex-1 py-10 px-4 space-y-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === '/admin'}
                            className={({ isActive }) => 
                                `flex items-center gap-4 p-4 rounded-sm transition-all duration-300 group ${
                                    isActive ? 'bg-primary text-black' : 'text-white/60 hover:bg-white/5 hover:text-white'
                                }`
                            }
                        >
                            <span className="text-xl">{item.icon}</span>
                            <AnimatePresence mode="wait">
                                {isSidebarOpen && (
                                    <motion.span 
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="font-black tracking-[0.2em] text-[10px] whitespace-nowrap"
                                    >
                                        {item.label}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </NavLink>
                    ))}
                </nav>

                <div className="p-6 border-t border-white/5">
                    <button 
                        onClick={() => navigate('/')}
                        className="w-full flex items-center gap-4 p-4 text-white/40 hover:text-red-500 transition-colors group"
                    >
                        <span className="text-xl">🚪</span>
                        {isSidebarOpen && <span className="font-black tracking-[0.2em] text-[10px]">EXIT COMMAND</span>}
                    </button>
                </div>
            </motion.aside>

            {/* MAIN CONTENT Area */}
            <main className="flex-1 overflow-y-auto bg-[#080808] p-8 lg:p-12">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default AdminLayout;
