import React from 'react';
import './Logo.css';

const Logo = ({ size = 'medium' }) => {
    return (
        <div className={`iron-text-logo ${size}`}>
            <span className="logo-iron">IRON</span>
            <span className="logo-man">MAN</span>
        </div>
    );
};

export default Logo;
