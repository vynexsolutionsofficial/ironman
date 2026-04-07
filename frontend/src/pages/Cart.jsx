import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../features/ecommerce/CartContext';
import { Link } from 'react-router-dom';
import './Shop.css'; // Reusing Shop styles for consistency

const Cart = () => {
    const { 
        cart, 
        removeFromCart, 
        updateQuantity, 
        cartTotal, 
        cartCount,
        coupon,
        setCoupon,
        couponApplied,
        applyCoupon,
        discount,
        shipping,
        tax,
        finalTotal
    } = useCart();

    const [paymentMethod, setPaymentMethod] = useState('card');

    const handleApplyCoupon = () => {
        if (!applyCoupon(coupon)) {
            alert('Invalid coupon code. Try IRONMAN10');
        }
    };

    return (
        <div className="shop-page font-outfit pt-40 pb-20">
            <div className="container max-w-7xl mx-auto px-6">
                <header className="mb-20">
                    <div className="accent-line"></div>
                    <Link to="/shop" className="text-[10px] font-black tracking-[0.5em] text-gray-400 hover:text-primary-yellow transition-all mb-6 block uppercase">
                        ← RETURN TO ARMORY
                    </Link>
                    <h1 className="text-7xl md:text-9xl font-black tracking-tighter uppercase leading-[0.8] mb-4 drop-shadow-[0_0_50px_rgba(222,247,138,0.3)]">
                        YOUR <span className="text-primary-yellow">KART</span>
                    </h1>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em]">Sector 04 // Inventory Management</p>
                </header>

                {cart.length === 0 ? (
                    <div className="py-60 text-center border border-black/5 bg-[#fbfbfb] relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 font-black text-[8px] text-gray-200 tracking-widest uppercase">Null_Inventory_Signal</div>
                        <h2 className="text-3xl font-black tracking-tighter uppercase">No Gear Registered</h2>
                        <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-6">Protocol requires at least one unit for deployment.</p>
                        <Link to="/shop" className="mt-12 buy-btn max-w-xs mx-auto">
                            <span>INITIALIZE SHOPPING</span>
                        </Link>
                    </div>
                ) : (
                    <div className="grid lg:grid-cols-3 gap-24">
                        <div className="lg:col-span-2">
                            <div className="border-t-4 border-black mb-12 pt-10 flex justify-between items-baseline">
                                <h2 className="text-[10px] font-black tracking-[0.4em] uppercase">Current Manifest</h2>
                                <span className="text-[10px] text-primary-yellow font-black uppercase">[{cartCount} Units]</span>
                            </div>

                            <div className="divide-y divide-black/5">
                                {cart.map((item) => (
                                    <div key={item._id} className="cart-item-row flex items-center gap-10 py-10 transition-all hover:bg-black/5 px-4 group">
                                        <div className="cart-item-thumb w-32 h-32 bg-gray-50 flex-shrink-0 border border-black/5 overflow-hidden">
                                            <img src={item.img} alt={item.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                                        </div>
                                        <div className="flex-1 space-y-2">
                                            <span className="text-[9px] text-gray-300 font-black uppercase tracking-widest leading-none block">{item.brand}</span>
                                            <h4 className="text-3xl font-black tracking-tighter uppercase leading-none">{item.name}</h4>
                                            <div className="flex gap-4 items-center">
                                                <span className="text-[10px] font-black uppercase tracking-wider text-gray-400">SKU: {item._id.substring(0, 8).toUpperCase()}</span>
                                                <span className="text-[10px] font-black uppercase tracking-wider text-primary-yellow">CERTIFIED</span>
                                            </div>
                                        </div>
                                        <div className="flex border-2 border-black w-fit h-12 bg-white">
                                            <button onClick={() => updateQuantity(item._id, -1)} className="w-12 flex items-center justify-center font-black hover:bg-black hover:text-white transition-all">-</button>
                                            <span className="w-14 flex items-center justify-center font-black text-xs border-x-2 border-black bg-white">{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item._id, 1)} className="w-12 flex items-center justify-center font-black hover:bg-black hover:text-white transition-all">+</button>
                                        </div>
                                        <div className="text-right w-40">
                                            <div className="text-2xl font-black tracking-tighter">${(item.price * item.quantity).toFixed(2)}</div>
                                            <button onClick={() => removeFromCart(item._id)} className="text-[9px] font-black uppercase tracking-[0.2em] text-red-500 mt-3 hover:text-red-700 transition-all underline underline-offset-4">PURGE ITEM</button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-20 border-2 border-black p-12 flex flex-col md:flex-row gap-12 items-center justify-between bg-black text-white">
                                <div className="space-y-6 w-full max-w-md">
                                    <div className="flex items-center gap-4">
                                        <div className="w-3 h-3 bg-primary-yellow"></div>
                                        <h5 className="text-[10px] font-black uppercase tracking-[0.3em] text-white">ACCESS_CODE_PROTOCOL</h5>
                                    </div>
                                    <div className="flex bg-white/5 border border-white/20 p-2 group hover:border-primary-yellow transition-all">
                                        <input 
                                            type="text" 
                                            placeholder="ENTER CIPHER" 
                                            value={coupon}
                                            onChange={(e) => setCoupon(e.target.value)}
                                            className="flex-1 bg-transparent px-6 py-3 font-black text-xs uppercase outline-none text-white placeholder:text-gray-600"
                                        />
                                        <button onClick={handleApplyCoupon} className="bg-primary-yellow text-black px-10 font-black text-[10px] tracking-widest hover:bg-white transition-all uppercase">ACTIVATE</button>
                                    </div>
                                    {couponApplied && <p className="text-primary-yellow text-[9px] font-black uppercase tracking-[0.3em] animate-pulse">OPTIMIZATION PROTOCOL RECOGNIZED (-10%)</p>}
                                </div>
                                <div className="text-[9px] font-bold text-gray-500 max-w-xs text-center md:text-right uppercase tracking-[0.2em] leading-loose">
                                    Input valid Ironman encryption keys to apply systemic discounts. Unauthorized attempts logged.
                                </div>
                            </div>
                        </div>

                        <div className="space-y-12">
                            <div className="cart-summary-card bg-black text-white p-14 border-t-8 border-primary-yellow">
                                <h3 className="text-[10px] font-black tracking-[0.4em] uppercase mb-10 text-primary-yellow">System Total</h3>
                                <div className="space-y-8 text-sm font-black uppercase tracking-widest">
                                    <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
                                        <span className="text-gray-500 text-[10px]">Sub-Selection</span>
                                        <span className="text-xl tracking-tighter">${cartTotal.toFixed(2)}</span>
                                    </div>
                                    {couponApplied && (
                                        <div className="flex justify-between items-baseline text-primary-yellow border-b border-white/5 pb-4">
                                            <span className="text-[10px]">Optimization</span>
                                            <span className="text-xl tracking-tighter">-${discount.toFixed(2)}</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
                                        <span className="text-gray-500 text-[10px]">Logistics</span>
                                        <span className="text-xl tracking-tighter">{shipping === 0 ? 'NEUTRAL' : `$${shipping.toFixed(2)}`}</span>
                                    </div>
                                    <div className="flex justify-between items-baseline border-b border-white/5 pb-4">
                                        <span className="text-gray-500 text-[10px]">Fiscal Tax</span>
                                        <span className="text-xl tracking-tighter">${tax.toFixed(2)}</span>
                                    </div>
                                    
                                    <div className="pt-10 flex flex-col space-y-4">
                                        <span className="text-[10px] uppercase font-black tracking-[0.5em] text-primary-yellow">FINAL_OBLIGATION</span>
                                        <div className="text-6xl font-black tracking-tighter leading-none">${finalTotal.toFixed(2)}</div>
                                    </div>
                                </div>
                                
                                <Link 
                                    to="/checkout"
                                    className="buy-btn mt-16 group !px-0"
                                >
                                    <span>AUTHORIZE CHECKOUT</span>
                                </Link>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-6 border border-black/5 bg-gray-50 flex flex-col items-center justify-center text-center space-y-2">
                                    <div className="w-2 h-2 bg-black rounded-full mb-2"></div>
                                    <span className="text-[8px] font-black uppercase tracking-widest">Secure Gateway</span>
                                </div>
                                <div className="p-6 border border-black/5 bg-gray-50 flex flex-col items-center justify-center text-center space-y-2">
                                    <div className="w-2 h-2 bg-primary-yellow rounded-full mb-2"></div>
                                    <span className="text-[8px] font-black uppercase tracking-widest">Global Ops</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
