'use client';

import React from 'react';

export default function Logo({ className = '', align = 'center' }: { className?: string; align?: 'left' | 'center' }) {
  const isLeft = align === 'left';
  return (
    <div className={`flex flex-col ${isLeft ? 'items-start text-left' : 'items-center text-center'} justify-center ${className}`}>
      {/* Handcrafted high-fidelity vectors representing the Tranquility Pagoda & Swan logo */}
      <svg
        id="tranquility-brand-logo"
        width="68"
        height="68"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm select-none"
      >
        {/* Golden Sun Circle */}
        <circle cx="60" cy="62" r="42" fill="url(#sunGradient)" />
        
        {/* Pagoda Spire and Roofs in Deep Forest Green */}
        {/* Top Pagoda Peak Spire */}
        <path d="M60 20 L62 42 h-4 Z" fill="#015225" />
        <path d="M58 24 h4 v2 h-4 Z" fill="#015225" />
        
        {/* Upper pagoda level roof */}
        <path d="M60 38 L68 49 C60 48 60 48 52 49 Z" fill="#01652F" />
        <rect x="57" y="49" width="6" height="6" fill="#015225" />
        
        {/* Lower pagoda level roof */}
        <path d="M60 51 L76 66 L60 64 L44 66 Z" fill="#01652F" />
        <rect x="56" y="64" width="8" height="12" fill="#014E24" />
        
        {/* Stylized White Swan silhouette overlapping bottom of Pagoda */}
        {/* Swan body/wings */}
        <path
          d="M48 76 C42 82 45 88 56 88 C68 88 78 84 76 74 C74 64 63 60 63 67 C63 70 66 71 67 74 C69 79 64 81 58 81 C52 81 50 78 48 76 Z"
          fill="#FFFFFF"
        />
        {/* Swan neck curving */}
        <path
          d="M60 66 C65 66 69 72 65 77 C63 79 61 77 60 75 C59 73 61 70 59 68 C58 66 59 66 60 66 Z"
          fill="#FFFFFF"
        />
        
        {/* Decorative Green Blades of Grass representing serene marsh/pond garden */}
        <path d="M22 84 C28 80 27 72 26 64 C28 72 32 78 37 82" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M98 84 C92 80 93 72 94 64 C92 72 88 78 83 82" stroke="#2E7D32" strokeWidth="2.5" strokeLinecap="round" />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="sunGradient" x1="60" y1="20" x2="60" y2="104" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFEE55" />
            <stop offset="65%" stopColor="#FFAA00" />
            <stop offset="100%" stopColor="#E67E22" />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Brand Typography (Stacked below the emblem) */}
      <div className="flex flex-col items-center mt-1">
        <span className="font-lato font-bold tracking-[0.16em] text-[#01652F] text-xs leading-none uppercase">
          Tranquility Spa
        </span>
        <span className="font-sans text-[7px] tracking-[0.12em] text-[#4A4A4A] font-medium uppercase whitespace-nowrap mt-1 italic">
          "Balancing Body, Mind and Spirit"
        </span>
      </div>
    </div>
  );
}
