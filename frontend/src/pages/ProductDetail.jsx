import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../features/ecommerce/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [selectedVariant, setSelectedVariant] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProductData = async () => {
            try {
                const response = await fetch(`/api/products/${id}`);
                const data = await response.json();
                setProduct(data);
                if (data.variants && data.variants.length > 0) {
                    setSelectedVariant(data.variants[0]);
                }
            } catch (error) {
                console.error('FAILED TO FETCH PRODUCT INTEL:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProductData();
    }, [id]);

    if (isLoading) {
        return (
            <div className="loading-screen bg-black text-white h-screen flex items-center justify-center">
                <div className="text-primary font-black tracking-widest animate-pulse">ANALYZING GEOMETRY...</div>
            </div>
        );
    }

    if (!product) {
        return <div className="text-white text-center py-40">GEAR NOT LOCATED IN DATABASE.</div>;
    }

    return (
        <div className="product-detail-page bg-black text-white font-outfit pt-32 pb-20 overflow-x-hidden">
            <div className="container max-w-7xl mx-auto px-6">
                
                {/* HERO SECTION */}
                <section className="grid lg:grid-cols-2 gap-20 items-center mb-32">
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="variant-media relative rounded-sm border border-white/5 bg-[#0a0a0a]"
                    >
                        <AnimatePresence mode='wait'>
                            <motion.img 
                                key={selectedVariant?._id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                src={selectedVariant?.images?.[0] || product.baseImage} 
                                alt={product.name}
                                className="w-full h-full object-cover max-h-[600px]"
                            />
                        </AnimatePresence>
                        {selectedVariant?.badge && (
                            <span className="absolute top-6 left-6 bg-primary text-black px-4 py-2 text-[10px] font-black tracking-widest">{selectedVariant.badge}</span>
                        )}
                    </motion.div>

                    <div className="variant-info space-y-8">
                        <div>
                            <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-4">{product.brand}</span>
                            <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">{product.name}</h1>
                            <div className="flex items-center gap-6 mt-6">
                                <span className="text-4xl font-black text-primary">${selectedVariant?.price}</span>
                                <span className="text-gray-500 text-sm font-bold tracking-widest border-l border-white/10 pl-6 uppercase">{selectedVariant?.name} MODEL</span>
                            </div>
                        </div>

                        <p className="text-gray-400 text-lg font-light leading-relaxed max-w-xl">
                            {product.description}
                        </p>

                        {/* VARIANT SELECTOR */}
                        <div className="space-y-4">
                            <h3 className="text-[10px] font-black tracking-widest text-white/40 uppercase">SELECT CONFIGURATION</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {product.variants.map((variant) => (
                                    <button
                                        key={variant._id}
                                        onClick={() => setSelectedVariant(variant)}
                                        className={`p-6 border text-left transition-all ${
                                            selectedVariant?._id === variant._id 
                                                ? 'border-primary bg-primary/5' 
                                                : 'border-white/10 hover:border-white/30 bg-transparent'
                                        }`}
                                    >
                                        <div className="text-[10px] font-black tracking-widest mb-2 opacity-60">{variant.name}</div>
                                        <div className="text-lg font-black">${variant.price}</div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <motion.button 
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => addToCart(selectedVariant)}
                                className="flex-1 bg-primary text-black py-6 font-black tracking-[0.3em] text-xs uppercase"
                            >
                                AUTHORIZE PURCHASE
                            </motion.button>
                            <button className="px-8 border border-white/10 text-white hover:bg-white/5 transition-all">
                                <span className="text-xl">♥</span>
                            </button>
                        </div>
                    </div>
                </section>

                {/* SPECIFICATIONS SECTION */}
                <section className="py-24 border-t border-white/5">
                    <div className="flex flex-col md:flex-row gap-20">
                        <div className="md:w-1/3">
                            <h2 className="text-4xl font-black tracking-tighter uppercase mb-6">TECHNICAL <span className="text-primary">INTEL</span></h2>
                            <p className="text-gray-500 text-sm leading-relaxed uppercase tracking-widest font-bold">Sector 09 // Build Specifications for the {selectedVariant?.name} model.</p>
                        </div>
                        <div className="md:w-2/3">
                            <table className="w-full text-left">
                                <tbody className="divide-y divide-white/5 border-t border-b border-white/5">
                                    {selectedVariant?.specifications && Object.entries(selectedVariant.specifications).map(([key, value]) => (
                                        <tr key={key}>
                                            <td className="py-6 text-[10px] font-black tracking-[0.3em] text-white/40 uppercase">{key}</td>
                                            <td className="py-6 text-sm font-bold tracking-wider">{value}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </section>

                {/* COMPARISON TABLE */}
                <section className="py-24 border-t border-white/5">
                    <h2 className="text-4xl font-black tracking-tighter uppercase mb-16 text-center">SIDE-BY-SIDE <span className="text-primary">ANALYSIS</span></h2>
                    <div className="overflow-x-auto overflow-y-hidden">
                        <table className="w-full min-w-[800px] text-center border-collapse">
                            <thead>
                                <tr>
                                    <th className="p-8 text-left bg-transparent border border-white/5"></th>
                                    {product.variants.map(v => (
                                        <th key={v._id} className={`p-8 border border-white/5 ${v._id === selectedVariant?._id ? 'bg-primary/5 text-primary' : ''}`}>
                                            <div className="text-[10px] font-black tracking-widest mb-2 opacity-60 uppercase">{v.name}</div>
                                            <div className="text-2xl font-black">${v.price}</div>
                                        </th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {product.variants[0]?.specifications && Object.keys(product.variants[0].specifications).map(specKey => (
                                    <tr key={specKey}>
                                        <td className="p-8 text-left font-black tracking-widest text-[10px] text-white/40 border border-white/5 uppercase">{specKey}</td>
                                        {product.variants.map(v => (
                                            <td key={v._id} className={`p-8 border border-white/5 text-sm font-bold ${v._id === selectedVariant?._id ? 'bg-primary/2 text-white' : 'text-gray-500'}`}>
                                                {v.specifications[specKey]}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

            </div>
        </div>
    );
};

export default ProductDetail;
