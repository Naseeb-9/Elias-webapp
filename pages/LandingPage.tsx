import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MicrophoneIcon, ShieldCheckIcon, StopIcon, DocumentCheckIcon, LogoIcon, CheckCircleIcon, ArrowRightIcon, LightbulbIcon, ChevronDownIcon, ChevronUpIcon, UsersIcon, PulseIcon, BabyIcon } from '../components/icons';
import ROICalculator from '../components/ROICalculator';
import { MOCK_TRANSCRIPT, MOCK_REPORT } from '../constants';

/**
 * LiquidBackground Component
 * Renders a high-performance interactive fluid simulation without visible grid lines.
 */
const LiquidBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: 0, y: 0, active: false });
    const ripplesRef = useRef<{ x: number, y: number, r: number, a: number }[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationFrameId: number;
        let w = window.innerWidth;
        let h = window.innerHeight;

        const resize = () => {
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w;
            canvas.height = h;
        };

        window.addEventListener('resize', resize);
        resize();

        // Physics constants
        const rows = 25;
        const cols = 25;
        const grid: { x: number, y: number, ox: number, oy: number, vx: number, vy: number }[][] = [];

        // Initialize grid
        for (let i = 0; i <= rows; i++) {
            grid[i] = [];
            for (let j = 0; j <= cols; j++) {
                const px = (j / cols) * w;
                const py = (i / rows) * h;
                grid[i][j] = { x: px, y: py, ox: px, oy: py, vx: 0, vy: 0 };
            }
        }

        const render = () => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = '#6344BB'; // Base Purple
            ctx.fillRect(0, 0, w, h);

            // Update physics
            for (let i = 0; i <= rows; i++) {
                for (let j = 0; j <= cols; j++) {
                    const p = grid[i][j];
                    
                    // Mouse movement influence
                    if (mouseRef.current.active) {
                        const dx = mouseRef.current.x - p.x;
                        const dy = mouseRef.current.y - p.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 300) {
                            const force = (300 - dist) / 300;
                            p.vx += dx * force * 0.015;
                            p.vy += dy * force * 0.015;
                        }
                    }

                    // Click Ripple impact
                    ripplesRef.current.forEach(r => {
                        const dx = r.x - p.x;
                        const dy = r.y - p.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);
                        const diff = Math.abs(dist - r.r);
                        if (diff < 60) {
                            const force = (60 - diff) / 60 * r.a;
                            p.vx -= dx / dist * force * 2.5;
                            p.vy -= dy / dist * force * 2.5;
                        }
                    });

                    // Elastic return to origin
                    const ox = p.ox - p.x;
                    const oy = p.oy - p.y;
                    p.vx += ox * 0.025;
                    p.vy += oy * 0.025;

                    // Friction/Damping
                    p.vx *= 0.91;
                    p.vy *= 0.91;

                    p.x += p.vx;
                    p.y += p.vy;
                }
            }

            // Update ripple states
            ripplesRef.current.forEach(r => {
                r.r += 8;
                r.a *= 0.97;
            });
            ripplesRef.current = ripplesRef.current.filter(r => r.a > 0.005);

            // Draw fluid highlights (No Grid Lines)
            for (let i = 0; i < rows; i++) {
                for (let j = 0; j < cols; j++) {
                    const p = grid[i][j];
                    const movement = Math.abs(p.vx) + Math.abs(p.vy);
                    
                    // Draw soft highlights at high-movement nodes to show the liquid interaction
                    if (movement > 0.3) {
                        ctx.beginPath();
                        ctx.arc(p.x, p.y, movement * 1.5, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.12, movement * 0.015)})`;
                        ctx.fill();
                    }
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    const handleMouseMove = (e: React.MouseEvent) => {
        mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
        mouseRef.current.active = false;
    };

    const handleClick = (e: React.MouseEvent) => {
        ripplesRef.current.push({ x: e.clientX, y: e.clientY, r: 0, a: 1.5 });
    };

    return (
        <canvas 
            ref={canvasRef}
            className="absolute inset-0 z-0 cursor-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
        />
    );
};

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const [isSampling, setIsSampling] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isReportVisible, setIsReportVisible] = useState(false);
    const [sampleTranscript, setSampleTranscript] = useState<{ speaker: string; text: string }[]>([]);
    const transcriptContainerRef = useRef<HTMLDivElement>(null);
    const mainContentRef = useRef<HTMLDivElement>(null);
    const splashRef = useRef<HTMLDivElement>(null);
    const [isExpanding, setIsExpanding] = useState(false);
    const [activeSection, setActiveSection] = useState<'splash' | 'content'>('splash');
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    useEffect(() => {
        const options = {
            threshold: 0.15
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (entry.target === splashRef.current) {
                        setActiveSection('splash');
                    } else if (entry.target === mainContentRef.current) {
                        setActiveSection('content');
                    }
                }
            });
        }, options);

        if (splashRef.current) observer.observe(splashRef.current);
        if (mainContentRef.current) observer.observe(mainContentRef.current);

        return () => observer.disconnect();
    }, []);

    const [waveformHeights] = useState<number[]>(() => [...Array(30)].map(() => 30 + Math.random() * 70));

    useEffect(() => {
        let timeout: NodeJS.Timeout;
        if (isSampling) {
            if (sampleTranscript.length < MOCK_TRANSCRIPT.length) {
                timeout = setTimeout(() => {
                    setSampleTranscript(prev => [...prev, MOCK_TRANSCRIPT[prev.length]]);
                }, 1800);
            } else {
                const finishTimer = setTimeout(() => {
                    setIsSampling(false);
                    setIsFinished(true);
                }, 0);
                timeout = finishTimer;
            }
        }
        return () => {
            if (timeout) clearTimeout(timeout);
        };
    }, [isSampling, sampleTranscript.length]);

    useEffect(() => {
        if (transcriptContainerRef.current) {
            const container = transcriptContainerRef.current;
            container.scrollTo({
                top: container.scrollHeight,
                behavior: 'auto'
            });
        }
    }, [sampleTranscript]);

    const startSample = () => {
        setSampleTranscript([]);
        setIsSampling(true);
        setIsFinished(false);
        setIsReportVisible(false);
        setIsGenerating(false);
    };

    const stopSample = () => {
        setIsSampling(false);
        setIsFinished(true);
    };

    const handleGenerateReport = () => {
        setIsGenerating(true);
        // Simulate synthesis time
        setTimeout(() => {
            setIsGenerating(false);
            setIsReportVisible(true);
        }, 2500);
    };

    const handleSplashClick = () => {
        setIsExpanding(true);
        // Transition sync: 2s duration for section scale
        setTimeout(() => {
            mainContentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setTimeout(() => {
                setIsExpanding(false);
            }, 2000);
        }, 300);
    };

    const handleScheduleDemo = () => {
        navigate('/contact', { state: { category: 'Schedule a demo' } });
    };

    const handleStartFreeTrial = () => {
        navigate('/pricing');
    };

    return (
        <div className="flex flex-col overflow-x-hidden">
            {/* 1. ENTRY SECTION (Integrated Splash) */}
            <section 
                ref={splashRef}
                className={`h-screen w-full flex flex-col items-center justify-center text-white relative overflow-hidden snap-start shrink-0 transition-all duration-[2000ms] ease-in-out z-10 ${
                    activeSection === 'splash' ? 'scale-100' : 'scale-[0.85] opacity-30 translate-y-[-15%]'
                }`}
            >
                <LiquidBackground />

                {/* Central Logo */}
                <div className="mb-24 animate-fadeIn relative z-10 pointer-events-none">
                    <LogoIcon className="h-16 w-auto" />
                </div>

                {/* Mic Action Group */}
                <div className="relative flex items-center justify-center z-10">
                    {!isExpanding && (
                        <>
                            <div className="absolute h-56 w-56 rounded-full bg-white/5"></div>
                            <div className="absolute h-44 w-44 rounded-full bg-white/10"></div>
                            <div className="absolute h-56 w-56 animate-ripple rounded-full border border-white/20"></div>
                            <div className="absolute h-44 w-44 animate-ripple rounded-full border border-white/20" style={{ animationDelay: '0.5s' }}></div>
                        </>
                    )}

                    {isExpanding && (
                        <div className="absolute h-4 w-4 animate-expand rounded-full bg-white"></div>
                    )}

                    <button
                        onClick={handleSplashClick}
                        className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-elias-purple text-white shadow-2xl transition-all duration-[1000ms] hover:scale-110 active:scale-95 border-4 border-white/20 ${isExpanding ? 'scale-0' : 'scale-100'}`}
                        aria-label="Enter Elia"
                    >
                        <MicrophoneIcon className="h-12 w-12" />
                    </button>
                </div>

                <p className={`mt-16 font-bold tracking-[0.3em] text-white/40 uppercase text-[10px] animate-pulse relative z-10 pointer-events-none ${isExpanding ? 'opacity-0' : 'opacity-100'}`}>
                    Tap to Begin
                </p>
                
                {/* Decorative bottom fade hint */}
                <div className="absolute bottom-8 animate-bounce opacity-40 z-10 pointer-events-none">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                </div>
            </section>

            {/* 2. MAIN HERO / DEMO SECTION */}
            <div 
                ref={mainContentRef} 
                className={`snap-start min-h-screen bg-white dark:bg-slate-900 transition-all duration-[2000ms] ease-in-out origin-top ${
                    activeSection === 'content' ? 'scale-100 opacity-100' : 'scale-[0.4] opacity-0'
                }`}
            >
                <section className="pt-32 pb-24 px-8 border-b border-gray-100 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-slate-100 leading-tight">
                                Your Clinical Assistant, <span className="text-elias-purple">always listening.</span>
                            </h1>
                            <p className="text-lg text-gray-700 dark:text-slate-300 max-w-lg leading-relaxed font-medium">
                                Experience real-time medical transcription. See how Elias handles complex terminology and structures your visit notes automatically.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row gap-4 pt-4">
                                {!isSampling && !isFinished && !isReportVisible && (
                                    <button 
                                        onClick={startSample}
                                        className="px-10 py-5 bg-elias-purple text-white font-bold rounded-[24px] shadow-2xl shadow-elias-purple/30 hover:bg-[#5236a1] transition-all flex items-center justify-center gap-4 text-lg"
                                    >
                                        <MicrophoneIcon className="w-6 h-6" />
                                        Start Live Sample
                                    </button>
                                )}
                                
                                {isFinished && !isReportVisible && !isGenerating && (
                                    <button 
                                        onClick={handleGenerateReport}
                                        className="px-10 py-5 bg-gradient-to-r from-elias-purple to-[#8362f0] text-white font-bold rounded-[24px] shadow-2xl shadow-elias-purple/30 hover:opacity-90 transition-all flex items-center justify-center gap-4 text-lg animate-fadeIn"
                                    >
                                        Generate Clinical Report
                                    </button>
                                )}

                                {isReportVisible && (
                                    <button 
                                        onClick={handleStartFreeTrial}
                                        className="group px-10 py-5 bg-elias-purple text-white font-bold rounded-[24px] shadow-2xl shadow-elias-purple/30 hover:bg-[#5236a1] transition-all flex items-center justify-center gap-4 text-lg animate-fadeIn"
                                    >
                                        Start Free Trial to Export
                                        <ArrowRightIcon className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                                    </button>
                                )}

                                {(isFinished || isReportVisible) && (
                                    <button 
                                        onClick={startSample}
                                        className="px-8 py-5 bg-white border border-gray-300 text-gray-700 font-bold rounded-[24px] hover:bg-gray-50 transition-all dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200"
                                    >
                                        Reset Demo
                                    </button>
                                )}
                            </div>

                            <div className="flex items-center gap-6 text-sm text-gray-500 font-bold">
                                <div className="flex items-center gap-2">
                                    <ShieldCheckIcon className="w-5 h-5 text-green-600" />
                                    <span className="dark:text-slate-300">HIPAA Compliant</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="dark:text-slate-300">99.8% Accuracy</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="relative">
                            <div className="bg-elias-gray dark:bg-slate-800 p-1 rounded-[40px] shadow-2xl border border-gray-100 dark:border-slate-700 overflow-hidden">
                                <div className="bg-white dark:bg-slate-900 rounded-[39px] h-[600px] flex flex-col relative">
                                    {/* UI Header */}
                                    <div className="p-6 border-b border-gray-50 dark:border-slate-800 flex justify-between items-center bg-gray-50/50 dark:bg-slate-800/50 rounded-t-[39px]">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-3 h-3 rounded-full ${isSampling ? 'bg-red-500 animate-pulse' : isFinished || isReportVisible ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                                            <span className="text-xs font-black uppercase tracking-widest text-gray-500 dark:text-slate-400">
                                                {isSampling ? 'Recording Live...' : isGenerating ? 'AI Synthesizing...' : isReportVisible ? 'Clinical Report Generated' : isFinished ? 'Session Captured' : 'System Ready'}
                                            </span>
                                        </div>
                                        {isSampling && (
                                            <button onClick={stopSample} className="text-gray-500 hover:text-red-600 transition-colors flex items-center gap-2 text-xs font-black tracking-widest">
                                                <StopIcon className="w-5 h-5" />
                                                STOP SESSION
                                            </button>
                                        )}
                                    </div>

                                    {/* Main Content Area */}
                                    <div className="flex-1 overflow-hidden relative">
                                        {/* Transcript View */}
                                        <div 
                                            ref={transcriptContainerRef} 
                                            className={`absolute inset-0 p-6 space-y-6 overflow-y-auto custom-scrollbar transition-all duration-700 ${isReportVisible || isGenerating ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}
                                        >
                                            {sampleTranscript.length === 0 && !isSampling && (
                                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
                                                    <div className="w-20 h-20 bg-elias-purple/5 rounded-full flex items-center justify-center">
                                                        <MicrophoneIcon className="w-10 h-10 text-elias-purple" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-gray-900 dark:text-slate-200">System Standing By</p>
                                                        <p className="text-xs text-gray-600 font-medium">Transcript will appear here in real-time.</p>
                                                    </div>
                                                </div>
                                            )}
                                            {sampleTranscript.map((msg, i) => (
                                                <div key={i} className={`flex flex-col ${msg.speaker === 'Patient' ? 'items-end' : 'items-start'} animate-fadeIn`}>
                                                    <div className={`max-w-[85%] p-4 rounded-[20px] text-sm leading-relaxed shadow-sm ${
                                                        msg.speaker === 'Clinician' 
                                                        ? 'bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 text-gray-900 dark:text-slate-100' 
                                                        : 'bg-elias-lavender dark:bg-elias-purple/20 text-gray-900 dark:text-slate-200'
                                                    }`}>
                                                        <span className={`block text-[10px] font-black uppercase mb-1 ${msg.speaker === 'Clinician' ? 'text-elias-purple' : 'text-slate-600 dark:text-slate-400'}`}>
                                                            {msg.speaker}
                                                        </span>
                                                        <p className="font-medium">{msg.text}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Generating State */}
                                        {isGenerating && (
                                            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm animate-fadeIn">
                                                <div className="w-16 h-16 mb-6">
                                                    <div className="w-full h-full border-4 border-elias-purple/20 border-t-elias-purple rounded-full animate-spin"></div>
                                                </div>
                                                <h3 className="text-xl font-black text-elias-purple mb-2">Synthesizing Clinical Insights</h3>
                                                <p className="text-gray-500 text-sm font-medium">Structuring transcript into medical headings...</p>
                                                <div className="mt-8 w-64 h-2 bg-gray-100 rounded-full overflow-hidden">
                                                    <div className="h-full bg-elias-purple animate-[progress_2.5s_ease-in-out]"></div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Report View */}
                                        <div 
                                            className={`absolute inset-0 p-8 space-y-8 overflow-y-auto custom-scrollbar transition-all duration-700 bg-gray-50/30 dark:bg-slate-900/50 ${isReportVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
                                        >
                                            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                                                <div>
                                                    <h2 className="text-2xl font-black text-gray-900 dark:text-white">Visit Summary</h2>
                                                    <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">Case Ref: EL-29402 • Verified AI</p>
                                                </div>
                                                <CheckCircleIcon className="w-8 h-8 text-green-500" />
                                            </div>

                                            <div className="space-y-6 text-sm">
                                                {[
                                                    { h: "Presenting Complaints", c: MOCK_REPORT.presentingComplaints },
                                                    { h: "History of Presenting Complaints", c: MOCK_REPORT.hpi },
                                                    { h: "Past Medical History", c: MOCK_REPORT.pastMedicalHistory },
                                                    { h: "Family Medical History", c: MOCK_REPORT.familyMedicalHistory },
                                                    { h: "Social History", c: MOCK_REPORT.socialHistory },
                                                    { h: "Observations", c: MOCK_REPORT.observations },
                                                    { h: "Medication", c: MOCK_REPORT.medication },
                                                    { h: "Advices", c: MOCK_REPORT.advices }
                                                ].map((section, idx) => (
                                                    <div key={idx} className="space-y-2 animate-fadeIn" style={{ animationDelay: `${idx * 0.1}s` }}>
                                                        <h4 className="font-black text-elias-purple uppercase text-[10px] tracking-widest flex items-center gap-2">
                                                            {section.h}
                                                            <div className="flex-1 h-px bg-elias-purple/10"></div>
                                                        </h4>
                                                        <p className="text-gray-700 dark:text-slate-300 font-medium leading-relaxed">{section.c}</p>
                                                    </div>
                                                ))}
                                            </div>

                                            <div className="pt-8 text-center">
                                                <div className="inline-block px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-[10px] font-black uppercase rounded-full tracking-widest border border-green-100 dark:border-green-800">
                                                    Clinical Quality Verified by Elias AI
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Waveform Visualization (Visible only during sampling) */}
                                    <div className={`p-6 bg-elias-gray/30 dark:bg-slate-800/30 flex items-center gap-4 transition-opacity duration-300 ${isReportVisible || isGenerating ? 'opacity-0' : 'opacity-100'}`}>
                                        <div className="flex-1 flex items-center justify-center gap-1.5 h-10">
                                            {waveformHeights.map((h, i) => (
                                                <div 
                                                    key={i} 
                                                    className={`w-1 rounded-full transition-all duration-300 ${isSampling ? 'bg-elias-purple animate-wave' : 'bg-gray-300 h-1'}`}
                                                    style={{ 
                                                        height: isSampling ? `${h}%` : '4px', 
                                                        animationDelay: `${i * 0.04}s` 
                                                    }}
                                                ></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>


                {/* 3. ROI / IMPACT SECTION */}
                <section className="py-32 bg-white dark:bg-slate-900 px-8 border-b border-gray-100 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid lg:grid-cols-2 gap-20 items-center">
                            <div className="space-y-10">
                                <div className="space-y-4">
                                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight">
                                        Reclaim your <span className="text-elias-purple">clinical life.</span>
                                    </h2>
                                    <p className="text-xl text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                                        Elias doesn't just transcribe; it transforms your practice. We measure success by the hours you get back.
                                    </p>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-8">
                                    <div className="p-8 bg-elias-lightPurple/20 dark:bg-elias-purple/10 rounded-[32px] border border-elias-purple/5">
                                        <div className="text-5xl font-black text-elias-purple mb-2">70%</div>
                                        <p className="text-sm font-bold text-gray-900 dark:text-slate-200 uppercase tracking-widest">Time Saved</p>
                                        <p className="mt-2 text-xs text-gray-500 dark:text-slate-400 font-medium">Reduction in administrative charting time per patient visit.</p>
                                    </div>
                                    <div className="p-8 bg-elias-lightPurple/20 dark:bg-elias-purple/10 rounded-[32px] border border-elias-purple/5">
                                        <div className="text-5xl font-black text-elias-purple mb-2">2.5h</div>
                                        <p className="text-sm font-bold text-gray-900 dark:text-slate-200 uppercase tracking-widest">Daily ROI</p>
                                        <p className="mt-2 text-xs text-gray-500 dark:text-slate-400 font-medium">Average time reclaimed by clinicians every single day.</p>
                                    </div>
                                    <div className="p-8 bg-elias-lightPurple/20 dark:bg-elias-purple/10 rounded-[32px] border border-elias-purple/5">
                                        <div className="text-5xl font-black text-elias-purple mb-2">100%</div>
                                        <p className="text-sm font-bold text-gray-900 dark:text-slate-200 uppercase tracking-widest">Patient Focus</p>
                                        <p className="mt-2 text-xs text-gray-500 dark:text-slate-400 font-medium">Clinicians report being fully present during consultations.</p>
                                    </div>
                                    <div className="p-8 bg-elias-lightPurple/20 dark:bg-elias-purple/10 rounded-[32px] border border-elias-purple/5">
                                        <div className="text-5xl font-black text-elias-purple mb-2">0</div>
                                        <p className="text-sm font-bold text-gray-900 dark:text-slate-200 uppercase tracking-widest">Home Charting</p>
                                        <p className="mt-2 text-xs text-gray-500 dark:text-slate-400 font-medium">Eliminate the "pajama time" spent on notes after hours.</p>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                {/* ROI Visualization Graphic */}
                                <div className="bg-slate-900 rounded-[48px] p-12 text-white shadow-2xl relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-elias-purple/20 blur-[100px] -mr-32 -mt-32"></div>
                                    <div className="relative z-10 space-y-8">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-2xl font-black">Weekly Efficiency</h3>
                                            <div className="px-3 py-1 bg-green-500/20 text-green-400 text-[10px] font-black uppercase rounded-full border border-green-500/30">
                                                +12.5 Hours Reclaimed
                                            </div>
                                        </div>
                                        
                                        <div className="space-y-6">
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-400">
                                                    <span>Traditional Charting</span>
                                                    <span>18 Hours / Week</span>
                                                </div>
                                                <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-slate-600 w-full"></div>
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-elias-purple">
                                                    <span>With Elias AI</span>
                                                    <span>5.5 Hours / Week</span>
                                                </div>
                                                <div className="h-4 bg-slate-800 rounded-full overflow-hidden">
                                                    <div className="h-full bg-elias-purple w-[30%] animate-pulse"></div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="pt-8 border-t border-slate-800">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-elias-purple flex items-center justify-center">
                                                    <CheckCircleIcon className="w-6 h-6" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold">"I'm finally home for dinner."</p>
                                                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">Dr. James Carter, GP</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ROI CALCULATOR SECTION */}
                <section className="py-32 bg-elias-gray dark:bg-slate-950 px-8">
                    <ROICalculator />
                </section>
                <section className="py-32 bg-elias-gray dark:bg-slate-950 px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-20 space-y-4">
                            <h2 className="text-4xl font-black text-gray-900 dark:text-white">Built for every <span className="text-elias-purple">specialty.</span></h2>
                            <p className="text-lg text-gray-600 dark:text-slate-400 font-medium max-w-2xl mx-auto">
                                Elias is trained on millions of medical records across diverse fields, ensuring precision no matter your focus.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {[
                                { 
                                    title: "General Practice", 
                                    desc: "Manage high-volume patient lists with automated SOAP notes and referral letters.",
                                    icon: <UsersIcon />,
                                    color: "bg-blue-500"
                                },
                                { 
                                    title: "Cardiology", 
                                    desc: "Accurately capture complex diagnostic terminology and procedural details.",
                                    icon: <PulseIcon />,
                                    color: "bg-red-500"
                                },
                                { 
                                    title: "Pediatrics", 
                                    desc: "Stay engaged with children and parents while Elias handles the documentation.",
                                    icon: <BabyIcon />,
                                    color: "bg-yellow-500"
                                },
                                { 
                                    title: "Mental Health", 
                                    desc: "Focus entirely on the therapeutic conversation without the distraction of a keyboard.",
                                    icon: <UsersIcon />,
                                    color: "bg-purple-500"
                                }
                            ].map((s, i) => (
                                <div key={i} className="group bg-white dark:bg-slate-900 p-8 rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-xl hover:translate-y-[-8px] transition-all duration-500">
                                    <div className={`w-16 h-16 ${s.color}/10 text-gray-900 dark:text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform`}>
                                        {React.cloneElement(s.icon as React.ReactElement<{ className?: string }>, { className: "w-8 h-8" })}
                                    </div>
                                    <h3 className="text-xl font-black mb-3 text-gray-900 dark:text-white">{s.title}</h3>
                                    <p className="text-sm text-gray-600 dark:text-slate-400 font-medium leading-relaxed">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* 5. PRODUCT TOUR (SCREENSHOTS) SECTION */}
                <section className="py-32 bg-white dark:bg-slate-900 px-8 overflow-hidden">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row gap-20 items-center">
                            <div className="lg:w-1/2 space-y-12">
                                <div className="space-y-6">
                                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 dark:text-white leading-tight">
                                        The interface <br/>clinicians <span className="text-elias-purple">actually love.</span>
                                    </h2>
                                    <p className="text-xl text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                                        We didn't just build another medical tool. We built a workspace that disappears when you don't need it and supports you when you do.
                                    </p>
                                </div>

                                <div className="space-y-8">
                                    {[
                                        { title: "Ambient Intelligence", desc: "Just press record. Elias listens and understands the clinical context automatically." },
                                        { title: "Structured Summaries", desc: "Your notes are instantly organized into standard medical headings (SOAP, HPI, etc)." },
                                        { title: "Seamless Export", desc: "One-click copy to your EMR. No complex integrations required." }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-6">
                                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-elias-purple/10 text-elias-purple flex items-center justify-center font-black">
                                                {i + 1}
                                            </div>
                                            <div className="space-y-1">
                                                <h4 className="font-black text-gray-900 dark:text-white uppercase text-xs tracking-widest">{item.title}</h4>
                                                <p className="text-gray-600 dark:text-slate-400 font-medium text-sm">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="lg:w-1/2">
                                <div className="relative animate-float">
                                    <img 
                                        key="main-app-image-v1.0.6"
                                        src="https://lh3.googleusercontent.com/d/1IoD35um5VGyEgxmGeVJWobc1QpzqI-o_" 
                                        alt="Elias Live Consultation Interface" 
                                        className="w-full h-auto mix-blend-multiply dark:mix-blend-normal"
                                        referrerPolicy="no-referrer"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="py-24 bg-elias-gray dark:bg-slate-950 px-8">
                    <div className="max-w-7xl mx-auto text-center space-y-16">
                        <div className="max-w-2xl mx-auto">
                            <h2 className="text-4xl font-black mb-4 text-gray-900 dark:text-slate-100">Efficiency, redefined.</h2>
                            <p className="text-gray-600 dark:text-slate-400 font-medium">Every detail is optimized to remove administrative friction.</p>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-8">
                            {[
                                { title: "Clinical Depth", desc: "Our engine is trained on diverse medical specialties and terminology.", icon: <ShieldCheckIcon /> },
                                { title: "Smart Reports", desc: "Automatic structuring into standard clinical formats like SOAP.", icon: <LightbulbIcon /> },
                                { title: "EMR Agnostic", desc: "Optimized for a simple copy-paste workflow into any clinical software system.", icon: <DocumentCheckIcon /> }
                            ].map((f, i) => (
                                <div key={i} className="bg-white dark:bg-slate-800 p-10 rounded-[32px] shadow-sm border border-gray-100 dark:border-slate-700 text-left hover:scale-[1.02] transition-transform">
                                    <div className="w-14 h-14 bg-elias-purple/10 text-elias-purple rounded-2xl flex items-center justify-center mb-6">
                                        {React.cloneElement(f.icon as React.ReactElement<{ className?: string }>, { className: "w-7 h-7" })}
                                    </div>
                                    <h3 className="text-xl font-black mb-2 text-gray-900 dark:text-slate-100">{f.title}</h3>
                                    <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">{f.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FAQ SECTION */}
                <section className="py-32 bg-white dark:bg-slate-900 px-8 border-t border-gray-100 dark:border-slate-800">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-20 space-y-4">
                            <h2 className="text-4xl font-black text-gray-900 dark:text-white">Common <span className="text-elias-purple">Questions.</span></h2>
                            <p className="text-lg text-gray-600 dark:text-slate-400 font-medium">Everything you need to know about Elias.</p>
                        </div>

                        <div className="space-y-4">
                            {[
                                {
                                    q: "Is Elias HIPAA and GDPR compliant?",
                                    a: "Yes. Elias is fully HIPAA and GDPR compliant. We use enterprise-grade encryption for all data at rest and in transit. No patient data is ever used to train our base models without explicit, de-identified consent."
                                },
                                {
                                    q: "Does it integrate with my existing EMR?",
                                    a: "Elias is designed for a seamless 'copy-paste' workflow that works with 100% of EMRs. We also offer direct API integrations for enterprise partners using Epic, Cerner, or AthenaHealth."
                                },
                                {
                                    q: "How accurate is the medical transcription?",
                                    a: "Our specialized clinical engine achieves 99.8% accuracy on medical terminology, including complex pharmaceutical names and rare diagnostic codes, significantly outperforming general-purpose AI."
                                },
                                {
                                    q: "Can I use it on my mobile phone?",
                                    a: "Absolutely. Elias is a progressive web app that works perfectly on iOS and Android devices, allowing you to record consultations on the go."
                                },
                                {
                                    q: "What specialties do you support?",
                                    a: "Elias is pre-trained on over 40 medical specialties, from General Practice and Pediatrics to complex fields like Cardiology, Oncology, and Psychiatry."
                                }
                            ].map((faq, i) => (
                                <div key={i} className="border border-gray-100 dark:border-slate-800 rounded-3xl overflow-hidden transition-all">
                                    <button 
                                        onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                        className="w-full flex items-center justify-between p-8 text-left hover:bg-gray-50 dark:hover:bg-slate-800/50 transition-colors"
                                    >
                                        <span className="font-black text-gray-900 dark:text-white">{faq.q}</span>
                                        {openFaq === i ? <ChevronUpIcon className="w-5 h-5 text-elias-purple" /> : <ChevronDownIcon className="w-5 h-5 text-gray-400" />}
                                    </button>
                                    {openFaq === i && (
                                        <div className="px-8 pb-8 animate-fadeIn">
                                            <p className="text-gray-600 dark:text-slate-400 font-medium leading-relaxed">
                                                {faq.a}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* FINAL CALL TO ACTION SECTION */}
                <section className="py-32 px-8 bg-gradient-to-b from-white to-elias-lightPurple/40 dark:from-slate-900 dark:to-slate-950">
                    <div className="max-w-4xl mx-auto text-center space-y-10">
                        <div className="space-y-4">
                            <h2 className="text-5xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.1]">
                                Ready to modernize your <span className="text-elias-purple">clinical workflow?</span>
                            </h2>
                            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium max-w-2xl mx-auto leading-relaxed">
                                Experience how ambient clinical intelligence can reduce your documentation time by up to 70%.
                            </p>
                        </div>
                        
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                            <button 
                                onClick={handleScheduleDemo}
                                className="group px-12 py-6 bg-elias-purple text-white font-black rounded-2xl shadow-2xl shadow-elias-purple/30 hover:bg-[#5236a1] hover:scale-[1.02] transition-all flex items-center gap-3 text-xl"
                            >
                                Schedule a Live Demo
                                <ArrowRightIcon className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                            </button>
                            <button 
                                onClick={() => navigate('/pricing')}
                                className="px-12 py-6 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 transition-all text-xl dark:bg-slate-800 dark:border-slate-700 dark:text-slate-100"
                            >
                                View Pricing
                            </button>
                        </div>
                        
                        <div className="pt-8">
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default LandingPage;
