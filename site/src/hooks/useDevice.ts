'use client';
import { useEffect, useState } from 'react';

export function useDevice() {
  const [d, setD] = useState({
    mobile: false,
    reducedMotion: false,
    width: 1280,
    height: 800,
  });

  useEffect(() => {
    const update = () => {
      setD({
        mobile: window.innerWidth < 768,
        reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return d;
}
