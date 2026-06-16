import { motion } from 'motion/react';
import { Snowflake as SnowflakeIcon } from 'lucide-react';
import { Particle } from '../types';

interface SnowflakeProps {
  key?: string;
  particle: Particle;
}

export default function Snowflake({ particle }: SnowflakeProps) {
  return (
    <motion.div
      id={`snowflake-${particle.id}`}
      className="absolute pointer-events-none select-none z-10"
      style={{
        left: `${particle.x}%`,
        color: particle.color,
      }}
      initial={{ y: '-50px', opacity: 0, rotate: 0 }}
      animate={{
        y: '105vh',
        x: [0, particle.swayRange, -particle.swayRange, 0],
        rotate: [0, 90, -90, 360],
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
          duration: particle.speed * 1.5,
          delay: particle.delay,
          ease: 'linear',
          repeat: Infinity,
        },
        opacity: {
          duration: particle.speed,
          delay: particle.delay,
          times: [0, 0.1, 0.9, 1],
        }
      }}
    >
      <SnowflakeIcon 
        id={`snowflake-icon-${particle.id}`}
        size={particle.size} 
        strokeWidth={1.25}
      />
    </motion.div>
  );
}
