import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LogoIcon, MenuIcon, CloseIcon } from './icons';
import ThemeToggle from './ThemeToggle';

const Header: React.FC = () => {
    const location = useLocation();
    const isLandingPage = location.pathname === '/';
    
    // Default to invisible on landing page, visible elsewhere
    const [isVisible, setIsVisible] = useState(!isLandingPage);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Sync visibility with route changes
    useEffect(() => {
        if (!isLandingPage) {
            const timer = setTimeout(() => setIsVisible(true), 0);
            return () => clearTimeout(timer);
        }
    }, [isLandingPage]);

    useEffect(() => {
        if (!isLandingPage) return;

        const handleScroll = () => {
            const threshold = window.innerHeight * 0.8;
            if (window.scrollY > threshold) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isLandingPage]);

    // Close menu when route changes
    useEffect(() => {
        const timer = setTimeout(() => setIsMenuOpen(false), 0);
        return () => clearTimeout(timer);
    }, [location.pathname]);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isMenuOpen]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Team', path: '/team' },
        { name: 'Security', path: '/security' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Contact', path: '/contact' }
    ];

    return (
        <>
            <header 
                className={`h-20 bg-white dark:bg-slate-900 px-8 flex justify-between items-center fixed top-0 left-0 right-0 z-50 border-b border-gray-100 dark:border-slate-800 transition-all duration-500 ease-in-out shadow-sm ${
                    isVisible 
                    ? 'translate-y-0 opacity-100 visible' 
                    : '-translate-y-full opacity-0 invisible pointer-events-none'
                }`}
            >
                <div className="flex items-center gap-12">
                    <Link to="/" className="text-elias-purple">
                        <LogoIcon className="h-6 w-auto" />
                    </Link>
                    
                    <nav className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.path}
                                to={link.path} 
                                className={`text-sm font-semibold transition-colors ${location.pathname === link.path ? 'text-elias-purple' : 'text-gray-500 dark:text-slate-400 hover:text-elias-purple dark:hover:text-elias-purple'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-6">
                    <ThemeToggle />
                    <a 
                        href="https://dashboardv2.eliashealth.app/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hidden sm:block text-sm font-bold text-gray-500 hover:text-elias-purple transition-colors"
                    >
                        Log in
                    </a>
                    
                    {/* Mobile Menu Toggle */}
                    <button 
                        onClick={() => setIsMenuOpen(true)}
                        className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:text-elias-purple transition-colors"
                        aria-label="Open menu"
                    >
                        <MenuIcon className="w-7 h-7" />
                    </button>
                </div>
            </header>

            {/* Mobile Navigation Drawer */}
            <div 
                className={`fixed inset-0 z-[100] transition-all duration-500 md:hidden ${
                    isMenuOpen ? 'visible' : 'invisible'
                }`}
            >
                {/* Backdrop */}
                <div 
                    className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-500 ${
                        isMenuOpen ? 'opacity-100' : 'opacity-0'
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                ></div>

                {/* Drawer Content */}
                <div 
                    className={`absolute top-0 right-0 h-full w-[80%] max-w-sm bg-white dark:bg-slate-900 shadow-2xl flex flex-col transition-transform duration-500 ease-out ${
                        isMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
                >
                    <div className="p-8 flex justify-between items-center border-b border-gray-50 dark:border-slate-800">
                        <div className="flex items-center gap-4">
                            <LogoIcon className="h-6 w-auto text-elias-purple" />
                            <ThemeToggle />
                        </div>
                        <button 
                            onClick={() => setIsMenuOpen(false)}
                            className="p-2 text-gray-500 dark:text-gray-400"
                            aria-label="Close menu"
                        >
                            <CloseIcon className="w-6 h-6" />
                        </button>
                    </div>

                    <nav className="flex-grow p-8 flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <Link 
                                key={link.path}
                                to={link.path}
                                className={`text-xl font-bold transition-all ${
                                    location.pathname === link.path 
                                    ? 'text-elias-purple translate-x-2' 
                                    : 'text-gray-600 dark:text-gray-300 hover:text-elias-purple'
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link 
                            to="/terms" 
                            className="text-xl font-bold text-gray-600 dark:text-gray-300 hover:text-elias-purple"
                        >
                            Terms
                        </Link>
                        
                        <div className="mt-auto pt-8 border-t border-gray-50 dark:border-slate-800">
                            <a 
                                href="https://dashboardv2.eliashealth.app/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full py-4 bg-elias-purple text-white rounded-2xl flex items-center justify-center font-bold shadow-lg shadow-elias-purple/20"
                            >
                                Log in
                            </a>
                        </div>
                    </nav>

                    <div className="p-8 text-center text-xs text-gray-400 font-medium">
                        &copy; 2026 Elias Health Ltd. All Rights Reserved
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;