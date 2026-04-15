import React, { useState } from 'react';
import { CloseIcon, AppleIcon } from './icons';

interface SignupModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSignupSuccess: () => void;
}

const SignupModal: React.FC<SignupModalProps> = ({ isOpen, onClose, onSignupSuccess }) => {
    const [agreed, setAgreed] = useState(false);
    
    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (agreed) {
            setTimeout(() => {
                onSignupSuccess();
            }, 800);
        } else {
            alert("You must agree to the Terms & Privacy Policy.");
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] animate-fadeIn p-4">
            <div className="bg-white dark:bg-slate-800 rounded-[32px] shadow-2xl p-10 max-w-md w-full relative border border-gray-100 dark:border-slate-700">
                <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-gray-900 dark:hover:text-slate-100 transition-colors">
                    <CloseIcon />
                </button>
                <h2 className="text-3xl font-black text-gray-900 dark:text-slate-100 mb-2">Claim your report</h2>
                <p className="text-gray-600 dark:text-slate-400 mb-8 font-medium">Create your clinical account to export this session and begin your 14-day trial.</p>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-3">
                        <input 
                            type="text" 
                            placeholder="Full Name" 
                            required 
                            className="w-full px-5 py-3.5 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-elias-purple focus:border-elias-purple outline-none dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100 dark:placeholder-slate-500 transition-all font-medium" 
                        />
                        <input 
                            type="email" 
                            placeholder="Clinical Email Address" 
                            required 
                            className="w-full px-5 py-3.5 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-elias-purple focus:border-elias-purple outline-none dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100 dark:placeholder-slate-500 transition-all font-medium" 
                        />
                        <input 
                            type="password" 
                            placeholder="Create Password" 
                            required 
                            className="w-full px-5 py-3.5 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-elias-purple focus:border-elias-purple outline-none dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100 dark:placeholder-slate-500 transition-all font-medium" 
                        />
                    </div>
                    
                    <div className="relative my-8">
                        <div className="absolute inset-0 flex items-center" aria-hidden="true">
                            <div className="w-full border-t border-gray-200 dark:border-slate-700" />
                        </div>
                        <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.2em]">
                            <span className="px-4 bg-white text-gray-500 dark:bg-slate-800 dark:text-slate-500">Secure Sign-in</span>
                        </div>
                    </div>

                    <div className="space-y-3">
                         <button type="button" className="w-full flex items-center justify-center py-3.5 px-4 border border-gray-200 rounded-2xl shadow-sm bg-white text-sm font-bold text-gray-800 hover:bg-gray-50 dark:bg-slate-700 dark:text-slate-100 dark:border-slate-600 dark:hover:bg-slate-600 transition-colors">
                            <svg className="w-5 h-5 mr-3" viewBox="0 0 48 48">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                            </svg>
                            Continue with Google
                        </button>
                         <button type="button" className="w-full flex items-center justify-center py-3.5 px-4 border border-transparent rounded-2xl shadow-sm text-sm font-bold bg-slate-900 text-slate-100 hover:bg-black transition-all">
                            <AppleIcon className="w-5 h-5 mr-3" />
                            Continue with Apple
                        </button>
                    </div>

                    <div className="flex items-start mt-6 mb-8">
                        <input id="terms" name="terms" type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="h-5 w-5 mt-0.5 text-elias-purple border-gray-400 rounded-md focus:ring-elias-purple dark:bg-slate-700 dark:border-slate-500" />
                        <label htmlFor="terms" className="ml-3 block text-xs text-gray-600 dark:text-slate-400 leading-relaxed font-medium">
                            I agree to the <a href="#" className="font-bold text-elias-purple hover:underline">Clinical Terms</a> & <a href="#" className="font-bold text-elias-purple hover:underline">Privacy Policy</a>.
                        </label>
                    </div>

                    <button 
                        type="submit" 
                        disabled={!agreed} 
                        className="w-full bg-elias-purple text-slate-100 font-bold py-4 px-4 rounded-2xl hover:bg-[#5236a1] transition-all shadow-xl shadow-elias-purple/20 disabled:bg-gray-300 disabled:shadow-none disabled:cursor-not-allowed"
                    >
                        Start Free Trial
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SignupModal;