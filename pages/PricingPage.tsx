import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircleIcon } from '../components/icons';
import ROICalculator from '../components/ROICalculator';
import { motion } from 'motion/react';

interface PricingCardProps {
    plan: string;
    price: string;
    currency: string;
    billingText: string;
    description: string;
    features: string[];
    isDark?: boolean;
    onAction: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, price, currency, billingText, description, features, isDark, onAction }) => {
    const cardClasses = `rounded-[32px] p-10 flex flex-col h-full transition-all duration-500 hover:scale-[1.02] ${
        isDark 
        ? 'bg-[#1e1435] text-white border-none shadow-2xl' 
        : 'bg-white dark:bg-slate-900 text-elias-text dark:text-white border border-gray-100 dark:border-slate-800 shadow-sm'
    }`;
    
    const buttonClasses = `w-full mt-10 py-4 px-6 font-bold rounded-2xl transition-all ${
        isDark 
        ? 'bg-white text-[#1e1435] hover:bg-gray-100' 
        : 'bg-elias-purple text-white hover:bg-[#5236a1] shadow-lg shadow-elias-purple/20'
    }`;

    return (
        <div className={cardClasses}>
            <div className="flex-grow">
                <h3 className={`text-xl font-bold mb-8 ${isDark ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>
                    {plan}
                </h3>
                
                <div className="mb-2">
                    <span className="text-5xl font-black tracking-tighter">
                        {price === "Custom" ? price : `${currency} ${price}`}
                    </span>
                </div>
                
                <p className={`text-sm font-medium mb-8 ${isDark ? 'text-white/50' : 'text-gray-400'}`}>
                    {billingText}
                </p>

                <p className={`text-lg font-bold mb-10 leading-snug ${isDark ? 'text-white' : 'text-elias-text dark:text-white'}`}>
                    {description}
                </p>

                <ul className="space-y-5">
                    {features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-4">
                            <div className={`mt-1 flex-shrink-0 w-5 h-5 rounded-md flex items-center justify-center ${isDark ? 'bg-white/10' : 'bg-elias-purple/10'}`}>
                                <CheckCircleIcon className={`w-3.5 h-3.5 ${isDark ? 'text-white' : 'text-elias-purple'}`} />
                            </div>
                            <span className={`text-sm font-medium leading-relaxed ${isDark ? 'text-white/80' : 'text-gray-600 dark:text-gray-300'}`}>
                                {feature}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
            
            <button onClick={onAction} className={buttonClasses}>
                {price === "Custom" ? 'Contact Sales' : 'Get Started'}
            </button>
        </div>
    );
};

const PricingPage: React.FC = () => {
    const navigate = useNavigate();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
    const [isMalaysia, setIsMalaysia] = useState<boolean | null>(null);

    useEffect(() => {
        const detectLocation = async () => {
            try {
                const response = await fetch('https://ipapi.co/json/');
                const data = await response.json();
                setIsMalaysia(data.country_code === 'MY');
            } catch (error) {
                console.error('Location detection failed:', error);
                setIsMalaysia(false); // Default to non-Malaysia pricing
            }
        };
        detectLocation();
    }, []);

    const currency = isMalaysia ? 'MYR' : '£';
    const premiumPrice = billingCycle === 'monthly' 
        ? (isMalaysia ? '80' : '20') 
        : (isMalaysia ? '800' : '200');
    
    const billingText = billingCycle === 'monthly' 
        ? 'Per user/month billed monthly' 
        : 'Per user/year billed annually';

    return (
        <div className="bg-elias-gray dark:bg-slate-950 py-32 px-6 min-h-screen overflow-hidden relative">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full h-full opacity-30 pointer-events-none">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-elias-purple/20 blur-[120px] rounded-full" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16 space-y-6">
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black text-elias-text dark:text-white tracking-tighter"
                    >
                        Simple, Transparent Pricing.
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl md:text-3xl font-bold text-elias-text dark:text-gray-300 tracking-tight"
                    >
                        Plans designed for clinicians and organizations of all sizes.
                    </motion.p>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-xl text-gray-500 dark:text-gray-400 font-medium"
                    >
                        No hidden fees. Reclaim your clinical hours with Elias AI.
                    </motion.p>
                </div>

                {/* Billing Toggle */}
                <div className="flex justify-center mb-20">
                    <div className="bg-white dark:bg-slate-800 p-1.5 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex items-center relative">
                        <button 
                            onClick={() => setBillingCycle('monthly')}
                            className={`relative z-10 px-8 py-3 text-sm font-bold transition-colors duration-300 ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            Monthly
                            {billingCycle === 'monthly' && (
                                <motion.div 
                                    layoutId="active-billing"
                                    className="absolute inset-0 bg-elias-purple rounded-xl -z-10"
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                        <button 
                            onClick={() => setBillingCycle('annual')}
                            className={`relative z-10 px-8 py-3 text-sm font-bold transition-colors duration-300 ${billingCycle === 'annual' ? 'text-white' : 'text-gray-500 dark:text-gray-400'}`}
                        >
                            Annual ( Save 16% )
                            {billingCycle === 'annual' && (
                                <motion.div 
                                    layoutId="active-billing"
                                    className="absolute inset-0 bg-elias-purple rounded-xl -z-10"
                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-32">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        <PricingCard 
                            plan="Premium"
                            price={premiumPrice}
                            currency={currency}
                            billingText={billingText}
                            description="Great for individual clinicians"
                            features={[
                                "Individual named account",
                                "Ambient AI scribe with multilingual support (BM, English, Manglish)",
                                "OOTB Structured clinical notes (SOAP, Referral Letters, Patient Instructions)",
                                "ICD-10/11 search and mapping",
                                "Human-in-the-loop audit with recording timestamp references"
                            ]}
                            onAction={() => navigate('/contact', { state: { category: 'Sign up for Premium' } })}
                        />
                    </motion.div>
                    
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <PricingCard 
                            plan="Enterprise"
                            price="Custom"
                            currency=""
                            billingText="Customised per yearly sessions cap, billed per contract"
                            description="Multi seats for organisations"
                            isDark={true}
                            features={[
                                "Multi-seat organisation account with admin dashboard and user management",
                                "Everything in Premium",
                                "Organisation-wide customisable note templates",
                                "EMR / HIS export integration",
                                "Dedicated onboarding and customer success support"
                            ]}
                            onAction={() => navigate('/contact', { state: { category: 'Sign up for Enterprise' } })}
                        />
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <ROICalculator />
                </motion.div>
            </div>
        </div>
    );
};

export default PricingPage;
