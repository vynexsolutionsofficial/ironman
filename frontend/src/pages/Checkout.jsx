import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Checkout = () => {
    return (
        <div className="min-h-screen bg-black text-white pt-48 pb-20 px-6 font-outfit overflow-x-hidden">
            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-24 relative z-10">
                
                {/* DECORATIVE ELEMENTS */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,239,0,0.05),transparent_70%)] pointer-events-none"></div>

                {/* Payment Detail Section */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-16"
                >
                    <div className="border-b border-white/10 pb-8">
                        <Link to="/shop" className="text-primary font-black tracking-[0.4em] text-[10px] hover:text-white transition-all mb-8 block uppercase">
                            ← RETURN TO ARMORY
                        </Link>
                        <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9] drop-shadow-[0_0_50px_rgba(222,247,138,0.3)]">
                            CHECK<span className="text-primary">OUT</span>
                        </h1>
                    </div>

                    <div className="space-y-12">
                        <section>
                            <span className="text-primary font-black tracking-[0.3em] text-[10px] uppercase block mb-6">SHIPPING PROTOCOL</span>
                            <div className="grid grid-cols-2 gap-8">
                                <input type="text" placeholder="FIRST NAME" className="bg-transparent border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-700" />
                                <input type="text" placeholder="LAST NAME" className="bg-transparent border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-700" />
                                <input type="email" placeholder="SECURE EMAIL" className="col-span-2 bg-transparent border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-700" />
                                <input type="text" placeholder="SHIPPING DESTINATION" className="col-span-2 bg-transparent border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-700" />
                            </div>
                        </section>

                        <section>
                            <span className="text-primary font-black tracking-[0.3em] text-[10px] uppercase block mb-6">GATEWAY SECURE_PAY</span>
                            <div className="p-10 border border-white/10 bg-[#0a0a0a] space-y-8 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 p-4 opacity-20">
                                    <div className="flex gap-2">
                                        <div className="w-8 h-5 bg-white/20 rounded-sm"></div>
                                        <div className="w-8 h-5 bg-white/20 rounded-sm"></div>
                                    </div>
                                </div>
                                <input type="text" placeholder="CARD DATA STRING" className="w-full bg-transparent border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-700" />
                                <div className="grid grid-cols-2 gap-8">
                                    <input type="text" placeholder="EXP / MMYY" className="bg-transparent border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-700" />
                                    <input type="text" placeholder="CVV CODE" className="bg-transparent border-b border-white/10 py-4 text-sm font-black uppercase tracking-widest focus:border-primary outline-none transition-all placeholder:text-gray-700" />
                                </div>
                            </div>
                        </section>
                    </div>
                </motion.div>

                {/* Order Summary Section */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="h-fit"
                >
                    <div className="bg-[#0a0a0a] border border-white/10 p-12 space-y-12">
                        <span className="text-primary font-black tracking-[0.3em] text-[10px] uppercase block border-b border-white/5 pb-6">TRANSACTION OVERVIEW</span>

                        <div className="space-y-6 text-xs font-black tracking-widest opacity-40">
                            <div className="flex justify-between items-center text-white/60">
                                <span>SUBTOTAL OBLIGATION</span>
                                <span className="text-white">$0.00</span>
                            </div>
                            <div className="flex justify-between items-center text-white/60">
                                <span>DELIVERY LOGISTICS</span>
                                <span className="text-white">FREE / COMPLIMENTARY</span>
                            </div>
                            <div className="flex justify-between items-center text-white/60">
                                <span>REGULATORY TAX EST.</span>
                                <span className="text-white">$0.00</span>
                            </div>
                        </div>

                        <div className="pt-12 border-t-2 border-primary flex justify-between items-end">
                            <div className="space-y-2">
                                <span className="text-primary font-black tracking-[0.2em] text-[10px] uppercase">FINAL LIQUIDITY</span>
                                <div className="text-5xl font-black tracking-tighter leading-none">$0.00</div>
                            </div>
                            <button className="bg-primary text-black px-12 py-6 font-black tracking-[0.4em] text-[10px] hover:bg-white transition-all uppercase rounded-sm shadow-[0_0_30px_rgba(255,239,0,0.1)]">
                                EXECUTE ORDER
                            </button>
                        </div>

                        <div className="pt-12 text-[9px] font-black uppercase tracking-widest text-gray-700 leading-relaxed border-t border-white/5 italic">
                            <p className="mb-4">By executing this transaction, you verify and agree to the IRONMAN terms of physical excellence and professional standard protocol.</p>
                            <p>Encrypted via 256-bit secure gateway. Ironman cloud protocol active.</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Checkout;
