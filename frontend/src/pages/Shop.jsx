import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../features/ecommerce/CartContext';
import './Shop.css';

const Shop = () => {
    const { cart, addToCart, cartCount, updateQuantity } = useCart();
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await fetch('/api/products');
            const data = await response.json();
            setProducts(data);
        } catch (error) {
            console.error('FAILED TO FETCH ARMORY:', error);
        } finally {
            setIsLoading(false);
        }
    };
    
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
        }
    };

    const [filterCategory, setFilterCategory] = useState('All');
    const [filterBrand, setFilterBrand] = useState('All');
    const [sortBy, setSortBy] = useState('Featured');
    const [showOutOfStock, setShowOutOfStock] = useState(false);
    
    const [expandedGroups, setExpandedGroups] = useState({
        Brand: true,
        Category: true,
        Price: false,
        Weight: false,
        Material: false
    });

    const toggleGroup = (group) => {
        setExpandedGroups(prev => ({ ...prev, [group]: !prev[group] }));
    };

    const filteredProducts = products.filter(p => {
        const catMatch = filterCategory === 'All' || p.category === filterCategory;
        const brandMatch = filterBrand === 'All' || p.brand === filterBrand;
        return catMatch && brandMatch;
    }).sort((a, b) => {
        if (sortBy === 'Price: Low to High') return a.price - b.price;
        if (sortBy === 'Price: High to Low') return b.price - a.price;
        return 0;
    });


    return (
        <div className="shop-page font-outfit">
            {/* Background Tech Markers */}
            <div className="tech-marker top-20 left-[20%]">SYSTEM_PROTOCOL // ACTIVE</div>
            <div className="tech-marker top-[40%] right-10 rotate-90">COORD_RX_99.2</div>
            <div className="tech-marker bottom-[20%] left-[40%]">ARMORY_DEPT_04</div>
            <div className="tech-marker top-[60%] left-5">MK_VII_READY</div>
            
            {/* Sidebar Filter */}
            <aside className="shop-sidebar">
                <div className="sidebar-header">
                    <div className="flex items-center gap-3">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                        </svg>
                        <span className="font-black">Armory Filter</span>
                    </div>
                </div>

                <div className="sidebar-groups">
                    {Object.entries(expandedGroups).map(([group, isExpanded]) => (
                        <div key={group} className="filter-accordion">
                            <button 
                                onClick={() => toggleGroup(group)}
                                className="accordion-trigger"
                            >
                                <span>{group}</span>
                                <svg 
                                    className={`w-3 h-3 transition-transform ${isExpanded ? 'rotate-180' : ''}`} 
                                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            <AnimatePresence>
                                {isExpanded && (
                                    <motion.div 
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="accordion-content"
                                    >
                                        <div className="pb-6 space-y-3">
                                            {group === 'Brand' && ["All", "Ironman Pro", "Elite Force", "Titanium"].map(b => (
                                                <div 
                                                    key={b} 
                                                    onClick={() => setFilterBrand(b)}
                                                    className={`flex items-center gap-3 text-[11px] font-black uppercase tracking-widest cursor-pointer transition-all ${filterBrand === b ? 'text-black filter-active' : 'text-gray-400 hover:text-black'}`}
                                                >
                                                    <div className="filter-checkbox-custom"></div>
                                                    {b}
                                                </div>
                                            ))}
                                            {group === 'Category' && ["All", "Weights", "Bars", "Racks", "Benches"].map(c => (
                                                <div 
                                                    key={c} 
                                                    onClick={() => setFilterCategory(c)}
                                                    className={`flex items-center gap-3 text-[11px] font-black uppercase tracking-widest cursor-pointer transition-all ${filterCategory === c ? 'text-black filter-active' : 'text-gray-400 hover:text-black'}`}
                                                >
                                                    <div className="filter-checkbox-custom"></div>
                                                    {c}
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>

                <div className="sidebar-footer border-t border-gray-100 pt-8 mt-4">
                    <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">Out of stock</span>
                        <div className="flex bg-gray-100 p-1 rounded-md">
                            <button 
                                onClick={() => setShowOutOfStock(true)}
                                className={`px-4 py-1.5 text-[10px] font-bold rounded ${showOutOfStock ? 'bg-white shadow-sm' : 'text-gray-400'}`}
                            >
                                Show
                            </button>
                            <button 
                                onClick={() => setShowOutOfStock(false)}
                                className={`px-4 py-1.5 text-[10px] font-bold rounded ${!showOutOfStock ? 'bg-white shadow-sm' : 'text-gray-400'}`}
                            >
                                Hide
                            </button>
                        </div>
                    </div>
                </div>
            </aside>

            <div className="shop-content-wrapper flex-1">

            <main className="shop-main-content">
                {/* ARMORY COLLECTION Section */}
                <section className="everything-section">
                    <div className="accent-line"></div>
                    <motion.h2 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="section-title"
                    >
                        Armory<br/>Collection
                    </motion.h2>
                    
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="everything-grid"
                    >
                        {[
                            { title: "Olympic Bars", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop", color: "#f5f5f5" },
                            { title: "Heavy Racks", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", color: "#f5f5f5" },
                            { title: "Deadlift Plates", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop", color: "#f5f5f5" },
                        ].map((item, idx) => (
                            <motion.div 
                                key={idx} 
                                variants={itemVariants}
                                className="everything-card" 
                                style={{ backgroundColor: item.color }}
                            >
                                <h3>{item.title}</h3>
                                <img src={item.img} alt={item.title} />
                            </motion.div>
                        ))}
                    </motion.div>
                </section>

                {/* GRID HEADER */}
                <div className="shop-grid-header flex justify-between items-end">
                    <div className="space-y-2">
                        <span className="text-primary-yellow font-black tracking-[0.4em] text-[10px] uppercase block">Protocol Active</span>
                        <h2 className="text-6xl font-black tracking-tighter uppercase leading-none">Featured Gear</h2>
                    </div>
                    <div className="text-right hidden md:block">
                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Displaying {filteredProducts.length} Results</span>
                    </div>
                </div>

                
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="product-grid mt-20"
                >
                    {filteredProducts.map((product) => {
                        return (
                            <motion.div 
                                key={product._id}
                                variants={itemVariants}
                                className="product-card cursor-pointer group"
                                onClick={() => navigate(`/product/${product._id}`)}
                            >
                                <div className="product-image-container relative overflow-hidden">
                                    {product.tags && product.tags.length > 0 && <span className="product-tag">{product.tags[0]}</span>}
                                    <img 
                                        src={product.baseImage} 
                                        alt={product.name} 
                                        className="transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <span className="text-[10px] font-black tracking-widest text-white border border-white/20 px-4 py-2 bg-black/50 backdrop-blur-sm">VIEW SPECS</span>
                                    </div>
                                </div>
                                <div className="space-y-1 mt-6">
                                    <span className="brand text-[10px] font-black tracking-[0.2em] text-white/40 uppercase">{product.brand}</span>
                                    <h3 className="uppercase text-xl font-black tracking-tighter">{product.name}</h3>
                                    <div className="price-range flex items-baseline gap-2">
                                        <span className="text-primary font-black">${product.priceRange?.min}</span>
                                        <span className="text-white/20 text-xs">—</span>
                                        <span className="text-primary font-black">${product.priceRange?.max}</span>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </main>
            </div>
        </div>
    );
};

export default Shop;
