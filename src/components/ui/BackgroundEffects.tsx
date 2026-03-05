import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

// ─── Noise Texture ────────────────────────────────────────────────
// A super subtle static film grain effect
export const NoiseTexture: React.FC<{ opacity?: number }> = ({ opacity = 0.03 }) => {
    return (
        <div
            className="absolute inset-0 pointer-events-none z-0"
            style={{
                opacity,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'repeat',
                backgroundSize: '128px 128px',
            }}
        />
    );
};

// ─── Animated Grid ────────────────────────────────────────────────
// A moving dot/grid pattern with a radial fade out
export const AnimatedGrid: React.FC = () => {
    return (
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
            {/* The mask makes it fade out at the edges */}
            <div
                className="absolute inset-0"
                style={{
                    maskImage: 'radial-gradient(circle at center, black, transparent 80%)',
                    WebkitMaskImage: 'radial-gradient(ellipse at center, black, transparent 80%)',
                }}
            >
                <motion.div
                    className="absolute inset-[-100%]"
                    style={{
                        backgroundImage: `radial-gradient(rgba(74, 108, 247, 0.15) 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}
                    animate={{
                        y: [0, -40],
                        x: [0, -40],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 8,
                        ease: "linear"
                    }}
                />
            </div>
        </div>
    );
};

// ─── Global Mouse Spotlight ───────────────────────────────────────
// Tracks the cursor and paints a soft light on the background
export const MouseSpotlight: React.FC = () => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Using requestAnimationFrame for buttery smooth tracking
            // We ignore it on very small screens since touch devices don't have a cursor
            if (window.innerWidth > 768) {
                requestAnimationFrame(() => {
                    setMousePosition({ x: e.clientX, y: e.clientY });
                });
            }
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // If mouse hasn't moved yet, we hide it to avoid it suddenly popping in
    if (mousePosition.x === 0 && mousePosition.y === 0) return null;

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 hidden md:block"
            animate={{
                background: `radial-gradient(800px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(74, 108, 247, 0.06), transparent 100%)`,
            }}
            transition={{ type: "tween", ease: "backOut", duration: 0.2 }}
        />
    );
};
