import { motion } from 'motion/react';
import { Particle } from '../types';

interface BalloonProps {
  key?: string;
  particle: Particle;
}

export default function Balloon({ particle }: BalloonProps) {
  const gradId = `balloon-grad-${particle.id}`;

  return (
    <motion.div
      id={`balloon-${particle.id}`}
      className="absolute pointer-events-none select-none z-10"
      style={{
        left: `${particle.x}%`,
      }}
      initial={{ y: '105vh', opacity: 0 }}
      animate={{
        y: '-120px',
        x: [0, particle.swayRange, -particle.swayRange, 0],
        rotate: [-6, 6, -6, 0],
        opacity: [0, particle.opacity, particle.opacity, 0],
      }}
      transition={{
        y: {
          duration: particle.speed,
          delay: particle.delay,
          ease: 'linear',
        },
        x: {
          duration: particle.speed,
          delay: particle.delay,
          ease: 'easeInOut',
          repeat: Infinity,
        },
        rotate: {
          duration: 3,
          delay: particle.delay,
          ease: 'easeInOut',
          repeat: Infinity,
        },
        opacity: {
          duration: particle.speed,
          delay: particle.delay,
          times: [0, 0.1, 0.9, 1],
        }
      }}
    >
      <svg
        id={`balloon-svg-${particle.id}`}
        width={particle.size}
        height={particle.size * 1.5}
        viewBox="0 0 100 150"
        className="overflow-visible"
      >
        <defs>
          <radialGradient id={gradId} cx="35%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity={0.65} />
            <stop offset="40%" stopColor="#ffffff" stopOpacity={0.15} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity={0} />
          </radialGradient>
        </defs>
        
        {/* Balloon String */}
        <path
          id={`balloon-string-${particle.id}`}
          d="M50,92 C45,110 55,125 50,145"
          fill="none"
          stroke="rgba(120, 113, 108, 0.5)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Balloon Triangle/Ribbon Knot */}
        <polygon
          id={`balloon-knot-${particle.id}`}
          points="46,92 54,92 50,98"
          fill={particle.color}
        />

        {/* Balloon Main Circle */}
        <ellipse
          id={`balloon-ellipse-${particle.id}`}
          cx="50"
          cy="48"
          rx="38"
          ry="44"
          fill={particle.color}
        />

        {/* Glossy radial overlay for realism */}
        <ellipse
          id={`balloon-gloss-${particle.id}`}
          cx="50"
          cy="48"
          rx="38"
          ry="44"
          fill={`url(#${gradId})`}
        />
      </svg>
    </motion.div>
  );
}
