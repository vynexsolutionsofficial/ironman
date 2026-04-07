import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useCart } from '../../features/ecommerce/CartContext';
import './Home.css';

const Home = () => {
    const { addToCart, cart } = useCart();
    const navigate = useNavigate();
    const [products, setProducts] = useState([]);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch('/api/products');
                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.error('FAILED TO FETCH FEATURED ARMORY:', error);
            }
        };
        fetchProducts();

        const handleMouseMove = (e) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Animation Variants
    const titleReveal = {
        hidden: { y: "100%" },
        show: (i) => ({
            y: 0,
            transition: { 
                duration: 1.2, 
                ease: [0.16, 1, 0.3, 1],
                delay: i * 0.1
            }
        })
    };

    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.8
            }
        }
    };

    const slideLeft = {
        hidden: { x: 50, opacity: 0 },
        show: { x: 0, opacity: 1, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
    };

    const imageZoom = {
        hover: { scale: 1.05, transition: { duration: 0.8, ease: "circOut" } }
    };

    return (
        <div className="home-page bg-black text-white font-outfit overflow-x-hidden">

            {/* HERO SECTION - REDESIGNED FOR E-COMMERCE */}
            <section className="relative h-screen min-h-[600px] flex items-center justify-start overflow-hidden bg-[#0a0a0a]">
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0 z-0"
                >
                    <div className="hero-bg w-full h-full bg-[url('https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-center brightness-[0.6]"></div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/30 to-transparent"></div>
                </motion.div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="max-w-2xl"
                    >
                        <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-6 animate-pulse">PREMIUM ARMORY</span>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] mb-8 drop-shadow-[0_0_30px_rgba(255,239,0,0.2)]">
                            BEST GEAR <br />
                            <span className="text-primary">FOR BEST</span> <br />
                            RESULTS
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl font-light mb-12 max-w-lg leading-relaxed">
                            Pro gear built for those who want the best for their gym.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-6">
                            <motion.button
                                onClick={() => navigate('/shop')}
                                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255, 239, 0, 0.4)" }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-primary text-black px-12 py-5 font-black tracking-[0.3em] text-xs uppercase"
                            >
                                SHOP THE ARMORY
                            </motion.button>
                            <motion.button
                                onClick={() => navigate('/programs')}
                                whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
                                whileTap={{ scale: 0.95 }}
                                className="border border-white/20 px-12 py-5 font-black tracking-[0.3em] text-xs uppercase backdrop-blur-md text-white"
                            >
                                VIEW PROGRAMS
                            </motion.button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* CATEGORY QUICK LINKS [NEW] */}
            <section className="py-20 bg-black border-b border-white/5">
                <div className="max-w-[1400px] mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { name: "BARS", img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop", count: "12 MODELS" },
                            { name: "WEIGHTS", img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop", count: "24 MODELS" },
                            { name: "RACKS", img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", count: "08 MODELS" },
                            { name: "BENCHES", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop", count: "06 MODELS" }
                        ].map((cat, i) => (
                            <motion.div 
                                key={cat.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                onClick={() => navigate('/shop')}
                                className="category-card group"
                            >
                                <img src={cat.img} alt={cat.name} />
                                <div className="category-content">
                                    <h3 className="text-white">{cat.name}</h3>
                                    <span className="category-count">{cat.count}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FEATURED GEAR [NEW] */}
            <section className="py-32 featured-gear-section">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase block mb-4">ARMORY CHOICE</span>
                            <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase leading-none">
                                FEATURED <span className="text-primary">ARMORY</span>
                            </h2>
                        </motion.div>
                        <motion.button 
                            onClick={() => navigate('/shop')}
                            whileHover={{ scale: 1.05 }}
                            className="text-xs font-black tracking-[0.3em] border-b-2 border-primary pb-2 hover:text-primary transition-all"
                        >
                            VIEW ALL COLLECTIONS →
                        </motion.button>
                    </div>

                    <div className="featured-gear-grid">
                        {products.slice(0, 4).map((product, i) => {
                            return (
                                <motion.div
                                    key={product._id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                    viewport={{ once: true }}
                                    className="featured-gear-card cursor-pointer group"
                                    onClick={() => navigate(`/product/${product._id}`)}
                                >
                                    <div className="gear-image-wrapper relative overflow-hidden">
                                        {product.tags?.[0] && <div className="gear-tag">{product.tags[0]}</div>}
                                        <img 
                                            src={product.baseImage} 
                                            alt={product.name} 
                                            className="transition-transform duration-700 group-hover:scale-110"
                                        />
                                    </div>
                                    <div className="gear-info mt-4">
                                        <span className="text-[10px] font-bold text-gray-500 tracking-widest">{product.brand}</span>
                                        <h3 className="text-xl font-black tracking-tighter uppercase">{product.name}</h3>
                                        <div className="price text-primary font-black mt-1">
                                            FROM ${product.priceRange?.min}
                                        </div>
                                    </div>
                                    <button 
                                        className="add-to-cart-btn-home mt-6 group-hover:bg-primary group-hover:text-black transition-colors"
                                    >
                                        VIEW VARIANTS
                                    </button>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CORE PHILOSOPHY SECTION */}
            <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
                <div className="grid lg:grid-cols-[45%_55%] gap-12 lg:gap-24 items-center">
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={slideLeft}
                        className="relative aspect-square lg:aspect-[4/5] bg-neutral-900 overflow-hidden group border border-white/5 max-h-[400px] mx-auto w-full"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop"
                            alt="Ironman System"
                            className="w-full h-full object-cover opacity-60 transition-all duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                            <h3 className="text-white/10 text-5xl md:text-7xl font-black tracking-widest uppercase text-center select-none">
                                IRONMAN<br />SYSTEM
                            </h3>
                        </div>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={staggerContainer}
                        className="space-y-6 lg:space-y-8"
                    >
                        <motion.div variants={fadeUp}>
                            <span className="text-primary font-bold tracking-widest text-xs uppercase opacity-80">OUR WAY</span>
                            <h2 className="text-4xl md:text-5xl font-black mt-4 mb-6 leading-tight">BUILT FOR the <span className="text-primary">ULTIMATE</span> HOME GYM</h2>
                            <p className="text-gray-400 text-base md:text-lg leading-relaxed font-light">
                                We don’t believe in average gear. Every piece of IRONMAN gear is built to last – using the best steel and the best design.
                            </p>
                        </motion.div>

                        <motion.ul variants={staggerContainer} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-8 border-t border-white/10">
                            {[
                                "11-Gauge Structural Steel",
                                "Competition-Grade Precision",
                                "Commercial-Rated Durability",
                                "Professional Ergonomics"
                            ].map((point, idx) => (
                                <motion.li key={idx} variants={fadeUp} className="flex items-center gap-3 text-xs font-bold tracking-wider text-gray-300">
                                    <span className="w-1.5 h-1.5 bg-primary flex-shrink-0"></span>
                                    {point.toUpperCase()}
                                </motion.li>
                            ))}
                        </motion.ul>
                    </motion.div>
                </div>
            </section>

            {/* SERVICES SNAPSHOT / TRAINING PROGRAMS */}
            <section className="py-32 programs-section relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        className="text-center mb-24"
                    >
                        <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase block mb-4">TRAIN WITH THE BEST</span>
                        <h2 className="text-5xl md:text-6xl font-black tracking-tighter mb-4 uppercase">ELITE <span className="text-primary">PROGRAMS</span></h2>
                        <p className="text-gray-400 text-sm max-w-xl mx-auto mb-12 font-light">All programs use the best IRONMAN gear for the best results.</p>
                        <div className="w-24 h-1 bg-primary mx-auto"></div>
                    </motion.div>

                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
                    >
                        {[
                            { title: "PERSONAL TRAINING", desc: "Elite 1-on-1 coaching utilizing professional IRONMAN rack and bar systems." },
                            { title: "STRENGTH & MUSCLE", desc: "Heavy hypertrophy systems designed for IRONMAN plate and dumbbell sets." },
                            { title: "FAT LOSS", desc: "Metabolic conditioning using our versatile commercial-rated gym accessories." },
                            { title: "GROUP TRAINING", desc: "High-intensity team sessions focusing on explosive power with IRONMAN gear." }
                        ].map((service, idx) => (
                            <motion.div
                                key={idx}
                                variants={fadeUp}
                                onMouseMove={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const x = e.clientX - rect.left;
                                    const y = e.clientY - rect.top;
                                    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
                                    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
                                }}
                                className="program-card group"
                            >
                                <span className="program-number">/ 0{idx + 1}</span>
                                <h3 className="program-title">{service.title}</h3>
                                <p className="program-desc">{service.desc}</p>
                                
                                <div className="mt-8 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <button 
                                        onClick={() => navigate('/programs')}
                                        className="text-[10px] font-black tracking-widest text-primary flex items-center gap-2"
                                    >
                                        EXPLORE PROGRAM <span className="text-lg">→</span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        variants={fadeUp}
                        className="text-center mt-24"
                    >
                        <button 
                            onClick={() => navigate('/programs')}
                            className="inline-flex items-center gap-4 text-primary font-black tracking-[0.3em] text-xs group"
                        >
                            <span className="border-b border-primary pb-1 group-hover:text-white group-hover:border-white transition-all">VIEW ALL PROGRAMS</span>
                            <span className="w-10 h-10 border border-primary flex items-center justify-center group-hover:bg-primary group-hover:text-black transition-all">→</span>
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* TRANSFORMATION PREVIEW / UNIQUE GALLERY */}
            <section className="py-40 px-6 relative overflow-hidden bg-black">
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-center mb-32 gap-12">
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            className="max-w-2xl space-y-8"
                        >
                            <div>
                                <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-4 opacity-80">ARMORY SHOWCASE</span>
                                <h2 className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.85]">
                                    ELITE <span className="text-primary">QUALITY</span>
                                </h2>
                            </div>
                            <p className="text-gray-400 text-lg md:text-xl font-light max-w-lg leading-relaxed border-l-2 border-white/5 pl-8">
                                Our gear doesn't just look good — it performs. Every piece is built for the most disciplined training.
                            </p>
                        </motion.div>
                        <motion.button
                            onClick={() => navigate('/shop')}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            variants={fadeUp}
                            whileHover={{ scale: 1.05, backgroundColor: "#ffef00", color: "#000" }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-white text-black px-16 py-6 font-black text-[10px] tracking-[0.4em] transition-all rounded-sm uppercase whitespace-nowrap shadow-[0_20px_40px_rgba(0,0,0,0.3)]"
                        >
                            SHOP THE ARMORY
                        </motion.button>
                    </div>

                    <div className="transformations-grid">
                        {[
                            { img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop", zigzag: "zigzag-1", label: "PREMIUM STEEL", name: "PLATE SET 01" },
                            { img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", zigzag: "zigzag-1", label: "HEAVY RACK", name: "RACK SYSTEM 02" },
                            { img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop", zigzag: "zigzag-1", label: "ELITE BENCH", name: "BENCH UNIT 03" },
                            { img: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop", zigzag: "zigzag-2 zigzag-row-2", label: "COMP BAR", name: "BARBELL 04" },
                            { img: "https://images.unsplash.com/photo-1583454110331-576bbf1bdbdd?q=80&w=2070&auto=format&fit=crop", zigzag: "zigzag-2", label: "SOLID WEIGHT", name: "KETTLEBELL 05" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className={`transformation-card ${item.zigzag} group`}
                            >
                                <img src={item.img} alt={item.name} className="transformation-image" />
                                <div className="glass-badge">
                                    <span>{item.label}</span>
                                </div>
                                <div className="absolute bottom-4 left-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <h4 className="text-white font-black tracking-widest text-[10px]">{item.name}</h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* VISUAL BREAK / MARQUEE */}
            <section className="py-20 bg-black overflow-hidden relative">

                <div className="equipment-marquee-container space-y-6">
                    {/* Row 1 - Right to Left */}
                    <div className="marquee-track marquee-rtl">
                        {[
                            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1583454110331-576bbf1bdbdd?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
                        ].map((img, i) => (
                            <div key={`rtl-1-${i}`} className="marquee-item">
                                <img src={img} alt="Equipment" loading="lazy" />
                            </div>
                        ))}
                        {/* Duplicate for seamless scroll */}
                        {[
                            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1583454110331-576bbf1bdbdd?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
                        ].map((img, i) => (
                            <div key={`rtl-2-${i}`} className="marquee-item">
                                <img src={img} alt="Equipment" loading="lazy" />
                            </div>
                        ))}
                    </div>

                    {/* Row 2 - Left to Right */}
                    <div className="marquee-track marquee-ltr">
                        {[
                            "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1583454110331-576bbf1bdbdd?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
                        ].map((img, i) => (
                            <div key={`ltr-1-${i}`} className="marquee-item">
                                <img src={img} alt="Equipment" loading="lazy" />
                            </div>
                        ))}
                        {/* Duplicate for seamless scroll */}
                        {[
                            "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1583454110331-576bbf1bdbdd?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
                            "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop"
                        ].map((img, i) => (
                            <div key={`ltr-2-${i}`} className="marquee-item">
                                <img src={img} alt="Equipment" loading="lazy" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FRANCHISE CTA / INDUSTRIAL PREMIUM */}
            <section className="py-48 relative franchise-section overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
                    <motion.div
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                    >
                        <div className="mb-16">
                            <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-8 opacity-60">JOIN THE TEAM</span>
                            <motion.h2 
                                initial={{ y: 40, opacity: 0 }}
                                whileInView={{ y: 0, opacity: 1 }}
                                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                                viewport={{ once: true, margin: "-100px" }}
                                className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-none gradient-move-text"
                            >
                                IRONMAN PARTNER
                            </motion.h2>
                        </div>

                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-4xl md:text-5xl font-black mb-10 tracking-tight uppercase gradient-move-text"
                        >
                            START YOUR OWN IRONMAN
                        </motion.h2>
                        
                        <motion.p 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                            className="text-gray-500 text-xl max-w-2xl mx-auto mb-16 leading-relaxed font-light"
                        >
                            Join the elite. Build a high-performance fitness empire with the most disciplined brand in the industry.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1, duration: 0.5 }}
                        >
                            <motion.button 
                                onClick={() => navigate('/franchise')}
                                whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255, 239, 0, 0.4)" }}
                                whileTap={{ scale: 0.98 }}
                                className="relative group overflow-hidden bg-primary text-black px-16 py-6 font-black tracking-[0.3em] text-xs rounded-sm transition-all"
                            >
                                <span className="relative z-10">APPLY FOR FRANCHISE</span>
                                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                            </motion.button>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Decorative Brackets */}
                <div className="absolute top-20 left-20 w-40 h-40 border-l border-t border-white/5 pointer-events-none"></div>
                <div className="absolute bottom-20 right-20 w-40 h-40 border-r border-b border-white/5 pointer-events-none"></div>
            </section>

            {/* TESTIMONIAL STRIP */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <h3 className="text-primary font-bold tracking-widest text-sm text-center mb-16">WHAT MEMBERS SAY</h3>

                    <div className="flex overflow-hidden relative marquee-container h-24 items-center">
                        <motion.div
                            animate={{ x: [0, -1000] }}
                            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                            className="flex gap-20 whitespace-nowrap"
                        >
                            {[
                                "Best gear I've ever used. The quality is unmatched.",
                                "IRONMAN bars and racks are the best. Truly elite.",
                                "Transformed my home gym with IRONMAN gear. Best investment.",
                                "The durability of this gear is insane. Built to last.",
                                "Professional-grade gear that actually withstands extreme loads.",
                                "Best gear I've ever used. The quality is unmatched.",
                                "IRONMAN bars and racks are the best. Truly elite.",
                                "Transformed my home gym with IRONMAN gear. Best investment.",
                                "The durability of this gear is insane. Built to last.",
                                "Professional-grade gear that actually withstands extreme loads."
                            ].map((text, i) => (
                                <div key={i} className="text-2xl md:text-3xl font-bold tracking-wide text-white/40 italic">
                                    "{text}"
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
