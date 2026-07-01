import React from 'react';
// @ts-ignore
import logoSvg from '../assets/images/logo.svg';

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

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* High-fidelity Vector Athletics Figure */}
      <img 
        src={logoSvg} 
        alt="WINNERS Logo" 
        className={`${iconSizes[size]} select-none object-contain`}
        style={{ filter: 'drop-shadow(0px 2px 4px rgba(0, 0, 0, 0.15))' }}
        referrerPolicy="no-referrer"
      />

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
