import React from 'react';

// Tranquility pagoda mark, drawn in currentColor
export default function SpaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 34 32" aria-hidden="true">
      {/* Roof: bell with finial, then flared eave */}
      <path d="M15.5 0h3L20 2c2 1 3.5 2.5 3.5 6h-13c0-3.5 1.5-5 3.5-6z" />
      <path d="M5 8h24v3l-1 2H6l-1-2z" />
      {/* Base with lip and foot; arched doorway cut out */}
      <path fillRule="evenodd" d="M0 16h34v3.5l-2 .5v9l2 .5V32H0v-2.5l2-.5v-9l-2-.5zM11 32v-4a6 6 0 0 1 12 0v4z" />
      {/* Door inside the arch */}
      <path d="M13.5 32v-2.5a3.5 3.5 0 0 1 7 0V32z" />
    </svg>
  );
}
