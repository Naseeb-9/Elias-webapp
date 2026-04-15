import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogoIcon, MailIcon, LockIcon, EyeIcon, LoginIcon, AppleIcon, GoogleIcon } from '../components/icons';

const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock login - redirected to home since dashboard is removed
        navigate('/');
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-[#F7F7F7] dark:bg-slate-950 font-inter">
            {/* Left side: Branding */}
            <div className="hidden md:flex md:w-[45%] bg-elias-purple p-16 flex-col justify-between text-white relative overflow-hidden">
                <div className="z-10">
                    <LogoIcon className="h-8 w-auto" />
                </div>
                
                <div className="z-10 space-y-6 max-w-sm">
                    <h2 className="text-3xl font-bold leading-tight">
                        Real-Time Medical Voice Transcription
                    </h2>
                    <p className="text-white/80 text-sm leading-relaxed font-medium">
                        Capture the conversation as it happens. Our speech engine is fine-tuned to medical language, enabling accurate tracking of medical consultations.
                    </p>
                    
                    {/* Pagination indicators */}
                    <div className="flex gap-2 pt-4">
                        <div className="h-1.5 w-6 bg-white rounded-full"></div>
                        <div className="h-1.5 w-1.5 bg-white/40 rounded-full"></div>
                        <div className="h-1.5 w-1.5 bg-white/40 rounded-full"></div>
                    </div>
                </div>

                {/* Decorative circles */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl"></div>
            </div>

            {/* Right side: Login Form */}
            <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white dark:bg-slate-900 relative">
                <div className="w-full max-w-md space-y-10">
                    <div className="space-y-3">
                        <h1 className="text-4xl font-bold text-gray-900 dark:text-slate-100">Welcome to Elias Health</h1>
                        <p className="text-gray-500 dark:text-slate-400 font-medium">Please sign in with your email and password below</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Email</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <MailIcon className="h-5 w-5 text-gray-400" />
                                </div>
                                <input 
                                    type="email" 
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your email"
                                    className="w-full pl-12 pr-4 py-3.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-elias-purple/20 focus:border-elias-purple outline-none transition-all dark:text-slate-100 font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold text-gray-500 uppercase tracking-wide">Password</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <LockIcon className="h-5 w-5 text-gray-400" />
                                </div>
                                <input 
                                    type="password" 
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="your password"
                                    className="w-full pl-12 pr-12 py-3.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-elias-purple/20 focus:border-elias-purple outline-none transition-all dark:text-slate-100 font-medium"
                                />
                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
                                    <button type="button" className="text-gray-400 hover:text-gray-600 transition-colors">
                                        <EyeIcon className="h-5 w-5" />
                                    </button>
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <a href="#" className="text-sm font-bold text-elias-purple hover:underline">Forgot password?</a>
                            </div>
                        </div>

                        <button 
                            type="submit"
                            className="w-fit px-8 py-3.5 bg-elias-purple text-white font-bold rounded-xl shadow-lg shadow-elias-purple/20 hover:bg-[#5236a1] transition-all flex items-center gap-3"
                        >
                            Sign in
                            <LoginIcon className="w-5 h-5 rotate-180" />
                        </button>
                    </form>

                    <div className="relative py-4">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-3/4 border-t border-gray-100 dark:border-slate-800"></div>
                        </div>
                        <div className="relative flex items-center gap-4">
                            <span className="text-sm text-gray-400 font-medium bg-white dark:bg-slate-900 pr-4">Or sign in using</span>
                            <div className="flex gap-3">
                                <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
                                    <GoogleIcon className="w-5 h-5" />
                                </button>
                                <button className="p-2 border border-gray-200 dark:border-slate-700 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all">
                                    <AppleIcon className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-6 right-8 text-[11px] text-gray-400 font-medium uppercase tracking-wider">
                    © Elias Health. All rights reserved
                </div>
            </div>
        </div>
    );
};

export default LoginPage;