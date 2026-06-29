import React from 'react';

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
  showSlogan?: boolean;
  theme?: 'dark' | 'light' | 'gold-red';
  size?: 'sm' | 'md' | 'lg';
  // Allow user to cleanly override with their uploaded logo image file
  imageSrc?: string;
}

export default function Logo({
  className = '',
  iconOnly = false,
  showSlogan = true,
  theme = 'gold-red',
  size = 'md',
  imageSrc
}: LogoProps) {
  
  // Size classes
  const iconSizes = {
    sm: 'h-6 w-6',
    md: 'h-9 w-9',
    lg: 'h-14 w-14'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl'
  };

  const sloganSizes = {
    sm: 'text-[7px]',
    md: 'text-[9px]',
    lg: 'text-[11px]'
  };

  // Theme-specific text colors
  const textColors = {
    'gold-red': 'text-neutral-900',
    light: 'text-neutral-900',
    dark: 'text-white'
  };

  const sloganColors = {
    'gold-red': 'text-neutral-400',
    light: 'text-neutral-400',
    dark: 'text-neutral-450' // or neutral-400
  };

  // Render official brand logo image if provided by user
  if (imageSrc) {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <img 
          src={imageSrc} 
          alt="WINNERS Logo" 
          className={`${iconSizes[size]} object-contain`}
          referrerPolicy="no-referrer"
        />
        {!iconOnly && (
          <div className="flex flex-col text-left">
            <span className={`${textSizes[size]} font-black tracking-tighter ${textColors[theme]} uppercase leading-none`}>
              WINNERS
            </span>
            {showSlogan && (
              <span className={`${sloganSizes[size]} tracking-[0.25em] ${sloganColors[theme]} uppercase font-black mt-0.5`}>
                SINCE BORN
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  // Otherwise, render our high-fidelity, hand-crafted vector representation matching the user's attachment!
  // The attachment features an abstract elegant golden/bronze bordered athletic figure with a rich crimson body,
  // striking an active, victorious, jumping posture.
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* High-fidelity Vector Athletics Figure */}
      <svg 
        viewBox="0 0 120 120" 
        className={`${iconSizes[size]} drop-shadow-sm select-none`}
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Figure Head (Crimson/Burgundy filled with Golden border) */}
        <circle 
          cx="55" 
          cy="32" 
          r="9" 
          fill="#701519" 
          stroke="#C5A059" 
          strokeWidth="2" 
        />
        
        {/* Dynamic Upper Body & Arm outstretched (Victoriously pointing up/right) */}
        <path 
          d="M 22 14 C 22 14, 38 42, 54 44 C 63 45, 66 31, 66 31 C 66 31, 58 53, 50 56 C 36 61, 22 14, 22 14 Z" 
          fill="#701519" 
          stroke="#C5A059" 
          strokeWidth="2.2"
          strokeLinejoin="round" 
        />

        {/* Dynamic Lower Body & Leg in powerful stance (Active sweep left and down) */}
        <path 
          d="M 43 61 C 47 57, 56 61, 62 67 C 69 74, 98 103, 98 103 C 98 103, 76 96, 56 86 C 45 81, 41 81, 37 83 C 32 85, 36 71, 43 61 Z" 
          fill="#701519" 
          stroke="#C5A059" 
          strokeWidth="2.2"
          strokeLinejoin="round" 
        />
      </svg>

      {!iconOnly && (
        <div className="flex flex-col text-left">
          {/* Slogan Text Matching Logo Font Style */}
          <span className={`${textSizes[size]} font-black tracking-tighter ${textColors[theme]} leading-none`}>
            WINNERS
          </span>
          {showSlogan && (
            <span className={`${sloganSizes[size]} tracking-[0.25em] ${sloganColors[theme]} font-bold mt-1 uppercase`}>
              SINCE BORN
            </span>
          )}
        </div>
      )}
    </div>
  );
}
