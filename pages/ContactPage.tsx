import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircleIcon, ArrowRightIcon, CloseIcon } from '../components/icons';

const COUNTRY_CODES = [
    { code: '+60', name: 'Malaysia' },
    { code: '+65', name: 'Singapore' },
    { code: '+1', name: 'USA/Canada' },
    { code: '+44', name: 'United Kingdom' },
    { code: '+61', name: 'Australia' },
    { code: '+91', name: 'India' },
    { code: '+62', name: 'Indonesia' },
    { code: '+63', name: 'Philippines' },
    { code: '+66', name: 'Thailand' },
    { code: '+84', name: 'Vietnam' },
];

interface Toast {
    message: string;
    type: 'error' | 'success';
}

const ContactPage: React.FC = () => {
    const location = useLocation();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [countryCode, setCountryCode] = useState('+60');
    const [phone, setPhone] = useState('');
    const [category, setCategory] = useState(location.state?.category || 'General');
    const [message, setMessage] = useState('');
    const [b_username, setBUsername] = useState(''); // Honeypot field
    const loadTimestamp = useRef(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [toast, setToast] = useState<Toast | null>(null);

    // Initialize load timestamp on mount
    useEffect(() => {
        loadTimestamp.current = Date.now();
    }, []);

    // Auto-dismiss toast
    useEffect(() => {
        if (toast) {
            const timer = setTimeout(() => setToast(null), 4000);
            return () => clearTimeout(timer);
        }
    }, [toast]);

    // Handle message pre-filling when category changes
    useEffect(() => {
        const timer = setTimeout(() => {
            if (category === 'Schedule a demo') {
                setMessage(prev => {
                    if (!prev || prev.includes('scheduling a live demonstration')) {
                        return `Hi Elias Team,\n\nI am interested in scheduling a live demonstration of Elias for my clinical workflow. Please let me know your availability for a brief walkthrough.\n\nBest regards,\n${name || 'Interested Clinician'}`;
                    }
                    return prev;
                });
            } else if (category === 'Sign up for Premium') {
                setMessage(prev => {
                    if (!prev || prev.includes('signing up for the Premium plan')) {
                        return `Hi Elias Team,\n\nI am interested in signing up for the Premium plan. Please provide me with the next steps to get started.\n\nBest regards,\n${name || 'Interested Clinician'}`;
                    }
                    return prev;
                });
            } else if (category === 'Sign up for Enterprise') {
                setMessage(prev => {
                    if (!prev || prev.includes('more information on the Enterprise solution')) {
                        return `Hi Elias Team,\n\nI am interested in the Enterprise solution for my organization. Please contact me with more information on how we can implement Elias at scale.\n\nBest regards,\n${name || 'Interested Clinician'}`;
                    }
                    return prev;
                });
            } else {
                setMessage(prev => {
                    if (prev.includes('scheduling a live demonstration') || 
                        prev.includes('signing up for the Premium plan') || 
                        prev.includes('more information on the Enterprise solution')) {
                        return '';
                    }
                    return prev;
                });
            }
        }, 0);
        return () => clearTimeout(timer);
    }, [category, name]);

    const validate = () => {
        // 1. Honeypot check
        if (b_username) {
            console.warn('Bot detected: Honeypot field filled');
            return false;
        }

        // 2. Time-analysis check (block if submitted in < 3 seconds)
        const submissionTime = Date.now() - loadTimestamp.current;
        if (submissionTime < 3000) {
            console.warn(`Bot detected: Submission too fast (${submissionTime}ms)`);
            setToast({ message: 'Please wait a moment before submitting.', type: 'error' });
            return false;
        }

        if (!name.trim()) {
            setToast({ message: 'Please fill in your full name', type: 'error' });
            return false;
        }
        if (!email.trim()) {
            setToast({ message: 'Please fill in your email address', type: 'error' });
            return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setToast({ message: 'Please provide a valid email address', type: 'error' });
            return false;
        }
        if (!message.trim()) {
            setToast({ message: 'Please write your message to the team', type: 'error' });
            return false;
        }
        return true;
    };

    const sanitize = (str: string) => {
        return str
            .replace(/<[^>]*>?/gm, '') // Strip HTML tags
            .replace(/[&<>"']/g, (m) => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            }[m] || m)); // Escape special characters
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!validate()) return;

        setIsSubmitting(true);
        
        const sanitizedName = sanitize(name);
        const sanitizedMessage = sanitize(message);

        console.log('Sending message to: inquiry@eliashealth.ai (CC: shazli@eliashealth.ai, danial@eliashealth.ai)', {
            name: sanitizedName,
            email,
            phone: phone ? `${countryCode} ${phone}` : 'Not provided',
            category,
            message: sanitizedMessage
        });

        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSubmitting(false);
        setSubmitted(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (submitted) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center p-8 bg-white dark:bg-slate-950 animate-fadeIn">
                <div className="max-w-md w-full text-center space-y-8">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto text-green-600">
                        <CheckCircleIcon className="w-10 h-10" />
                    </div>
                    <div className="space-y-3">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Inquiry Sent Successfully</h1>
                        <p className="text-gray-600 dark:text-slate-400 leading-relaxed font-medium">
                            Thanks for reaching out, {name.split(' ')[0] || 'Doc'}. We've received your message and our clinical team will get back to you at {email} within one business day.
                        </p>
                    </div>
                    <button 
                        onClick={() => {
                            setSubmitted(false);
                            setName('');
                            setEmail('');
                            setMessage('');
                            setPhone('');
                        }}
                        className="inline-flex items-center gap-2 text-elias-purple font-bold hover:text-[#5236a1] transition-colors"
                    >
                        Send another message
                        <ArrowRightIcon className="w-4 h-4" />
                    </button>
                </div>
            </div>
        );
    }

    const inputClasses = "w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-elias-purple/10 focus:border-elias-purple transition-all text-slate-950 dark:text-white text-base font-semibold placeholder:text-slate-400";
    const selectClasses = "w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-elias-purple/10 focus:border-elias-purple transition-all text-slate-950 dark:text-white text-base font-bold appearance-none cursor-pointer";

    return (
        <div className="min-h-screen bg-white dark:bg-slate-950 pt-32 pb-24 px-8 relative">
            {/* Custom Toast System */}
            {toast && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] animate-fadeIn">
                    <div className={`px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border ${
                        toast.type === 'error' 
                        ? 'bg-red-50 border-red-100 text-red-800' 
                        : 'bg-green-50 border-green-100 text-green-800'
                    }`}>
                        <span className="font-bold text-sm">{toast.message}</span>
                        <button onClick={() => setToast(null)} className="opacity-50 hover:opacity-100 transition-opacity">
                            <CloseIcon className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            <div className="max-w-3xl mx-auto space-y-16">
                {/* Clean, Legible Header */}
                <div className="space-y-6 text-center">
                    <h1 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight">
                        Let's get in <span className="text-elias-purple">touch.</span>
                    </h1>
                    <p className="text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
                        Ready to modernize your clinical workflow? Send us a message and we'll connect you with an expert.
                    </p>
                </div>

                {/* Form Card */}
                <div className="bg-white dark:bg-slate-900 p-8 md:p-14 rounded-[32px] border border-slate-100 dark:border-slate-800 shadow-[0_32px_64px_-16px_rgba(99,68,187,0.1)]">
                    <form onSubmit={handleSubmit} noValidate className="space-y-8">
                        {/* Honeypot field - hidden from humans */}
                        <div className="hidden" aria-hidden="true">
                            <input 
                                type="text" 
                                name="b_username" 
                                tabIndex={-1} 
                                autoComplete="off" 
                                value={b_username}
                                onChange={(e) => setBUsername(e.target.value)}
                            />
                        </div>

                        {/* Grid Row 1: Full Name & Phone Number */}
                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Full Name</label>
                                <input 
                                    type="text" 
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="e.g. Dr. Julian Smith"
                                    className={`${inputClasses} ${toast?.message.includes('full name') ? 'border-red-300 ring-4 ring-red-50' : ''}`}
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Phone Number <span className="text-slate-400 font-normal ml-1">(Optional)</span></label>
                                <div className="flex gap-2">
                                    <select 
                                        value={countryCode}
                                        onChange={(e) => setCountryCode(e.target.value)}
                                        className="px-3 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-elias-purple/10 focus:border-elias-purple transition-all text-slate-950 dark:text-white font-black text-xs sm:w-[100px] appearance-none cursor-pointer"
                                        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%236344BB\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 0.5rem center', backgroundSize: '1rem' }}
                                    >
                                        {COUNTRY_CODES.map(c => (
                                            <option key={c.code} value={c.code} className="dark:bg-slate-900 font-bold">{c.code}</option>
                                        ))}
                                    </select>
                                    <input 
                                        type="tel" 
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        placeholder="123 456 789"
                                        className="flex-1 px-5 py-4 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-4 focus:ring-elias-purple/10 focus:border-elias-purple transition-all text-slate-950 dark:text-white text-base font-semibold placeholder:text-slate-400"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Row 2: Email Address */}
                        <div className="space-y-3">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Email Address</label>
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="clinical@example.com"
                                className={`${inputClasses} ${toast?.message.includes('email address') ? 'border-red-300 ring-4 ring-red-50' : ''}`}
                            />
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Inquiry Category</label>
                            <select 
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className={selectClasses}
                                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%236344BB\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\' /%3E%3C/svg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1.25rem center', backgroundSize: '1.2rem' }}
                            >
                                <option value="General" className="dark:bg-slate-900">General Inquiry</option>
                                <option value="Schedule a demo" className="dark:bg-slate-900">Schedule a demo</option>
                                <option value="Sign up for Premium" className="dark:bg-slate-900">Sign up for Premium</option>
                                <option value="Sign up for Enterprise" className="dark:bg-slate-900">Sign up for Enterprise</option>
                                <option value="Billing" className="dark:bg-slate-900">Billing & Pricing</option>
                                <option value="Security" className="dark:bg-slate-900">Security & Compliance</option>
                            </select>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Your Message</label>
                            <textarea 
                                rows={5}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                placeholder="How can we help you?"
                                className={`${inputClasses} resize-none ${toast?.message.includes('message to the team') ? 'border-red-300 ring-4 ring-red-50' : ''}`}
                            />
                        </div>

                        <div className="pt-4">
                            <button 
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full bg-elias-purple text-white font-bold py-5 rounded-2xl shadow-xl shadow-elias-purple/20 hover:bg-[#5236a1] hover:shadow-2xl transition-all flex items-center justify-center gap-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed group"
                            >
                                {isSubmitting ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        Send Message
                                        <ArrowRightIcon className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                    </>
                                )}
                            </button>
                            <p className="mt-6 text-center text-xs font-semibold text-slate-400 uppercase tracking-widest">
                                Reaching out to inquiry@eliashealth.ai
                            </p>
                        </div>
                    </form>
                </div>

                {/* Office Addresses Section */}
                <div className="grid md:grid-cols-2 gap-12 pt-8">
                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-elias-purple">United Kingdom</h3>
                        <div className="space-y-1">
                            <p className="font-black text-slate-900 dark:text-white">Elias Health Ltd</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                71–75 Shelton Street, Covent Garden,<br />
                                London, WC2H 9JQ, United Kingdom
                            </p>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-elias-purple">Malaysia</h3>
                        <div className="space-y-1">
                            <p className="font-black text-slate-900 dark:text-white">Eli Ai Systems Sdn Bhd</p>
                            <p className="text-sm text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                                Suite 10-01-10 Binjai 8 Lorong Binjai<br />
                                Persiaraan KLCC 50450,<br />
                                W.P. Kuala Lumpur Malaysia
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;