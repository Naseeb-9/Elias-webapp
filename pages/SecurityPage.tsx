import React from 'react';
import { CheckCircleIcon, ShieldCheckIcon } from '../components/icons';

const SecurityFeature: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 dark:bg-slate-800 dark:border-slate-700 transition-all hover:shadow-md">
        <div className="flex items-start">
            <div className="bg-elias-purple/10 p-2 rounded-xl mr-4 mt-1">
                <CheckCircleIcon className="w-6 h-6 text-elias-purple flex-shrink-0" />
            </div>
            <div>
                <h3 className="text-xl font-black text-gray-900 dark:text-slate-100">{title}</h3>
                <p className="mt-3 text-gray-600 dark:text-slate-400 font-medium leading-relaxed">{children}</p>
            </div>
        </div>
    </div>
);

const SecurityPage: React.FC = () => {
    return (
        <div className="bg-elias-gray dark:bg-slate-950 min-h-screen">
            <div className="bg-white dark:bg-slate-900 py-24 px-8 border-b border-gray-100 dark:border-slate-800">
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-elias-lightPurple text-elias-purple rounded-full text-sm font-bold mx-auto">
                        <ShieldCheckIcon className="w-4 h-4" />
                        Clinical Data Protection
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-elias-purple">Built for Clinical Data Security</h1>
                    <p className="text-xl text-gray-600 dark:text-slate-400 font-medium max-w-2xl mx-auto">
                        Your trust is our top priority. We are committed to protecting patient and provider data with enterprise-grade security protocols.
                    </p>
                </div>
            </div>

            <div className="py-24 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <SecurityFeature title="Encryption In-Transit & At-Rest">
                            All data transferred between your device and our servers is encrypted using TLS 1.2+. Once stored, your data is protected with AES-256 encryption, the industry standard for securing sensitive information.
                        </SecurityFeature>
                        <SecurityFeature title="HIPAA & Privacy Compliance">
                            Our platform is designed with HIPAA security and privacy rules in mind. We implement the necessary administrative, physical, and technical safeguards to support your compliance needs.
                        </SecurityFeature>
                        <SecurityFeature title="Regional Data Residency">
                            To comply with local regulations and ensure data sovereignty, all clinical data is processed and stored exclusively within secure regional data centers, ensuring your data never leaves the required jurisdiction.
                        </SecurityFeature>
                        <SecurityFeature title="Comprehensive Audit Logging">
                            Detailed audit logs track all access and modifications to protected health information (PHI). This provides a transparent record of all activity, crucial for security analysis and regulatory audits.
                        </SecurityFeature>
                        <SecurityFeature title="Strict PHI Handling">
                            We have rigorous policies and technical controls to manage Protected Health Information (PHI). Access is restricted on a strict need-to-know basis, and our team undergoes mandatory privacy training.
                        </SecurityFeature>
                        <SecurityFeature title="Proactive Security Audits">
                            Our systems undergo regular penetration testing and vulnerability scans by third-party security experts to identify and address potential threats before they can be exploited.
                        </SecurityFeature>
                    </div>
                    
                    <div className="text-center mt-20">
                        <a 
                            href="https://drive.google.com/file/d/1oprgtgNq0nRzoH-9br_Aka-NOt4Bm_9s/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block bg-elias-purple text-slate-100 font-bold py-5 px-10 rounded-[24px] shadow-2xl shadow-elias-purple/20 hover:bg-[#5236a1] transition-all text-lg"
                        >
                            Download Security Whitepaper
                        </a>
                        <p className="mt-6 text-sm text-gray-500 font-medium italic">
                            Updated March 2025 • Version 2.4.1
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SecurityPage;