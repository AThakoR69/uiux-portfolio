import React from 'react';
import alLogo from '../../assets/al-logo.png';

export default function MonogramLogo({ size = 38 }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${size}px`,
        height: `${size}px`,
        borderRadius: `${Math.round(size * 0.27)}px`,
        overflow: 'hidden',
        backgroundColor: '#ffffff',
        border: '1.5px solid rgba(96, 165, 250, 0.5)',
        boxShadow: '0 4px 16px -4px rgba(59, 130, 246, 0.45)',
        flexShrink: 0,
      }}
    >
      <img
        src={alLogo}
        alt="AL Monogram Logo"
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          display: 'block',
        }}
      />
    </span>
  );
}
