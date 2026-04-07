import React from 'react';
import { motion } from 'framer-motion';

const Facility = () => {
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
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
                    
                    {/* Tactical Crosshairs */}
                    <div className="absolute top-[30%] left-[10%] w-4 h-4 border-l border-t border-primary/30"></div>
                    <div className="absolute top-[30%] right-[10%] w-4 h-4 border-r border-t border-primary/30"></div>
                    <div className="absolute bottom-[30%] left-[10%] w-4 h-4 border-l border-b border-primary/30"></div>
                    <div className="absolute bottom-[30%] right-[10%] w-4 h-4 border-r border-b border-primary/30"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="flex items-center justify-center gap-4 mb-8"
                    >
                        <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-primary/40"></div>
                        <span className="text-primary font-black text-[9px] uppercase tracking-[0.5em]">THE IRONMAN ARMORY</span>
                        <div className="h-[1px] flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-primary/40"></div>
                    </motion.div>

                    <motion.h1 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-[11rem] font-black tracking-tighter uppercase leading-[0.8] mb-12 drop-shadow-[0_0_50px_rgba(222,247,138,0.3)]"
                    >
                        THE <span className="text-primary">FACILITY</span>
                    </motion.h1>

                    <div className="text-[8px] font-bold tracking-[0.4em] opacity-20 mb-12">
                        SECTOR_01 // CORE_MODULE // COORDINATES: 40.7128° N, 74.0060° W
                    </div>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        A precision-engineered environment designed for extreme physical achievement. Every square inch optimized for performance.
                    </motion.p>
                </div>
            </section>

            {/* TECHNICAL SHOWCASE SECTIONS */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto space-y-40">
                    {[
                        { 
                            title: "STRENGTH FLOOR", 
                            subtitle: "TECHNICAL SPECIFICATIONS / 01",
                            desc: "Equipped with custom Ironman racks, calibrated competition plates, and precision-engineered cable systems. This is where champions are forged through systematic resistance training.",
                            img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop",
                            specs: ["Precision Racks", "Calibrated Plates", "Custom Cable Sys", "Elite Barbells"]
                        },
                        { 
                            title: "RECOVERY LAB", 
                            subtitle: "TECHNICAL SPECIFICATIONS / 02",
                            desc: "Post-training infrared sauna, cryotherapy, and advanced compression recovery systems. Complete the cycle of growth with elite-level metabolic and nervous system recovery.",
                            img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
                            specs: ["Infrared Sauna", "Cryo Protocol", "Hyperbaric Lab", "Compression Sys"]
                        }
                    ].map((section, i) => (
                        <motion.div 
                            key={i} 
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                            viewport={{ once: true }}
                            className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-16 lg:gap-24 items-center`}
                        >
                            <div className="flex-1 relative group overflow-hidden border border-white/10 aspect-video lg:aspect-square">
                                <img 
                                    src={section.img} 
                                    alt={section.title} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60"></div>
                            </div>
                            
                            <div className="flex-1 space-y-8">
                                <div>
                                    <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase block mb-2">{section.subtitle}</span>
                                    <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">{section.title}</h2>
                                </div>
                                <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">{section.desc}</p>
                                
                                <div className="grid grid-cols-2 gap-4 pt-8">
                                    {section.specs.map((spec, sIdx) => (
                                        <div key={sIdx} className="flex items-center gap-3 border border-white/5 p-4 hover:border-primary/50 transition-all group">
                                            <span className="w-1.5 h-1.5 bg-primary group-hover:shadow-[0_0_10px_#FFEF00] transition-all"></span>
                                            <span className="text-[10px] font-black tracking-widest text-gray-500 group-hover:text-white">{spec.toUpperCase()}</span>
                                        </div>
                                    ))}
                                </div>

                                <motion.button 
                                    whileHover={{ x: 10 }}
                                    className="inline-flex items-center gap-4 text-primary font-black tracking-[0.3em] text-xs pt-8 border-t border-white/5 w-full"
                                >
                                    LOG TECHNICAL ACCESS <span>→</span>
                                </motion.button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Facility;
