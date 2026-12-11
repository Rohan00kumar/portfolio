import React, { useEffect } from 'react';
import { useTheme } from './ThemeContext';

declare global {
  interface Window {
    particlesJS?: (tagId: string, params: Record<string, unknown>) => void;
    pJSDom?: Array<{
      pJS?: {
        fn?: {
          vendors?: {
            destroypJS?: () => void;
          };
        };
      };
    }>;
  }
}

export const ParticlesBackground: React.FC = () => {
  const { theme } = useTheme();

  useEffect(() => {
    const initParticles = () => {
      if (typeof window.particlesJS !== 'function') return;

      // Clean up any existing instance cleanly before re-initializing on theme switch
      if (window.pJSDom && window.pJSDom.length > 0) {
        try {
          window.pJSDom[0]?.pJS?.fn?.vendors?.destroypJS?.();
          window.pJSDom = [];
        } catch {
          // ignore cleanup error
        }
      }

      const particleColor = theme === 'dark' ? '#00f7ff' : '#0095b3';
      const lineOpacity = theme === 'dark' ? 0.2 : 0.24;
      const particleOpacity = theme === 'dark' ? 0.5 : 0.45;

      window.particlesJS('particles-js', {
        particles: {
          number: {
            value: 80,
            density: {
              enable: true,
              value_area: 800,
            },
          },
          color: {
            value: particleColor,
          },
          shape: {
            type: 'circle',
          },
          opacity: {
            value: particleOpacity,
            random: false,
            anim: { enable: false },
          },
          size: {
            value: 2,
            random: true,
            anim: { enable: false },
          },
          line_linked: {
            enable: true,
            distance: 150,
            color: particleColor,
            opacity: lineOpacity,
            width: 1,
          },
          move: {
            enable: true,
            speed: 2,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false,
          },
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: { enable: true, mode: 'grab' },
            onclick: { enable: true, mode: 'push' },
            resize: true,
          },
          modes: {
            grab: {
              distance: 140,
              line_linked: { opacity: 1 },
            },
            push: { particles_nb: 4 },
          },
        },
        retina_detect: true,
      });
    };

    if (typeof window.particlesJS === 'function') {
      initParticles();
    } else {
      const timer = window.setInterval(() => {
        if (typeof window.particlesJS === 'function') {
          window.clearInterval(timer);
          initParticles();
        }
      }, 100);
      return () => window.clearInterval(timer);
    }
  }, [theme]);

  return <div id="particles-js" aria-hidden="true" />;
};
