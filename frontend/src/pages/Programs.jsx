import React from 'react';
import { motion } from 'framer-motion';

const Programs = () => {
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3
            }
        }
    };

    return (
        <div className="min-h-screen bg-black text-white font-outfit">
            {/* CINEMATIC HERO HEADER */}
            <section className="relative pt-48 pb-24 px-6 overflow-hidden border-b border-white/5 bg-[#050505]">
                {/* Background Tech Layer */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(222,247,138,0.05),transparent_70%)]"></div>
                    
                    {/* Floating HUD Tracers */}
                    <div className="absolute top-[20%] right-[10%] w-[1px] h-20 bg-gradient-to-b from-transparent via-primary/30 to-transparent"></div>
                    <div className="absolute bottom-[20%] left-[15%] w-[1px] h-32 bg-gradient-to-t from-transparent via-primary/20 to-transparent"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-8"
                    >
                        <span className="text-primary font-black text-[9px] uppercase tracking-[0.6em] border-l-2 border-primary pl-4 inline-block">
                            TRAINING ARSENAL // PROTOCOL_04
                        </span>
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-6xl md:text-[10rem] font-black tracking-tighter uppercase leading-[0.8] mb-12 drop-shadow-[0_0_50px_rgba(222,247,138,0.3)]"
                    >
                        ELITE <span className="text-white">PROGRAMS</span>
                    </motion.h1>

                    <div className="flex items-center justify-center gap-6 mb-12 opacity-30">
                        <span className="text-[8px] font-bold tracking-[0.4em]">SYSTEM://READY</span>
                        <div className="w-8 h-[1px] bg-white"></div>
                        <span className="text-[8px] font-bold tracking-[0.4em]">LOAD://OPTIMAL</span>
                    </div>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Every protocol is engineered for measurable physiological progress. Choose your discipline and begin the transformation.
                    </motion.p>
                </div>
            </section>

            {/* PROGRAMS GRID */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
                    >
                        {[
                            { 
                                title: "PERSONAL TRAINING", 
                                desc: "Elite 1-on-1 coaching tailored to your specific biomechanics, metabolic profile, and ultimate goals.",
                                features: ["Biometric Analysis", "Bespoke Programming", "Nutritional Engineering", "Weekly Progress Audits"],
                                accent: "01"
                            },
                            { 
                                title: "STRENGTH & CONDITIONING", 
                                desc: "Advanced athletic performance training designed for durability, maximum power output, and structural integrity.",
                                features: ["Powerlifting Prep", "Hypertrophy Systems", "Mobility Coaching", "Load Tracking"],
                                accent: "02"
                            },
                            { 
                                title: "FAT LOSS PROTOCOL", 
                                desc: "Science-backed nutrition and high-intensity metabolic conditioning designed for rapid fat reduction while preserving lean mass.",
                                features: ["Macros Management", "HIIT Systems", "Body Comp Tracking", "Meal Strategy"],
                                accent: "03"
                            },
                            { 
                                title: "IRONMAN BOOTCAMP", 
                                desc: "High-intensity team-based sessions focusing on explosive athletic performance and relentless cardiovascular conditioning.",
                                features: ["Team Dynamics", "Performance Peaks", "Dynamic Pacing", "Mental Fortitude"],
                                accent: "04"
                            }
                        ].map((program, i) => (
                            <motion.div
                                key={i}
                                variants={fadeUp}
                                className="program-card group"
                                onMouseMove={(e) => {
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    const x = e.clientX - rect.left;
                                    const y = e.clientY - rect.top;
                                    e.currentTarget.style.setProperty("--mouse-x", `${x}px`);
                                    e.currentTarget.style.setProperty("--mouse-y", `${y}px`);
                                }}
                            >
                                <span className="program-number">/ {program.accent}</span>
                                <h3 className="program-title">{program.title}</h3>
                                <p className="program-desc mb-10">{program.desc}</p>
                                
                                <ul className="space-y-4 mb-12">
                                    {program.features.map((feature, fIdx) => (
                                        <li key={fIdx} className="flex items-center gap-3 text-[10px] font-black tracking-widest text-gray-400 group-hover:text-white transition-colors">
                                            <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                                            {feature.toUpperCase()}
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-auto pt-8 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-all duration-500">
                                    <button className="text-[10px] font-black tracking-[0.3em] text-primary flex items-center gap-4 hover:gap-6 transition-all">
                                        ENROLL IN PROTOCOL <span>→</span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Programs;
