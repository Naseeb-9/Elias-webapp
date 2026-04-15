import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ROICalculator: React.FC = () => {
    const navigate = useNavigate();
    const [hoursPerDay, setHoursPerDay] = useState(2);
    const [hourlyRate, setHourlyRate] = useState(150);

    return (
        <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-[48px] p-12 shadow-xl border border-gray-100 dark:border-slate-800">
            <div className="text-center mb-16 space-y-4">
                <h2 className="text-4xl font-black text-gray-900 dark:text-white">Calculate your <span className="text-elias-purple">Elias ROI.</span></h2>
                <p className="text-gray-600 dark:text-slate-400 font-medium">See exactly how much time and money you can save every year.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
                <div className="space-y-12">
                    <div className="space-y-6">
                        <div className="flex justify-between items-end">
                            <label className="text-xs font-black uppercase tracking-widest text-gray-500">Hours spent charting / day</label>
                            <span className="text-2xl font-black text-elias-purple">{hoursPerDay}h</span>
                        </div>
                        <input 
                            type="range" 
                            min="1" 
                            max="6" 
                            step="0.5"
                            value={hoursPerDay}
                            onChange={(e) => setHoursPerDay(parseFloat(e.target.value))}
                            className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-elias-purple"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <span>1 Hour</span>
                            <span>6 Hours</span>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="flex justify-between items-end">
                            <label className="text-xs font-black uppercase tracking-widest text-gray-500">Your hourly clinical rate</label>
                            <span className="text-2xl font-black text-elias-purple">${hourlyRate}</span>
                        </div>
                        <input 
                            type="range" 
                            min="50" 
                            max="500" 
                            step="10"
                            value={hourlyRate}
                            onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                            className="w-full h-2 bg-gray-100 dark:bg-slate-800 rounded-full appearance-none cursor-pointer accent-elias-purple"
                        />
                        <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                            <span>$50</span>
                            <span>$500</span>
                        </div>
                    </div>
                </div>

                <div className="bg-elias-purple rounded-[32px] p-10 text-white space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl -mr-16 -mt-16"></div>
                    
                    <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Annual Time Saved</p>
                        <p className="text-5xl font-black">{Math.round(hoursPerDay * 0.7 * 5 * 48)}h</p>
                        <p className="text-xs font-medium text-white/80">Based on 48 working weeks/year</p>
                    </div>

                    <div className="space-y-1">
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60">Annual Value Reclaimed</p>
                        <p className="text-5xl font-black">${(Math.round(hoursPerDay * 0.7 * 5 * 48 * hourlyRate)).toLocaleString()}</p>
                        <p className="text-xs font-medium text-white/80">Time you can spend on patients or family</p>
                    </div>

                    <button 
                        onClick={() => navigate('/pricing')}
                        className="w-full py-4 bg-white text-elias-purple font-black rounded-xl hover:bg-slate-50 transition-colors"
                    >
                        Start Saving Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ROICalculator;
