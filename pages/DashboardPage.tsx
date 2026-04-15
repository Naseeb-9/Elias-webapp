import React, { useState, useEffect, useRef } from 'react';
import { MicrophoneIcon, PauseIcon, StopIcon } from '../components/icons';

const DashboardPage: React.FC = () => {
    const [isRecording, setIsRecording] = useState(false);
    const [timer, setTimer] = useState(0);
    const [transcript] = useState<{ speaker: string; text: string; time: string }[]>([
        { speaker: "Clinician", text: "Hi, Mr. Frederickson. My name is Dr. Danial. How can I help you today?", time: "00:03:24" },
        { speaker: "Patient", text: "Hello Doctor. I have been experiencing pain around my abdomen just below the ribs.", time: "00:04:12" }
    ]);
    const [waveformHeights] = useState<number[]>(() => Array.from({ length: 12 }, () => 20 + Math.random() * 80));
    const transcriptContainerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (isRecording) {
            interval = setInterval(() => setTimer(t => t + 1), 1000);
        }
        return () => {
            if (interval) clearInterval(interval);
        };
    }, [isRecording]);

    useEffect(() => {
        if (transcriptContainerRef.current) {
            const container = transcriptContainerRef.current;
            container.scrollTo({
                top: container.scrollHeight,
                behavior: 'smooth'
            });
        }
    }, [transcript]);

    const formatTime = (s: number) => {
        const mins = Math.floor(s / 60);
        const secs = s % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="flex-1 p-8 max-w-7xl mx-auto w-full animate-fadeIn">
            <div className="bg-white dark:bg-slate-800 rounded-[32px] shadow-sm border border-gray-100 dark:border-slate-700 min-h-[80vh] flex flex-col md:flex-row overflow-hidden">
                
                <div className="w-full md:w-80 border-r border-gray-50 dark:border-slate-700 p-8 flex flex-col items-center justify-between">
                    <div className="text-center w-full">
                        <div className="w-16 h-16 bg-elias-purple/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <MicrophoneIcon className="w-8 h-8 text-elias-purple" />
                        </div>
                        <h2 className="text-lg font-bold text-gray-900 dark:text-slate-200">Active Session</h2>
                        <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Mr. Frederickson</p>
                    </div>

                    <div className="flex flex-col items-center gap-6">
                        <div className="flex items-center gap-1 h-12">
                            {waveformHeights.map((height, i) => (
                                <div 
                                    key={i} 
                                    className={`w-1 rounded-full bg-elias-purple/40 ${isRecording ? 'animate-wave' : ''}`}
                                    style={{ height: `${height}%`, animationDelay: `${i * 0.1}s` }}
                                ></div>
                            ))}
                        </div>
                        <div className="text-4xl font-light text-gray-800 dark:text-slate-200 tabular-nums">
                            {formatTime(timer)}
                        </div>
                    </div>

                    <div className="flex gap-4 w-full">
                        <button 
                            onClick={() => setIsRecording(!isRecording)}
                            className={`flex-1 h-14 rounded-2xl flex items-center justify-center transition-all ${
                                isRecording ? 'bg-red-50 text-red-500' : 'bg-elias-purple text-slate-100 shadow-lg shadow-elias-purple/20'
                            }`}
                        >
                            {isRecording ? <PauseIcon className="w-6 h-6" /> : <MicrophoneIcon className="w-6 h-6" />}
                        </button>
                        <button 
                            onClick={() => setIsRecording(false)}
                            className="w-14 h-14 bg-gray-50 dark:bg-slate-700 rounded-2xl flex items-center justify-center text-gray-400"
                        >
                            <StopIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                <div className="flex-1 flex flex-col bg-elias-gray/50 dark:bg-slate-900/10 p-8 relative">
                    <div ref={transcriptContainerRef} className="flex-1 overflow-y-auto custom-scrollbar pr-4 space-y-6">
                        {transcript.map((msg, i) => (
                            <div key={i} className={`flex flex-col ${msg.speaker === 'Patient' ? 'items-end' : 'items-start'}`}>
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="text-[10px] font-bold text-gray-300 dark:text-slate-500 uppercase tracking-widest">{msg.time}</span>
                                </div>
                                <div className={`max-w-[80%] p-6 rounded-[24px] text-sm leading-relaxed shadow-sm ${
                                    msg.speaker === 'Clinician' 
                                    ? 'bg-white dark:bg-slate-800 border border-gray-100 dark:border-slate-700 dark:text-slate-200' 
                                    : 'bg-elias-lavender dark:bg-elias-purple/20 text-gray-800 dark:text-slate-200'
                                }`}>
                                    {msg.speaker === 'Clinician' && <p className="text-elias-purple font-bold mb-1 text-xs">{msg.speaker}</p>}
                                    <p>{msg.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;