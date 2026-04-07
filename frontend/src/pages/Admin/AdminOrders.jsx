import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../features/auth/AuthContext';
import './Admin.css';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const { token } = useAuth();

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await fetch('/api/orders', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            setOrders(data);
        } catch (error) {
            console.error('FAILED TO FETCH COMMISSIONS:', error);
        }
    };

    const statuses = ['PENDING', 'COMMISSIONED', 'DEPLOYED', 'DELIVERED'];

    const handleStatusUpdate = async (orderId, newStatus) => {
        try {
            const response = await fetch(`/api/orders/${orderId}`, {
                method: 'PATCH',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            });
            if (response.ok) {
                setOrders(orders.map(order => 
                    order.id === orderId ? { ...order, status: newStatus } : order
                ));
            }
        } catch (error) {
            console.error('STATUS UPDATE FAILED:', error);
        }
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'PENDING': return 'text-yellow-500 bg-yellow-500/10';
            case 'COMMISSIONED': return 'text-blue-500 bg-blue-500/10';
            case 'DEPLOYED': return 'text-primary bg-primary/10';
            case 'DELIVERED': return 'text-green-500 bg-green-500/10';
            default: return 'text-gray-500 bg-gray-500/10';
        }
    };

    return (
        <div className="admin-orders space-y-12">
            <header>
                <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase block mb-2">OPERATIONAL LOGISTICS</span>
                <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase leading-none">
                    COMMISSIONED <span className="text-primary">ORDERS</span>
                </h1>
            </header>

            <div className="overflow-x-auto">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>ORDER ID</th>
                            <th>CUSTOMER</th>
                            <th>ITEMS / INTEL</th>
                            <th>TOTAL COST</th>
                            <th>DEPLOYMENT STATUS</th>
                            <th>DATE</th>
                            <th>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.orderId}>
                                <td className="font-black text-white">{order.orderId}</td>
                                <td className="font-bold text-white/80">{order.customer}</td>
                                <td className="text-xs text-gray-500">{order.items}</td>
                                <td className="font-black text-white">${order.total}</td>
                                <td>
                                    <select 
                                        value={order.status}
                                        onChange={(e) => handleStatusUpdate(order.orderId, e.target.value)}
                                        className={`px-4 py-2 text-[10px] font-black tracking-widest border-0 focus:outline-none rounded-sm transition-all cursor-pointer ${getStatusColor(order.status)}`}
                                    >
                                        {statuses.map(s => <option key={s} value={s} className="bg-[#0a0a0a] text-white">{s}</option>)}
                                    </select>
                                </td>
                                <td className="text-[10px] font-bold text-gray-500">{order.date}</td>
                                <td>
                                    <div className="flex gap-2">
                                        <button className="admin-btn-secondary !p-2">📋</button>
                                        <button className="admin-btn-secondary !p-2">📩</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminOrders;
