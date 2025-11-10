
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Home, ArrowRightLeft, Wallet, UserCircle, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/payments', icon: ArrowRightLeft, label: 'Payments' },
  { path: '/wallets', icon: Wallet, label: 'Wallets' },
  { path: '/profile', icon: UserCircle, label: 'Profile' },
  { path: '/settings', icon: Settings, label: 'Settings' },
];

const BottomNav = () => {
    const location = useLocation();

    return (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-gray-900/70 backdrop-blur-lg border-t border-purple-800/20">
            <div className="flex justify-around items-center h-20 px-2">
                {navItems.map((item) => (
                    <NavItem key={item.path} {...item} isActive={location.pathname === item.path} />
                ))}
            </div>
        </nav>
    );
};

const NavItem = ({ path, icon: Icon, label, isActive }) => (
    <NavLink
        to={path}
        className="flex flex-col items-center justify-center w-16 text-xs gap-1 transition-all duration-300 relative"
    >
        <div className={`p-2 rounded-full transition-all duration-300 ${isActive ? 'bg-purple-600/20 -translate-y-1' : ''}`}>
             <Icon className={`h-6 w-6 transition-colors ${isActive ? 'text-purple-400' : 'text-gray-400'}`} />
        </div>
        <span className={`transition-opacity duration-300 ${isActive ? 'opacity-100 text-purple-300' : 'opacity-0'}`}>{label}</span>
        {isActive && (
            <motion.div
                className="h-1 w-8 rounded-full bg-purple-400 absolute -bottom-2"
                layoutId="active-indicator"
            />
        )}
    </NavLink>
);


export default BottomNav;
