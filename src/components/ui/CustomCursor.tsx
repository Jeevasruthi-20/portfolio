import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsMobile(true);
      return;
    }

    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onHoverStart = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"]')) {
        setIsHovering(true);
      }
    };
    const onHoverEnd = () => setIsHovering(false);

    window.addEventListener('mousemove', move);
    window.addEventListener('mouseover', onHoverStart);
    window.addEventListener('mouseout', onHoverEnd);

    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseover', onHoverStart);
      window.removeEventListener('mouseout', onHoverEnd);
    };
  }, []);

  if (isMobile) return null;

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[10000] rounded-full"
      animate={{
        x: pos.x - (isHovering ? 18 : 10),
        y: pos.y - (isHovering ? 18 : 10),
        width: isHovering ? 36 : 20,
        height: isHovering ? 36 : 20,
        opacity: pos.x < 0 ? 0 : 1,
      }}
      transition={{ type: 'spring', stiffness: 500, damping: 35, mass: 0.25 }}
      style={{
        border: '1px solid rgba(223, 191, 152, 0.55)',
        background: isHovering ? 'rgba(223, 191, 152, 0.08)' : 'transparent',
      }}
    />
  );
}
