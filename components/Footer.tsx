import React from 'react';
import { Link } from 'react-router-dom';
import { LogoIcon } from './icons';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-gray-100 dark:bg-slate-900 dark:border-slate-800 py-12 px-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col items-center md:items-start gap-4">
                    <LogoIcon className="h-6 w-auto text-elias-purple opacity-60" />
                    <p className="text-sm text-gray-400">&copy; 2026 Elias Health Ltd. All Rights Reserved</p>
                </div>
                
                <div className="flex flex-wrap justify-center gap-8">
                    <Link to="/" className="text-sm font-semibold text-gray-500 hover:text-elias-purple transition-colors">Home</Link>
                    <Link to="/about" className="text-sm font-semibold text-gray-500 hover:text-elias-purple transition-colors">About</Link>
                    <Link to="/team" className="text-sm font-semibold text-gray-500 hover:text-elias-purple transition-colors">Team</Link>
                    <Link to="/security" className="text-sm font-semibold text-gray-500 hover:text-elias-purple transition-colors">Security</Link>
                    <Link to="/pricing" className="text-sm font-semibold text-gray-500 hover:text-elias-purple transition-colors">Pricing</Link>
                    <Link to="/contact" className="text-sm font-semibold text-gray-500 hover:text-elias-purple transition-colors">Contact</Link>
                    <Link to="/terms" className="text-sm font-semibold text-gray-500 hover:text-elias-purple transition-colors">Terms</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;