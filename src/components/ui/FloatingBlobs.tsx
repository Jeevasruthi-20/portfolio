import { motion } from 'framer-motion';

export default function FloatingBlobs() {
  const blobs = [
    { color: 'rgba(156,75,39,0.14)', size: 650, top: '-5%', right: '-10%', delay: 0 },
    { color: 'rgba(223,191,152,0.07)', size: 520, top: '38%', left: '-12%', delay: 2 },
    { color: 'rgba(115,54,28,0.12)', size: 480, bottom: '8%', right: '10%', delay: 4 },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: blob.size,
            height: blob.size,
            background: `radial-gradient(circle, ${blob.color} 0%, transparent 70%)`,
            top: blob.top,
            left: blob.left,
            right: blob.right,
            bottom: blob.bottom,
            filter: 'blur(70px)',
          }}
          animate={{
            x: [0, 24, -18, 0],
            y: [0, -30, 16, 0],
            scale: [1, 1.06, 0.96, 1],
          }}
          transition={{
            duration: 14 + i * 3,
            repeat: Infinity,
            delay: blob.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}
