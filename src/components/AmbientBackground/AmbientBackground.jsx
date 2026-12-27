import React from 'react';
import './AmbientBackground.css';

export default function AmbientBackground() {
  return (
    <div className="ambient-bg" aria-hidden="true">
      <div className="ambient-bg__orb ambient-bg__orb--blue" />
      <div className="ambient-bg__orb ambient-bg__orb--indigo" />
      <div className="ambient-bg__orb ambient-bg__orb--cyan" />
      <div className="ambient-bg__grid" />
      <div className="ambient-bg__vignette" />
      <div className="ambient-bg__grain" />
    </div>
  );
}
