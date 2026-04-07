import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('ironman_cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem('ironman_cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item._id === product._id);
            if (existingItem) {
                return prevCart.map(item =>
                    item._id === product._id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
    };

    const removeFromCart = (productId) => {
        setCart(prevCart => prevCart.filter(item => item._id !== productId));
    };

    const updateQuantity = (productId, delta) => {
        setCart(prevCart =>
            prevCart.map(item => {
                if (item._id === productId) {
                    const newQuantity = Math.max(1, item.quantity + delta);
                    return { ...item, quantity: newQuantity };
                }
                return item;
            })
        );
    };
    const clearCart = () => setCart([]);

    const [couponApplied, setCouponApplied] = useState(false);
    const [coupon, setCoupon] = useState('');

    const applyCoupon = (code) => {
        if (code.toUpperCase() === 'IRONMAN10') {
            setCouponApplied(true);
            return true;
        }
        return false;
    };

    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    
    const discount = couponApplied ? cartTotal * 0.1 : 0;
    const shipping = cartTotal > 1500 || cartTotal === 0 ? 0 : 75;
    const tax = (cartTotal - discount) * 0.08;
    const finalTotal = cartTotal - discount + shipping + tax;

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            cartCount,
            cartTotal,
            coupon,
            setCoupon,
            couponApplied,
            applyCoupon,
            discount,
            shipping,
            tax,
            finalTotal
        }}>
            {children}
        </CartContext.Provider>
    );
};
