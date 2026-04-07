import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react'; // Added useState and useEffect imports
import { useCart } from '../../features/ecommerce/CartContext';
import './Header.css';
import Logo from '../common/Logo';

const Header = () => {
    const { cartCount } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const isShop = location.pathname === '/shop';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`main-header ${scrolled ? 'scrolled' : ''} ${isShop ? 'light-theme is-shop-page' : ''}`}>
            <div className="container">
                <div className="logo-section">
                    <Link to="/">
                        <Logo size="small" />
                    </Link>
                </div>
                <nav className="nav-links">
                    <NavLink to="/" end>Home</NavLink>
                    <NavLink to="/shop">Shop</NavLink>
                    <NavLink to="/programs">Programs</NavLink>
                    <NavLink to="/transformations">Results</NavLink>
                    <NavLink to="/facility">Facility</NavLink>
                    <NavLink to="/franchise">Franchise</NavLink>
                </nav>
                <div className="header-actions">
                    <button className="icon-btn search-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </button>
                    <button className="icon-btn profile-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </button>
                    <Link to="/cart" className="icon-btn cart-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
                        {cartCount > 0 && (
                            <span className="cart-badge">{cartCount}</span>
                        )}
                    </Link>
                </div>
            </div>

            <AnimatePresence>
                {isShop && (
                    <motion.nav 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="header-shop-sub-nav"
                    >
                        <div className="container">
                            <div className="header-sub-nav-container">
                                {["New Arrivals", "Gym Equipment", "Weightlifting Bars", "Power Racks", "Heavy Weights", "Benches", "Accessories", "Cycles"].map((item, idx) => (
                                    <motion.button 
                                        key={item} 
                                        className="header-sub-nav-item"
                                        whileHover={{ scale: 1.05, color: "#000" }}
                                        whileTap={{ scale: 0.95 }}
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: idx * 0.03 }}
                                    >
                                        {item}
                                    </motion.button>
                                ))}
                            </div>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
