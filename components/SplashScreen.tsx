import React, { useState } from 'react';
import { MicrophoneIcon } from './icons';

interface SplashScreenProps {
  onDismiss: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onDismiss }) => {
  const [isExpanding, setIsExpanding] = useState(false);

  const handleClick = () => {
    setIsExpanding(true);
    // Timing matches the CSS expansion animation
    setTimeout(() => {
      onDismiss();
    }, 800);
  };

  return (
    <div className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-elias-purple transition-all duration-700 ${isExpanding ? 'scale-110 opacity-0' : 'scale-100 opacity-100'}`}>
      {/* Central Logo */}
      <div className="mb-24 animate-fadeIn">
        <img 
          src="https://lh3.googleusercontent.com/d/167VpqvBXGfCpSUrvrLXdAU5lzz0rmhUc" 
          alt="ELIAS Logo" 
          className="h-16 w-auto"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Mic Action Group */}
      <div className="relative flex items-center justify-center">
        {/* Static concentric rings to match style */}
        {!isExpanding && (
          <>
            <div className="absolute h-56 w-56 rounded-full bg-white/5"></div>
            <div className="absolute h-44 w-44 rounded-full bg-white/10"></div>
          </>
        )}

        {/* Pulsing ripples */}
        {!isExpanding && (
          <>
            <div className="absolute h-56 w-56 animate-ripple rounded-full border border-white/20"></div>
            <div className="absolute h-44 w-44 animate-ripple rounded-full border border-white/20" style={{ animationDelay: '0.5s' }}></div>
          </>
        )}

        {/* The Expansion effect on click */}
        {isExpanding && (
          <div className="absolute h-4 w-4 animate-expand rounded-full bg-white"></div>
        )}

        {/* Clickable Button - Styled to match image */}
        <button
          onClick={handleClick}
          className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-full bg-elias-purple text-white shadow-2xl transition-all hover:scale-105 active:scale-95 border-4 border-white/10 ${isExpanding ? 'scale-0' : 'scale-100'}`}
          aria-label="Enter Elia"
        >
          <MicrophoneIcon className="h-12 w-12" />
        </button>
      </div>

      {/* Helper text */}
      <p className={`mt-16 font-bold tracking-[0.3em] text-white/40 uppercase text-[10px] animate-pulse ${isExpanding ? 'opacity-0' : 'opacity-100'}`}>
        Tap to Begin
      </p>
    </div>
  );
};

export default SplashScreen;