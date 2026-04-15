import React from 'react';
import { Link } from 'react-router-dom';
import { 
    DocumentCheckIcon, 
    ShieldCheckIcon, UsersIcon, LightbulbIcon, TemplateIcon,
    DevicesIcon, CheckCircleIcon
} from '../components/icons';

const SectionHeader: React.FC<{ tag?: string; title: string; description?: string; centered?: boolean }> = ({ tag, title, description, centered }) => (
    <div className={`space-y-4 ${centered ? 'text-center max-w-3xl mx-auto' : 'max-w-2xl'}`}>
        {tag && (
            <span className="inline-block px-4 py-1.5 bg-elias-purple/10 text-elias-purple text-[10px] font-black uppercase tracking-[0.2em] rounded-full">
                {tag}
            </span>
        )}
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-slate-100 leading-tight">
            {title}
        </h2>
        {description && (
            <p className="text-lg text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                {description}
            </p>
        )}
    </div>
);

const ImpactStat: React.FC<{ label: string; value: string; desc: string }> = ({ label, value, desc }) => (
    <div className="bg-white dark:bg-slate-800 p-8 rounded-[32px] border border-gray-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow">
        <div className="text-sm font-black text-elias-purple uppercase tracking-widest mb-2">{label}</div>
        <div className="text-5xl font-black text-gray-900 dark:text-slate-100 mb-4">{value}</div>
        <p className="text-gray-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{desc}</p>
    </div>
);

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white dark:bg-slate-900 overflow-x-hidden">
            {/* 1. Hero Section: The Vision */}
            <section className="relative pt-24 pb-32 px-8 border-b border-gray-50 dark:border-slate-800 overflow-hidden">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-elias-purple/5 rounded-full blur-3xl -z-10"></div>
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-10">
                            <SectionHeader 
                                tag="Our Vision"
                                title="Medicine is about patients. Not paperwork."
                                description="Elias was founded on a simple, radical premise: that technology should disappear into the clinical environment, not dominate it. We build for the moments that matter."
                            />
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/pricing" className="bg-elias-purple text-slate-100 font-bold py-5 px-10 rounded-[24px] shadow-2xl shadow-elias-purple/30 hover:bg-[#5236a1] transition-all text-center">
                                    Start Free Trial
                                </Link>
                            </div>
                        </div>
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-elias-purple/10 rounded-[44px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="relative bg-elias-gray dark:bg-slate-800 rounded-[40px] border border-gray-100 dark:border-slate-700 overflow-hidden shadow-2xl aspect-[4/5]">
                                <img 
                                    src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000" 
                                    alt="Clinician using technology naturally" 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-elias-purple/60 via-transparent to-transparent"></div>
                                <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-md rounded-[32px] border border-white/20">
                                    <p className="text-slate-100 font-black text-lg italic leading-relaxed">
                                        "Elias isn't just a tool; it's a teammate that remembers every detail so I don't have to."
                                    </p>
                                    <p className="mt-4 text-slate-200 text-xs font-bold uppercase tracking-widest">— Dr. Elena Rossi, Oncology</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Impact Section: By the Numbers */}
            <section className="py-24 bg-elias-gray dark:bg-slate-950 px-8">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader 
                        centered
                        tag="The Crisis"
                        title="The Documentation Burden"
                        description="Clinicians are spending more time looking at screens than looking at people. We're here to reverse that statistic."
                    />
                    <div className="mt-16 grid md:grid-cols-3 gap-8">
                        <ImpactStat 
                            label="Time Lost"
                            value="3.5 hrs"
                            desc="Average daily time spent by a primary care physician on EMR documentation and clerical tasks."
                        />
                        <ImpactStat 
                            label="Burnout Rate"
                            value="63%"
                            desc="Physicians reporting at least one symptom of burnout, often cited as a direct result of administrative load."
                        />
                        <ImpactStat 
                            label="Clinical Gap"
                            value="40/60"
                            desc="The current ratio of screen-time vs. patient-time in many healthcare settings."
                        />
                    </div>
                </div>
            </section>

            {/* 3. The Philosophy: Human Centric AI */}
            <section className="py-24 bg-white dark:bg-slate-900 px-8">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                    <div className="order-2 lg:order-1 relative h-[600px] rounded-[40px] bg-slate-100 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 overflow-hidden group">
                        <img 
                            src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&q=80&w=1000" 
                            alt="Connection between doctor and patient" 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-elias-purple/20 mix-blend-multiply"></div>
                    </div>
                    <div className="order-1 lg:order-2 space-y-8">
                        <SectionHeader 
                            tag="Our Philosophy"
                            title="Built by clinicians, for clinicians."
                            description="We didn't start in a tech lab. We started in the clinic. Our founding team includes doctors and nurses who lived through the transition from paper to EMR and felt the impact of every 'extra' click."
                        />
                        <div className="space-y-6">
                            {[
                                { icon: <UsersIcon />, text: "Patient-First focus, always." },
                                { icon: <ShieldCheckIcon />, text: "Privacy as a core human right, not just a checkbox." },
                                { icon: <LightbulbIcon />, text: "Intelligence that amplifies, never replaces, clinical judgment." }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-elias-purple/10 text-elias-purple rounded-xl flex items-center justify-center flex-shrink-0">
                                        {React.cloneElement(item.icon as React.ReactElement<{ className?: string }>, { className: "w-5 h-5" })}
                                    </div>
                                    <span className="text-gray-800 dark:text-slate-200 font-bold">{item.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Technical Brief: The Elias Engine */}
            <section className="py-24 bg-elias-purple text-slate-100 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-start">
                        <div className="space-y-6">
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-70">Technical Architecture</span>
                            <h2 className="text-4xl md:text-5xl font-black">Not just transcription. Understanding.</h2>
                            <p className="text-slate-200 text-lg font-medium leading-relaxed opacity-90">
                                Generic AI often fails in the clinical setting because it lacks context. Elias uses a proprietary Clinical Logic Layer™ that understands medical hierarchies, symptoms clusters, and specialty-specific nuance.
                            </p>
                            <div className="pt-6 grid grid-cols-2 gap-8">
                                <div className="space-y-2">
                                    <div className="text-2xl font-black">99.8%</div>
                                    <p className="text-xs font-bold uppercase tracking-widest opacity-70">Accuracy Rating</p>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-2xl font-black">&lt;2ms</div>
                                    <p className="text-xs font-bold uppercase tracking-widest opacity-70">Latency Threshold</p>
                                </div>
                            </div>
                        </div>
                        <div className="grid gap-4">
                            {[
                                { title: "Semantic Parsing", desc: "Differentiates between 'no fever' and 'has fever' with 100% reliability." },
                                { title: "Specialty-Aware", desc: "Whether it's Cardiology or Podiatry, the vocabulary adjusts instantly." },
                                { title: "Redaction-Ready", desc: "Automated PHI scrubbing before data ever reaches permanent storage." }
                            ].map((tech, i) => (
                                <div key={i} className="bg-white/10 backdrop-blur-sm p-8 rounded-[32px] border border-white/10 hover:bg-white/15 transition-all">
                                    <h4 className="text-xl font-black mb-2">{tech.title}</h4>
                                    <p className="text-slate-200 text-sm font-medium leading-relaxed opacity-80">{tech.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. Anatomy of a Consultation (Expanded How It Works) */}
            <section className="py-24 bg-white dark:bg-slate-900 px-8 relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <SectionHeader 
                        centered
                        tag="The Process"
                        title="Anatomy of a Consultation"
                        description="Elias is designed to be felt in results, but ignored during the visit. Here is how we bridge the gap between speech and records."
                    />
                    
                    <div className="mt-24 space-y-32">
                        {/* Step 1: Ambient Capture */}
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-6">
                                <div className="inline-flex items-center gap-4 text-elias-purple">
                                    <span className="text-4xl font-black opacity-20">01</span>
                                    <h3 className="text-3xl font-black text-gray-900 dark:text-slate-100">Ambient Connection</h3>
                                </div>
                                <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed text-lg">
                                    As you enter the consultation room, you activate Elias with a single tap. Using professional-grade noise cancellation and voice separation, the engine identifies the clinician and patient as distinct speakers. 
                                </p>
                                <ul className="space-y-4 pt-4">
                                    <li className="flex items-center gap-3 text-sm font-bold text-gray-700 dark:text-slate-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-elias-purple"></div>
                                        Local device processing for zero-lag streaming
                                    </li>
                                    <li className="flex items-center gap-3 text-sm font-bold text-gray-700 dark:text-slate-300">
                                        <div className="w-1.5 h-1.5 rounded-full bg-elias-purple"></div>
                                        Secure end-to-end encrypted tunnel
                                    </li>
                                </ul>
                            </div>
                            <div className="bg-elias-gray dark:bg-slate-800 p-12 rounded-[48px] border border-gray-100 dark:border-slate-700 flex items-center justify-center">
                                <div className="relative flex items-center justify-center">
                                    <div className="absolute w-48 h-48 bg-elias-purple/10 rounded-full animate-pulse"></div>
                                    <div className="absolute w-32 h-32 bg-elias-purple/20 rounded-full animate-ping"></div>
                                    <div className="relative w-24 h-24 bg-white dark:bg-slate-900 rounded-full flex items-center justify-center shadow-xl z-10">
                                        <svg className="w-12 h-12 text-elias-purple" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 12c0-4.418 3.582-8 8-8s8 3.582 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                            <path d="M7 12c0-2.761 2.239-5 5-5s5 2.239 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                            <circle cx="12" cy="12" r="2" fill="currentColor" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Step 2: Contextual Intelligence */}
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="order-2 lg:order-1 bg-elias-purple/5 p-12 rounded-[48px] border border-elias-purple/10 flex flex-col gap-6">
                                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex gap-4 items-center animate-fadeIn">
                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                        <CheckCircleIcon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-gray-400">Context Detected</p>
                                        <p className="text-sm font-bold text-gray-900 dark:text-slate-200">History of Present Illness (HPI)</p>
                                    </div>
                                </div>
                                <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700 flex gap-4 items-center animate-fadeIn delay-75">
                                    <div className="w-10 h-10 bg-elias-purple/10 rounded-full flex items-center justify-center text-elias-purple">
                                        <CheckCircleIcon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase text-gray-400">Auto-Structure</p>
                                        <p className="text-sm font-bold text-gray-900 dark:text-slate-200">ICD-10 Code M54.5 Suggestion</p>
                                    </div>
                                </div>
                            </div>
                            <div className="order-1 lg:order-2 space-y-6">
                                <div className="inline-flex items-center gap-4 text-elias-purple">
                                    <span className="text-4xl font-black opacity-20">02</span>
                                    <h3 className="text-3xl font-black text-gray-900 dark:text-slate-100">Intelligent Synthesis</h3>
                                </div>
                                <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed text-lg">
                                    While you focus on the patient, Elias is performing complex semantic analysis. It filters out small talk, identifies medical symptoms, cross-references clinical guidelines, and begins populating the SOAP note structure in real-time.
                                </p>
                                <p className="text-gray-500 dark:text-slate-500 font-medium text-sm">
                                    Our AI doesn't just record; it prioritizes. It understands that 'chest pain' is a primary complaint while 'parking was hard' is background noise.
                                </p>
                            </div>
                        </div>

                        {/* Step 3: Clinician Verification & EMR Agnostic Copy-Paste */}
                        <div className="grid lg:grid-cols-2 gap-16 items-center">
                            <div className="space-y-6">
                                <div className="inline-flex items-center gap-4 text-elias-purple">
                                    <span className="text-4xl font-black opacity-20">03</span>
                                    <h3 className="text-3xl font-black text-gray-900 dark:text-slate-100">Verified Finalization</h3>
                                </div>
                                <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed text-lg">
                                    The consultation ends and the structured note is ready for your signature. Because we believe in ultimate flexibility, Elias is **EMR Agnostic**. Simply copy the professional summary and paste it directly into any clinical software you use.
                                </p>
                                <div className="flex gap-4 pt-4">
                                    <div className="flex-1 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700">
                                        <TemplateIcon className="w-5 h-5 text-elias-purple mb-2" />
                                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tighter">Works with any EMR</p>
                                    </div>
                                    <div className="flex-1 p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-gray-100 dark:border-slate-700">
                                        <DevicesIcon className="w-5 h-5 text-elias-purple mb-2" />
                                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-tighter">Copy-Paste Workflow</p>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-slate-900 p-8 rounded-[48px] shadow-2xl relative">
                                <div className="space-y-4 opacity-80">
                                    <div className="h-4 bg-slate-700 rounded w-3/4"></div>
                                    <div className="h-4 bg-slate-700 rounded w-1/2"></div>
                                    <div className="h-4 bg-slate-700 rounded w-5/6"></div>
                                </div>
                                <button className="mt-12 w-full py-4 bg-elias-purple text-slate-100 font-black rounded-2xl shadow-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-3">
                                    <DocumentCheckIcon className="w-5 h-5" />
                                    COPY CLINICAL NOTE
                                </button>
                                <div className="absolute top-4 right-4 text-elias-purple">
                                    <ShieldCheckIcon className="w-6 h-6" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 6. Values & Culture */}
            <section className="py-24 bg-elias-gray dark:bg-slate-950 px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-16">
                        <SectionHeader 
                            tag="Our Culture"
                            title="Principles of Practice"
                        />
                        <p className="text-gray-500 dark:text-slate-500 max-w-sm font-medium">
                            We don't just build software; we cultivate a new way of thinking about the clinician-patient relationship.
                        </p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[
                            { title: "Transparency", desc: "Clear AI logic pathways." },
                            { title: "Sovereignty", desc: "You own your clinical data." },
                            { title: "Integrity", desc: "No pharmaceutical influence." },
                            { title: "Humanity", desc: "Technology serves people." }
                        ].map((v, i) => (
                            <div key={i} className="p-8 bg-white dark:bg-slate-800 rounded-[24px] border border-gray-100 dark:border-slate-700">
                                <h4 className="font-black text-gray-900 dark:text-slate-100 mb-2">{v.title}</h4>
                                <p className="text-gray-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 7. Final CTA */}
            <section className="py-32 px-8 text-center bg-white dark:bg-slate-900 relative overflow-hidden">
                <div className="absolute inset-0 bg-elias-purple/5 -z-10"></div>
                <div className="max-w-4xl mx-auto space-y-12">
                    <h2 className="text-5xl md:text-6xl font-black text-gray-900 dark:text-slate-100 leading-tight">
                        Reclaim your practice.<br/><span className="text-elias-purple">Rediscover medicine.</span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-slate-400 font-medium max-w-2xl mx-auto">
                        Join the growing community of providers who are ending their day at 5:00 PM, with every note finished.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center pt-8">
                        <Link to="/pricing" className="bg-elias-purple text-slate-100 font-bold py-5 px-12 rounded-[24px] shadow-2xl shadow-elias-purple/30 hover:bg-[#5236a1] transition-all text-xl">
                            Start Free Trial
                        </Link>
                    </div>
                    <p className="text-gray-400 text-sm font-medium pt-8">
                        No credit card required. 14-day full platform access.
                    </p>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;