/**
 * Types for the Snowflakes and Balloons application.
 */

export type SimulationType = 'none' | 'snowflakes' | 'balloons';

export interface Particle {
  id: string;
  type: 'snowflake' | 'balloon';
  x: number; // percentage from left, 0 to 100
  size: number; // size in pixels
  speed: number; // duration of animation in seconds
  delay: number; // delay before starting the animation in seconds
  color: string; // CSS color string or Tailwind color class
  swayRange: number; // range of horizontal sway in pixels
  opacity: number;
}
