import React from 'react';
import { motion } from 'motion/react';

// ─── Types ──────────────────────────────────────────────────────
type Direction = 'up' | 'down' | 'left' | 'right' | 'none';

interface FadeInProps {
    children: React.ReactNode;
    /** Delay before animation starts (seconds) */
    delay?: number;
    /** Animation duration (seconds) */
    duration?: number;
    /** Direction the element slides in from */
    direction?: Direction;
    /** Distance in pixels for the slide offset */
    distance?: number;
    /** Negative viewport margin to trigger earlier/later */
    viewportMargin?: string;
    /** Only animate once when entering viewport */
    once?: boolean;
    className?: string;
}

// ─── Helpers ────────────────────────────────────────────────────
const getInitialOffset = (
    direction: Direction,
    distance: number
): { x: number; y: number } => {
    switch (direction) {
        case 'up':
            return { x: 0, y: distance };
        case 'down':
            return { x: 0, y: -distance };
        case 'left':
            return { x: distance, y: 0 };
        case 'right':
            return { x: -distance, y: 0 };
        case 'none':
            return { x: 0, y: 0 };
    }
};

// ─── Component ──────────────────────────────────────────────────
const FadeIn: React.FC<FadeInProps> = ({
    children,
    delay = 0,
    duration = 0.6,
    direction = 'up' as Direction,
    distance = 30,
    viewportMargin = '-100px',
    once = true,
    className = '',
}) => {
    const offset = getInitialOffset(direction, distance);

    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, x: offset.x, y: offset.y }}
            whileInView={{ opacity: 1, x: 0, y: 0 }}
            viewport={{ once, margin: viewportMargin }}
            transition={{
                duration,
                delay,
                ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier for a smooth deceleration
            }}
        >
            {children}
        </motion.div>
    );
};

export default FadeIn;
