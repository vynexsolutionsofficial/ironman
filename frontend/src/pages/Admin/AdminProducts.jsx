import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductForm from './ProductForm';
import { useAuth } from '../../features/auth/AuthContext';
import './Admin.css';

const AdminProducts = () => {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('ALL');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const { token } = useAuth();

    const categories = ['ALL', 'TREADMILLS', 'RACKS', 'BARS', 'WEIGHTS', 'BENCHES', 'ACCESSORIES'];

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('FAILED TO FETCH GEAR REGISTRY:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('CONFIRM DECOMMISSIONING OF THIS PRODUCT AND ALL VARIANTS?')) return;
        try {
            const response = await fetch(`/api/products/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (response.ok) {
                setProducts(prev => prev.filter(p => p._id !== id));
            } else {
                alert('ACCESS DENIED: INVALID CREDENTIALS');
            }
        } catch (error) {
            alert('COMMUNICATION FAILURE WITH COMMAND CENTER');
        }
    };

    const handleAddProduct = async (newProduct) => {
        try {
            const response = await fetch('/api/products', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(newProduct)
            });
            if (response.ok) {
                const addedProduct = await response.json();
                setProducts([addedProduct, ...products]);
                setIsFormOpen(false);
            } else {
                alert('ACCESS DENIED: UNAUTHORIZED COMMISSION');
            }
        } catch (error) {
            alert('COMMUNICATION FAILURE WITH COMMAND CENTER');
        }
    };

    const filteredProducts = categoryFilter === 'ALL' 
        ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
        : products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) && p.category.toUpperCase() === categoryFilter);

    return (
        <div className="admin-products space-y-12">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
                <div>
                    <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase block mb-2">INVENTORY MANAGEMENT</span>
                    <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase leading-none">
                        ARMORY <span className="text-primary">INVENTORY</span>
                    </h1>
                </div>
                <button 
                    onClick={() => { setEditingProduct(null); setIsFormOpen(true); }}
                    className="admin-btn-primary h-14 px-10"
                >
                    + ADD NEW GEAR
                </button>
            </header>

            {/* FILTERS */}
            <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategoryFilter(cat)}
                        className={`px-8 py-3 text-[10px] font-black tracking-widest border transition-all whitespace-nowrap ${
                            categoryFilter === cat 
                                ? 'bg-primary text-black border-primary' 
                                : 'bg-transparent text-white/40 border-white/10 hover:border-white/30'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* TABLE */}
            {/* SEARCH & FILTER */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 relative">
                    <input 
                        type="text" 
                        placeholder="SEARCH PRODUCT NAME..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 p-4 pl-12 text-xs font-black tracking-widest outline-none focus:border-primary"
                    />
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20">🔍</span>
                </div>
                <select 
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="bg-black border border-white/10 p-4 text-[10px] font-black tracking-widest outline-none focus:border-primary"
                >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
            </div>

            <div className="admin-table-wrapper flex-1 overflow-auto bg-white/2 border border-white/5 rounded-sm">
                <table className="admin-table">
                    <thead className="sticky top-0 bg-black z-10">
                        <tr>
                            <th className="text-left py-6 px-8">GEAR / CATEGORY</th>
                            <th className="text-center">VARIANTS</th>
                            <th className="text-left">PRICE RANGE</th>
                            <th className="text-right py-6 px-8">OPERATIONS</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <AnimatePresence>
                            {filteredProducts.map((product) => (
                                <motion.tr 
                                    key={product._id}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="hover:bg-white/5 group transition-all"
                                >
                                    <td className="py-6 px-8">
                                        <div className="flex items-center gap-4">
                                            <img src={product.baseImage} className="w-12 h-12 object-cover border border-white/10 grayscale group-hover:grayscale-0 transition-all" />
                                            <div>
                                                <div className="font-black text-sm tracking-tight">{product.name}</div>
                                                <div className="text-[10px] font-black text-white/20 uppercase tracking-widest">{product.category}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <span className="bg-white/5 px-3 py-1 text-[10px] font-black border border-white/5">{product.variants?.length || 0} UNITS</span>
                                    </td>
                                    <td className="font-black text-xs text-primary">
                                        ${product.priceRange?.min} — ${product.priceRange?.max}
                                    </td>
                                    <td className="py-6 px-8 text-right space-x-4">
                                        <button 
                                            onClick={() => { setEditingProduct(product); setIsFormOpen(true); }}
                                            className="text-[10px] font-black tracking-widest text-primary hover:text-white transition-all uppercase"
                                        >
                                            MOD
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(product._id)}
                                            className="text-[10px] font-black tracking-widest text-red-500 hover:text-white transition-all uppercase"
                                        >
                                            DEL
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>

            {/* ADD PRODUCT MODAL */}
            <AnimatePresence>
                {isFormOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsFormOpen(false)}
                            className="absolute inset-0 bg-black/90 backdrop-blur-md"
                        ></motion.div>
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 30 }}
                            className="relative bg-[#0a0a0a] border border-white/5 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                        >
                            <div className="p-10">
                                <header className="flex justify-between items-center mb-10">
                                    <h2 className="text-2xl font-black uppercase tracking-tighter">COMMISSION <span className="text-primary">NEW GEAR</span></h2>
                                    <button onClick={() => setIsFormOpen(false)} className="text-white/40 hover:text-white text-2xl">×</button>
                                </header>
                                <ProductForm onSubmit={handleAddProduct} onCancel={() => setIsFormOpen(false)} />
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdminProducts;
