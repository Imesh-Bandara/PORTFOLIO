import React, { useEffect, useState } from 'react';

export const LuxuryCursor: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isActive, setIsActive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
    if (reducedMotion || coarsePointer) return;

    const handleMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, textarea');
      setIsActive(Boolean(interactive));
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden lg:block"
    >
      <div
        className="fixed top-0 left-0 rounded-full border border-[#C5A46D]/60 transition-transform duration-150 ease-out"
        style={{
          width: isActive ? 42 : 28,
          height: isActive ? 42 : 28,
          transform: `translate3d(${pos.x - (isActive ? 21 : 14)}px, ${
            pos.y - (isActive ? 21 : 14)
          }px, 0)`,
          backgroundColor: isActive ? 'rgba(197, 164, 109, 0.08)' : 'transparent',
        }}
      />
      <div
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-[#E2C99C]"
        style={{
          transform: `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`,
        }}
      />
    </div>
  );
};
