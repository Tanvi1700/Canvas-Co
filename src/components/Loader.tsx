import { useEffect, useState } from 'react';

interface LoaderProps {
  onFinish: () => void;
}

export default function Loader({ onFinish }: LoaderProps) {
  const [fade, setFade] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Show loader for 2.2 seconds, then fade out
    const fadeTimeout = setTimeout(() => {
      setFade(true);
    }, 2200);

    // Completely remove loader after fade finishes (1s transition)
    const removeTimeout = setTimeout(() => {
      setVisible(false);
      onFinish();
    }, 3200);

    return () => {
      clearTimeout(fadeTimeout);
      clearTimeout(removeTimeout);
    };
  }, [onFinish]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center bg-[#121212] z-[9999] transition-opacity duration-1000 ${
        fade ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center w-full max-w-[400px] px-margin-mobile animate-reveal-up">
        {/* Brand Identity */}
        <h1 className="font-display text-[40px] md:text-[48px] uppercase text-white tracking-[0.05em] mb-4">
          CANVAS &amp; CO
        </h1>
        {/* Horizontal Divider Line */}
        <div className="w-full h-[1px] bg-white/20 mb-6" />
        {/* Loading Text */}
        <span className="font-body text-[12px] md:text-[14px] text-white/60 tracking-[0.2em] uppercase">
          Loading the Gallery
        </span>
      </div>
    </div>
  );
}
