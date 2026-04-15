import React from 'react';
import { motion } from 'motion/react';

const TeamPage: React.FC = () => {
    const team = [
        {
            name: "Dr. Danial Daud",
            role: "CEO",
            initials: "DD",
            image: "https://lh3.googleusercontent.com/d/13H0gYyCoi5WysQj_P6r7dbyX_WlMzUxK",
            bio: "MRCGP-qualified clinician with frontline NHS experience across urgent care, general practice, and A&E",
            credentials: [
                "MBA, University of Manchester",
                "Clinician-founder — built Elias to solve a problem he lives every shift"
            ],
            linkedin: "https://www.linkedin.com/in/danial-daud/",
            color: "bg-elias-purple"
        },
        {
            name: "Raja Shazli",
            role: "COO",
            initials: "RS",
            image: "https://lh3.googleusercontent.com/d/1qYKG2bc-tKQKTZbK9jtbHVVIiu5E1Trw",
            bio: "23+ years in digital health, GovTech, and national platform delivery",
            credentials: [
                "Scaled a national health platform to 40M+ users; built and led large scale cross-functional teams",
                "P&L ownership across product, operations, and commercial strategy"
            ],
            linkedin: "https://www.linkedin.com/in/rajashazli/",
            color: "bg-blue-600"
        },
        {
            name: "Farid Ud Din",
            role: "CTO",
            initials: "FD",
            image: "https://lh3.googleusercontent.com/d/1lQtAn3UdyCTJqQBKtapE8HaAaQA1QhET",
            bio: "15+ years engineering healthcare and AI platforms",
            credentials: [
                "Architected and delivered HIPAA, GDPR, and ISO 27001 compliant clinical systems",
                "MSc Data Science; led teams across regulated healthcare environments globally"
            ],
            linkedin: "https://www.linkedin.com/in/farid-bangash/",
            color: "bg-emerald-600"
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 40, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1]
            }
        }
    };

    return (
        <div className="pt-32 pb-24 px-6 md:px-12 bg-elias-gray dark:bg-slate-950 min-h-screen overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 right-0 -z-10 w-[50vw] h-[50vw] bg-elias-purple/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 left-0 -z-10 w-[40vw] h-[40vw] bg-elias-lavender/10 blur-[100px] rounded-full -translate-x-1/2 translate-y-1/2" />

            <div className="max-w-7xl mx-auto">
                <header className="mb-20 relative">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-4 mb-6"
                    >
                        <div className="h-px w-12 bg-elias-purple" />
                        <span className="text-xs font-bold uppercase tracking-[0.3em] text-elias-purple">Leadership</span>
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.1 }}
                        className="text-6xl md:text-8xl font-black text-elias-text dark:text-white tracking-tighter leading-[0.9] mb-8"
                    >
                        The Minds <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-elias-purple to-indigo-400">Behind Elias.</span>
                    </motion.h1>
                    
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="max-w-2xl text-xl text-gray-500 dark:text-gray-400 font-medium leading-relaxed"
                    >
                        We are a cross-disciplinary team of clinicians, engineers, and strategists 
                        reimagining the future of clinical documentation through human-centric AI.
                    </motion.p>
                </header>

                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12"
                >
                    {team.map((member, index) => (
                        <motion.div 
                            key={index}
                            variants={itemVariants}
                            className="group relative flex flex-col max-w-md mx-auto sm:max-w-none w-full"
                        >
                            {/* Image Placeholder Area */}
                            <div className="relative aspect-[4/5] mb-8 overflow-hidden rounded-[2rem] bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 shadow-sm group-hover:shadow-xl transition-all duration-500">
                                <div className={`absolute inset-0 opacity-10 ${member.color} mix-blend-multiply transition-opacity group-hover:opacity-20`} />
                                
                                <div className="absolute inset-0 flex items-center justify-center">
                                    {member.image ? (
                                        <img 
                                            src={member.image} 
                                            alt={member.name}
                                            className="w-full h-full object-cover brightness-[1.02] contrast-[1.05] dark:brightness-100 dark:contrast-100"
                                            referrerPolicy="no-referrer"
                                        />
                                    ) : (
                                        <div className={`w-32 h-32 rounded-full ${member.color} flex items-center justify-center text-white text-4xl font-black shadow-2xl transform group-hover:scale-110 transition-transform duration-500`}>
                                            {member.initials}
                                        </div>
                                    )}
                                </div>
                                
                                {/* Overlay Info (Visible on Hover or Mobile) */}
                                <div className="absolute inset-0 bg-gradient-to-t from-elias-text/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                    <p className="text-white/80 text-sm font-medium mb-2 uppercase tracking-widest">Connect</p>
                                    <a 
                                        href={member.linkedin}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-white font-bold flex items-center gap-2 hover:underline"
                                    >
                                        LinkedIn Profile <span>→</span>
                                    </a>
                                </div>
                            </div>

                            {/* Content Area */}
                            <div className="flex-grow">
                                <div className="flex items-baseline justify-between mb-4">
                                    <h2 className="text-3xl font-black text-elias-text dark:text-white tracking-tight">
                                        {member.name}
                                    </h2>
                                    <span className="text-sm font-bold text-elias-purple uppercase tracking-widest">
                                        {member.role}
                                    </span>
                                </div>
                                
                                <p className="text-lg text-elias-text dark:text-gray-300 font-bold leading-snug mb-4">
                                    {member.bio}
                                </p>
                                
                                <div className="space-y-3">
                                    {member.credentials.map((cred, i) => (
                                        <div key={i} className="flex gap-3">
                                            <div className="mt-2.5 h-1 w-1 rounded-full bg-elias-purple shrink-0" />
                                            <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                                                {cred}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom CTA or Quote */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-32 pt-16 border-t border-gray-200 dark:border-slate-800 text-center"
                >
                    <p className="text-2xl md:text-3xl font-serif italic text-gray-400 dark:text-gray-500 max-w-4xl mx-auto">
                        "Elias isn't just a tool; it's a commitment to returning the focus of healthcare back to the patient, 
                        one conversation at a time."
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default TeamPage;
