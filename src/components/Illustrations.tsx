import React from 'react';
import { motion } from 'framer-motion';

export const HeroIllustration: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.2, 0.9, 0.3, 1] }}
      style={{ position: 'relative', maxWidth: 440, margin: '0 auto' }}
    >
      <svg
        viewBox="0 0 460 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Futuristic developer architecture illustration"
        style={{ width: '100%', height: 'auto', display: 'block', filter: 'drop-shadow(0 18px 40px rgba(0, 247, 255, 0.14))' }}
      >
        <defs>
          <linearGradient id="neonGrad" x1="0" y1="0" x2="460" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00f7ff" />
            <stop offset="55%" stopColor="#9d4edd" />
            <stop offset="100%" stopColor="#ff2975" />
          </linearGradient>
          <linearGradient id="glassFill" x1="60" y1="60" x2="400" y2="330" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(0, 247, 255, 0.14)" />
            <stop offset="100%" stopColor="rgba(157, 78, 221, 0.10)" />
          </linearGradient>
          <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#00f7ff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#00f7ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient glow ring */}
        <circle cx="230" cy="200" r="155" fill="url(#coreGlow)" />
        <circle cx="230" cy="200" r="158" stroke="url(#neonGrad)" strokeOpacity="0.28" strokeWidth="1.5" strokeDasharray="6 8" />
        <circle cx="230" cy="200" r="122" stroke="#00f7ff" strokeOpacity="0.18" strokeWidth="1" />

        {/* Orbital tech nodes */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '230px 200px' }}
        >
          <circle cx="230" cy="42" r="8" fill="#0a0b0e" stroke="#00f7ff" strokeWidth="2.5" />
          <circle cx="388" cy="200" r="8" fill="#0a0b0e" stroke="#9d4edd" strokeWidth="2.5" />
          <circle cx="230" cy="358" r="8" fill="#0a0b0e" stroke="#ff2975" strokeWidth="2.5" />
          <circle cx="72" cy="200" r="8" fill="#0a0b0e" stroke="#00e0a8" strokeWidth="2.5" />
        </motion.g>

        {/* Main Glass Window */}
        <rect x="78" y="84" width="304" height="224" rx="18" fill="#0d111c" fillOpacity="0.88" stroke="url(#neonGrad)" strokeWidth="1.8" />
        <rect x="78" y="84" width="304" height="224" rx="18" fill="url(#glassFill)" />

        {/* Window Header */}
        <line x1="78" y1="120" x2="382" y2="120" stroke="#00f7ff" strokeOpacity="0.22" />
        <circle cx="102" cy="102" r="5" fill="#ff2975" />
        <circle cx="120" cy="102" r="5" fill="#facc15" />
        <circle cx="138" cy="102" r="5" fill="#00e0a8" />
        <rect x="195" y="96" width="95" height="12" rx="6" fill="#00f7ff" fillOpacity="0.18" />

        {/* Code & Architecture Blocks */}
        <rect x="102" y="140" width="90" height="10" rx="5" fill="#00f7ff" fillOpacity="0.78" />
        <rect x="202" y="140" width="54" height="10" rx="5" fill="#9d4edd" fillOpacity="0.7" />
        <rect x="118" y="162" width="128" height="9" rx="4.5" fill="#e6e9f0" fillOpacity="0.35" />
        <rect x="118" y="182" width="84" height="9" rx="4.5" fill="#00e0a8" fillOpacity="0.55" />
        <rect x="210" y="182" width="66" height="9" rx="4.5" fill="#e6e9f0" fillOpacity="0.28" />

        {/* Mini Neural / Pipeline Graph inside Terminal */}
        <rect x="102" y="210" width="256" height="74" rx="12" fill="#070a12" fillOpacity="0.75" stroke="#00f7ff" strokeOpacity="0.24" />
        <path d="M134 247 L194 232 L254 256 L322 238" stroke="url(#neonGrad)" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="134" cy="247" r="6" fill="#00f7ff" />
        <circle cx="194" cy="232" r="6" fill="#9d4edd" />
        <circle cx="254" cy="256" r="6" fill="#ff2975" />
        <circle cx="322" cy="238" r="6" fill="#00e0a8" />

        {/* Floating Badge Top Right */}
        <motion.g
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="304" y="48" width="114" height="40" rx="12" fill="#101424" stroke="#00f7ff" strokeWidth="1.5" />
          <circle cx="324" cy="68" r="6" fill="#00e0a8" />
          <text x="338" y="72" fill="#e6e9f0" fontSize="12" fontWeight="700" fontFamily="Exo 2, sans-serif">AI + WEB</text>
        </motion.g>

        {/* Floating Badge Bottom Left */}
        <motion.g
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect x="36" y="286" width="132" height="40" rx="12" fill="#101424" stroke="#9d4edd" strokeWidth="1.5" />
          <path d="M54 306 L62 298 L70 306 L62 314 Z" fill="#00f7ff" />
          <text x="78" y="310" fill="#e6e9f0" fontSize="12" fontWeight="700" fontFamily="Exo 2, sans-serif">SYSTEMS</text>
        </motion.g>
      </svg>
    </motion.div>
  );
};

export const ContactIllustration: React.FC = () => {
  return (
    <svg
      viewBox="0 0 320 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Digital communication illustration"
      style={{ width: '100%', maxWidth: 280, height: 'auto', display: 'block', margin: '0 auto' }}
    >
      <defs>
        <linearGradient id="cGrad" x1="0" y1="0" x2="320" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00f7ff" />
          <stop offset="100%" stopColor="#9d4edd" />
        </linearGradient>
      </defs>
      <circle cx="160" cy="90" r="70" fill="#00f7ff" fillOpacity="0.06" stroke="url(#cGrad)" strokeOpacity="0.3" strokeDasharray="5 5" />
      <rect x="76" y="46" width="168" height="92" rx="14" fill="#0e1422" stroke="url(#cGrad)" strokeWidth="2" />
      <path d="M84 56 L160 104 L236 56" stroke="#00f7ff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="244" cy="48" r="10" fill="#00e0a8" />
      <path d="M240 48 L243 51 L249 45" stroke="#061018" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};
