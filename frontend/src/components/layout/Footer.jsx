import { Link } from 'react-router-dom';
import './Footer.css';
import Logo from '../common/Logo';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-container">
                <div className="footer-grid">
                    <div className="footer-info">
                        <div className="logo-section" style={{ marginBottom: '2.5rem' }}>
                            <Link to="/">
                                <Logo size="medium" />
                            </Link>
                        </div>
                        <p>Specialized high-performance training systems engineered for those who demand the absolute peak of human physical achievement.</p>
                    </div>

                    <div className="footer-links">
                        <h4>PROTOCOLS</h4>
                        <ul>
                            <li><Link to="/programs">SYSTEMS</Link></li>
                            <li><Link to="/transformations">RESULTS</Link></li>
                            <li><Link to="/facility">FACILITY</Link></li>
                            <li><Link to="/admin/login" className="hover:text-primary transition-colors opacity-30 hover:opacity-100">ADMIN CONTROL</Link></li>
                        </ul>
                    </div>

                    <div className="footer-links">
                        <h4>ARMORY</h4>
                        <ul>
                            <li><Link to="/shop">EQUIPMENT</Link></li>
                            <li><Link to="/shop">SHOP ALL</Link></li>
                            <li><Link to="/franchise">PARTNER</Link></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>SECURE ACCESS</h4>
                        <p>COMM: +1 234 567 890</p>
                        <p>DATA: info@ironmanfitness.com</p>
                        <div className="social-icons">
                            <span>FB</span> <span>IG</span> <span>TW</span>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 IRONMAN FITNESS // ALL RIGHTS RESERVED // SECURE PROTOCOL ACTIVE</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
