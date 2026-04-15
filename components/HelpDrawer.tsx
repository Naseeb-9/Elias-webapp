import React, { useState, useEffect } from 'react';
import { CloseIcon } from './icons';

interface HelpDrawerProps {
    isOpen: boolean;
    onClose: () => void;
}

const HelpDrawer: React.FC<HelpDrawerProps> = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState('faq');

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    if (!isOpen) return null;

    const renderContent = () => {
        switch (activeTab) {
            case 'faq':
                return (
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold dark:text-slate-100">How does the recording work?</h4>
                            <p className="text-gray-600 text-sm dark:text-slate-400">Simply click the microphone button to start recording your session. Elias transcribes in real-time.</p>
                        </div>
                        <div>
                            <h4 className="font-semibold dark:text-slate-100">Is my data secure?</h4>
                            <p className="text-gray-600 text-sm dark:text-slate-400">Yes, we use end-to-end encryption and are built for clinical data security. See our Security page for more.</p>
                        </div>
                         <div>
                            <h4 className="font-semibold dark:text-slate-100">Can I use this on my mobile?</h4>
                            <p className="text-gray-600 text-sm dark:text-slate-400">Absolutely. Elias is fully responsive and works seamlessly on desktops, tablets, and mobile devices.</p>
                        </div>
                    </div>
                );
            case 'feedback':
                return (
                    <form action="mailto:support@eliashealth.ai?cc=shazli@eliashealth.ai,danial@eliashealth.ai" method="post" encType="text/plain">
                        <textarea name="feedback" rows={5} className="w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="Share your thoughts..."></textarea>
                        <button type="submit" className="mt-2 w-full bg-teal-DEFAULT text-white py-2 rounded-md hover:bg-teal-dark">Send Feedback</button>
                    </form>
                );
            case 'issue':
                 return (
                    <form action="mailto:support@eliashealth.ai?cc=shazli@eliashealth.ai,danial@eliashealth.ai" method="post" encType="text/plain">
                        <textarea name="issue" rows={5} className="w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600 dark:text-white" placeholder="Describe the issue you're facing..."></textarea>
                        <button type="submit" className="mt-2 w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600">Report Issue</button>
                    </form>
                );
            default:
                return null;
        }
    };
    
    return (
        <div className="fixed inset-0 z-40">
            <div className="absolute inset-0 bg-black/30" onClick={onClose}></div>
            <div className="absolute top-0 right-0 h-full w-full max-w-sm bg-white shadow-xl flex flex-col transform transition-transform ease-in-out duration-300 translate-x-0 dark:bg-slate-800">
                <div className="flex justify-between items-center p-4 border-b dark:border-slate-700">
                    <h3 className="text-lg font-semibold dark:text-slate-100">Help & Feedback</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-slate-400 dark:hover:text-slate-100"><CloseIcon/></button>
                </div>
                <div className="border-b dark:border-slate-700">
                    <nav className="flex -mb-px">
                        <button onClick={() => setActiveTab('faq')} className={`py-3 px-4 text-sm font-medium border-b-2 ${activeTab === 'faq' ? 'border-teal-500 text-teal-600 dark:border-teal-400 dark:text-teal-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'}`}>FAQs</button>
                        <button onClick={() => setActiveTab('feedback')} className={`py-3 px-4 text-sm font-medium border-b-2 ${activeTab === 'feedback' ? 'border-teal-500 text-teal-600 dark:border-teal-400 dark:text-teal-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'}`}>Send Feedback</button>
                        <button onClick={() => setActiveTab('issue')} className={`py-3 px-4 text-sm font-medium border-b-2 ${activeTab === 'issue' ? 'border-teal-500 text-teal-600 dark:border-teal-400 dark:text-teal-400' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-600'}`}>Report Issue</button>
                    </nav>
                </div>
                <div className="p-6 overflow-y-auto flex-1">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default HelpDrawer;