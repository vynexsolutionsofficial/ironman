import React from 'react';
import { motion } from 'framer-motion';

const Transformations = () => {
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <div className="min-h-screen bg-black text-white font-outfit overflow-x-hidden">
            {/* CINEMATIC HERO HEADER */}
            <section className="relative pt-48 pb-24 px-6 overflow-hidden border-b border-white/5 bg-[#050505]">
                {/* Background Tech Layer */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]"></div>
                    <div className="absolute top-1/4 left-1/4 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_#def78a] opacity-40"></div>
                    <div className="absolute bottom-1/3 right-1/4 w-1 h-1 bg-primary rounded-full shadow-[0_0_10px_#def78a] opacity-40"></div>
                </div>

                <div className="absolute top-32 left-10 text-[8px] font-black tracking-[0.5em] text-white/10 uppercase vertical-text hidden md:block">
                    PROTOCOL_ACTIVE // TRANSFORM_LOG_DATA
                </div>

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-6 px-4 py-1 border border-primary/20 inline-block rounded-full">
                            THE MANIFESTATION OF DISCIPLINE
                        </span>
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] mt-10 drop-shadow-[0_0_50px_rgba(222,247,138,0.3)]"
                    >
                        REAL <span className="text-primary">RESULTS</span>
                    </motion.h1>

                    <div className="flex items-center justify-center gap-4 mt-12 mb-8 opacity-40">
                        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-white"></div>
                        <div className="text-[10px] font-black tracking-[0.3em] uppercase">Sector 01 // Archive</div>
                        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-white"></div>
                    </div>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Our members don’t just train — they transform. Witness the physical evidence of the IRONMAN protocol.
                    </motion.p>
                </div>
            </section>

            {/* TRANSFORMATIONS GALLERY GRID */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { img: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1974&auto=format&fit=crop", label: "12 WEEKS", name: "ATHLETE 01", type: "STRENGTH" },
                            { img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop", label: "8 WEEKS", name: "ATHLETE 02", type: "FAT LOSS" },
                            { img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop", label: "IRONMAN SYS", name: "ATHLETE 03", type: "SYSTEM" },
                            { img: "https://images.unsplash.com/photo-1581009146145-b5ef03a94e78?q=80&w=2070&auto=format&fit=crop", label: "24 WEEKS", name: "ATHLETE 04", type: "HYPERTROPHY" },
                            { img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop", label: "STRENGTH CORE", name: "ATHLETE 05", type: "CORE" },
                            { img: "https://images.unsplash.com/photo-1581009146145-b5ef03a94e78?q=80&w=2070&auto=format&fit=crop", label: "16 WEEKS", name: "ATHLETE 06", type: "ATHLETIC" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.8, delay: idx * 0.1 }}
                                viewport={{ once: true }}
                                className="transformation-card group aspect-[4/5] relative overflow-hidden"
                            >
                                <img 
                                    src={item.img} 
                                    alt={item.name} 
                                    className="transformation-image w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                                />
                                <div className="glass-badge">
                                    <span>{item.label}</span>
                                </div>
                                <div className="absolute inset-x-0 bottom-0 p-8 bg-gradient-to-t from-black via-black/60 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-primary font-black tracking-[0.3em] text-[10px] block mb-2">{item.type} PROTOCOL</span>
                                    <h4 className="text-white font-black tracking-widest text-lg">{item.name}</h4>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Transformations;
