import React from 'react';
import { motion } from 'framer-motion';

const Franchise = () => {
    const fadeUp = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.16, 1, 0.3, 1] } }
    };

    return (
        <div className="min-h-screen bg-black text-white font-outfit overflow-x-hidden">
            {/* CINEMATIC HERO HEADER */}
            <section className="relative pt-48 pb-32 px-6 overflow-hidden border-b border-white/5 bg-[#050505]">
                {/* Background Tech Layer */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-30"></div>
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_2px,transparent_2px),linear-gradient(90deg,rgba(255,255,255,0.02)_2px,transparent_2px)] bg-[size:120px_120px]"></div>
                </div>

                {/* HUD Elements */}
                <div className="absolute top-40 right-20 text-[10px] font-black text-primary/40 rotate-90 tracking-[0.5em] hidden lg:block">
                    OP_ALPHA_SECURE // LVL_04
                </div>
                
                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, tracking: "1.5em" }}
                        animate={{ opacity: 1, tracking: "0.6em" }}
                        transition={{ duration: 1.5 }}
                        className="mb-10"
                    >
                        <span className="text-primary font-black text-[10px] uppercase inline-block border-y border-primary/30 py-2">
                            GLOBAL EXPANSION OPPORTUNITY
                        </span>
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                        className="text-7xl md:text-[12rem] font-black tracking-tighter uppercase leading-[0.8] mb-14 drop-shadow-[0_0_60px_rgba(222,247,138,0.4)]"
                    >
                        IRONMAN <span className="text-primary">PARTNER</span>
                    </motion.h1>

                    <div className="flex flex-col items-center gap-6">
                        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent opacity-50"></div>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                            className="text-gray-400 text-lg md:text-2xl max-w-4xl mx-auto font-light leading-relaxed"
                        >
                            Join the most exclusive high-performance gym network on the planet. We provide the systems, the equipment, and the brand power.
                        </motion.p>
                    </div>
                </div>
            </section>

            {/* PARTNERSHIP BENEFITS - Quick Overview */}
            <section className="py-24 px-6 border-b border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "TURNKEY SYSTEMS", desc: "Proprietary operational protocols engineered for maximum scalability." },
                            { title: "GLOBAL AUTHORITY", desc: "Leverage a brand that commands respect in every high-performance sector." },
                            { title: "ELITE SUPPORT", desc: "Direct access to our development team for site design and launch." }
                        ].map((benefit, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                viewport={{ once: true }}
                                className="p-8 border border-white/5 bg-[#0a0a0a] group hover:border-primary/40 transition-all"
                            >
                                <div className="text-primary font-black mb-4 text-xs tracking-tighter">0{i + 1} //</div>
                                <h3 className="text-lg font-black tracking-tight mb-2 uppercase">{benefit.title}</h3>
                                <p className="text-gray-500 text-sm font-light leading-relaxed">{benefit.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ECOSYSTEM BLUEPRINT */}
            <section className="py-40 px-6 relative overflow-hidden bg-[#050505]">
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
                        <div className="max-w-2xl">
                            <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase block mb-4 underline decoration-primary/30 underline-offset-8">INFRASTRUCTURE MODULE</span>
                            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase leading-none">THE <span className="text-primary">ECOSYSTEM</span></h2>
                        </div>
                        <div className="text-right hidden md:block">
                            <div className="text-[10px] font-black text-white/20 tracking-[0.3em] uppercase mb-1">Status: Active</div>
                            <div className="w-32 h-[1px] bg-primary/20"></div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-1px bg-white/5">
                        {[
                            { 
                                title: "SUPPLY CHAIN", 
                                icon: "⚡", 
                                features: ["Global Logistics Control", "Direct-to-Facility Equipment", "Preferred Vendor Protocols"] 
                            },
                            { 
                                title: "DIGITAL OS", 
                                icon: "💻", 
                                features: ["Member Management App", "Performance Analytics Engine", "Automated Billing Systems"] 
                            },
                            { 
                                title: "METHODOLOGY", 
                                icon: "🧠", 
                                features: ["Proprietary Training Protocols", "Staff Education Pipeline", "Nutritional Engineering Data"] 
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-black p-12 hover:bg-[#0a0a0a] transition-all group">
                                <div className="text-4xl mb-8 grayscale group-hover:grayscale-0 transition-all">{item.icon}</div>
                                <h4 className="text-2xl font-black tracking-tight mb-8 uppercase text-white group-hover:text-primary transition-colors">{item.title}</h4>
                                <ul className="space-y-4">
                                    {item.features.map((f, i) => (
                                        <li key={i} className="flex items-center gap-4 text-[11px] font-bold tracking-wider text-gray-500">
                                            <div className="w-1.5 h-1.5 bg-primary/40 group-hover:bg-primary transition-colors"></div>
                                            {f.toUpperCase()}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* INVESTMENT TIERS TABLE */}
            <section className="py-40 px-6 bg-[#050505] relative">
                {/* HUD Corners */}
                <div className="absolute top-20 left-10 w-4 h-4 border-t-2 border-l-2 border-primary/30"></div>
                <div className="absolute bottom-20 right-10 w-4 h-4 border-b-2 border-r-2 border-primary/30"></div>
                
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-24">
                        <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-6 animate-pulse">FINANCIAL_SPECIFICATIONS</span>
                        <h2 className="text-5xl md:text-8xl font-black tracking-tighter uppercase mb-4 drop-shadow-[0_0_40px_rgba(222,247,138,0.2)]">DEPLOYMENT <span className="text-primary">TIERS</span></h2>
                    </div>

                    <div className="overflow-x-auto border border-white/10 bg-black shadow-2xl">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-white/20 bg-white/[0.03] backdrop-blur-md">
                                    <th className="p-10 text-[10px] font-black tracking-[0.4em] uppercase text-gray-500">Metric_Parameter</th>
                                    <th className="p-10 text-[14px] font-black tracking-[0.2em] uppercase text-primary border-l border-white/10 animate-pulse">01. Studio</th>
                                    <th className="p-10 text-[14px] font-black tracking-[0.2em] uppercase text-primary border-l border-white/10">02. Performance</th>
                                    <th className="p-10 text-[14px] font-black tracking-[0.2em] uppercase text-primary border-l border-white/10">03. Elite_Global</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {[
                                    { param: "Surface_Area", t1: "3,000 SQ FT", t2: "8,000 SQ FT", t3: "20,000+ SQ FT", val1: 20, val2: 50, val3: 100 },
                                    { param: "Gear_Protocol", t1: "STNDRD_ARMORY", t2: "FULL_TECHNICAL", t3: "PROTO_CUSTOM", val1: 30, val2: 65, val3: 100 },
                                    { param: "Initial_Entry", t1: "$250K - $400K", t2: "$600K - $900K", t3: "$1.5M - $3M+", val1: 15, val2: 40, val3: 100 },
                                    { param: "Staff_Matrix", t1: "04 - 06 UNITS", t2: "10 - 15 UNITS", t3: "25+ UNITS", val1: 25, val2: 60, val3: 100 },
                                    { param: "Support_Level", t1: "SECURED", t2: "PRIO_ALPHA", t3: "24/7_DEDICATED", val1: 40, val2: 75, val3: 100 }
                                ].map((row, idx) => (
                                    <tr key={idx} className="hover:bg-white/[0.03] transition-all group">
                                        <td className="p-10 text-[11px] font-black tracking-widest uppercase text-gray-400 font-archivo relative">
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-primary group-hover:h-full transition-all"></div>
                                            {row.param}
                                        </td>
                                        {[row.t1, row.t2, row.t3].map((val, vIdx) => (
                                            <td key={vIdx} className="p-10 border-l border-white/5">
                                                <div className="text-sm font-light text-white font-archivo tracking-tight mb-3 transition-colors group-hover:text-primary">
                                                    {val}
                                                </div>
                                                <div className="w-full h-1 bg-white/5 overflow-hidden">
                                                    <motion.div 
                                                        initial={{ width: 0 }}
                                                        whileInView={{ width: `${vIdx === 0 ? row.val1 : vIdx === 1 ? row.val2 : row.val3}%` }}
                                                        transition={{ duration: 1, delay: idx * 0.1 }}
                                                        className="h-full bg-primary/40 group-hover:bg-primary transition-colors"
                                                    />
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* DEVELOPMENT PIPELINE (Timeline) */}
            <section className="py-40 px-6 bg-primary text-black">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row items-end justify-between mb-32 border-b-4 border-black pb-12">
                        <h2 className="text-5xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8]">THE <br/>PROCESS</h2>
                        <div className="text-right mt-8 md:mt-0">
                            <span className="text-[10px] font-black tracking-[0.4em] uppercase block">PHASE_TRACKING // ACTIVE</span>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-12">
                        {[
                            { phase: "01", title: "ACQUISITION", sub: "Application & Initial Audit" },
                            { phase: "02", title: "STRATEGY", sub: "Territory & Site Analysis" },
                            { phase: "03", title: "BUILDOUT", sub: "Technical Installation" },
                            { phase: "04", title: "IGNITION", sub: "Global Network Launch" }
                        ].map((step, idx) => (
                            <div key={idx} className="space-y-6 relative border-l-2 border-black/10 pl-8 md:border-l-0 md:pl-0">
                                <span className="text-4xl font-black tracking-tighter block">/ {step.phase}</span>
                                <h3 className="text-2xl font-black tracking-tighter uppercase leading-none">{step.title}</h3>
                                <p className="text-xs font-bold uppercase tracking-widest leading-loose opacity-60 max-w-[200px]">{step.sub}</p>
                                {idx < 3 && <div className="hidden md:block absolute top-[1.2rem] -right-6 w-12 h-[2px] bg-black/10"></div>}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* PREMIUM PARTNER ACQUISITION FORM */}
            <section className="py-40 px-6 bg-[#0a0a0a]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-24">
                        <span className="text-primary font-black tracking-[0.5em] text-[10px] uppercase block mb-8">SECURE ENTRANCE PROTOCOL</span>
                        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-none">APPLY FOR <span className="text-primary">PARTNERSHIP</span></h2>
                    </div>

                    <form className="grid md:grid-cols-2 gap-10">
                        <div className="space-y-3 group">
                            <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase group-hover:text-primary transition-colors flex items-center gap-2">
                                <span className="w-1 h-1 bg-primary/20 group-hover:bg-primary"></span>
                                Partner_Identity
                            </label>
                            <input type="text" placeholder="ENTER FULL LEGAL NAME" className="w-full bg-white/[0.03] border border-white/10 p-5 text-sm font-bold uppercase tracking-widest focus:border-primary focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(222,247,138,0.1)] outline-none transition-all placeholder:text-gray-700" />
                        </div>
                        <div className="space-y-3 group">
                            <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase group-hover:text-primary transition-colors flex items-center gap-2">
                                <span className="w-1 h-1 bg-primary/20 group-hover:bg-primary"></span>
                                Sec_Comm_Protocol
                            </label>
                            <input type="email" placeholder="ACTIVE_EMAIL_SECURE" className="w-full bg-white/[0.03] border border-white/10 p-5 text-sm font-bold uppercase tracking-widest focus:border-primary focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(222,247,138,0.1)] outline-none transition-all placeholder:text-gray-700" />
                        </div>
                        <div className="space-y-3 group">
                            <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase group-hover:text-primary transition-colors flex items-center gap-2">
                                <span className="w-1 h-1 bg-primary/20 group-hover:bg-primary"></span>
                                Target_Global_Sector
                            </label>
                            <input type="text" placeholder="SPECIFY PRIMARY TERRITORY" className="w-full bg-white/[0.03] border border-white/10 p-5 text-sm font-bold uppercase tracking-widest focus:border-primary focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(222,247,138,0.1)] outline-none transition-all placeholder:text-gray-700" />
                        </div>
                        <div className="space-y-3 group">
                            <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase group-hover:text-primary transition-colors flex items-center gap-2">
                                <span className="w-1 h-1 bg-primary/20 group-hover:bg-primary"></span>
                                Liquid_Capital_Matrix
                            </label>
                            <div className="relative">
                                <select className="w-full bg-[#0a0a0a] border border-white/10 p-5 text-sm font-bold uppercase tracking-widest focus:border-primary focus:bg-white/[0.06] outline-none transition-all appearance-none cursor-pointer">
                                    <option>$250K - $500K</option>
                                    <option>$500K - $1M</option>
                                    <option>$1M - $3M</option>
                                    <option>$3M+</option>
                                </select>
                                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none opacity-40">▼</div>
                            </div>
                        </div>
                        <div className="md:col-span-2 space-y-3 pt-4 group">
                            <label className="text-[10px] font-black tracking-[0.3em] text-white/40 uppercase group-hover:text-primary transition-colors flex items-center gap-2">
                                <span className="w-1 h-1 bg-primary/20 group-hover:bg-primary"></span>
                                Operational_Bio_String
                            </label>
                            <textarea placeholder="DESCRIBE RELEVANT SECTOR EXPERIENCE & RESOURCES..." className="w-full bg-white/[0.03] border border-white/10 p-5 text-sm font-bold uppercase tracking-widest focus:border-primary focus:bg-white/[0.06] focus:shadow-[0_0_20px_rgba(222,247,138,0.1)] outline-none transition-all h-40 placeholder:text-gray-700" />
                        </div>
                        <div className="md:col-span-2 pt-6">
                            <button className="w-full bg-primary text-black py-8 font-black tracking-[0.5em] text-xs hover:bg-white transition-all uppercase shadow-[0_20px_40px_rgba(222,247,138,0.1)]">
                                SUBMIT PARTNERSHIP PROTOCOL
                            </button>
                            <p className="mt-8 text-[9px] font-black text-center text-white/20 tracking-[0.2em] uppercase leading-relaxed">
                                Submission of this form initiates a Stage 1 background security audit. <br/>All data encrypted via Ironman Alpha Protocol.
                            </p>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
};

export default Franchise;
