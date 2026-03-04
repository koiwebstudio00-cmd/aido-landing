import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

// ─── Types ──────────────────────────────────────────────────────
interface PreloaderProps {
    duration?: number;
    onComplete: () => void;
}

// ─── Grainy Noise Texture (CSS only) ────────────────────────────
const GrainTexture: React.FC = () => (
    <div className="absolute inset-0 z-10 pointer-events-none opacity-[0.05] mix-blend-multiply">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <filter id="preloader-grain">
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.75"
                    numOctaves="4"
                    stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#preloader-grain)" />
        </svg>
    </div>
);

// ─── Component ──────────────────────────────────────────────────
const Preloader: React.FC<PreloaderProps> = ({
    duration = 4000,
    onComplete,
}) => {
    const [isExiting, setIsExiting] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Mount logic and Lenis scroll lock
    useEffect(() => {
        setMounted(true);
        // Brutal lock to body to ensure no scrolling while preloader is active
        // This stops lenis and native scroll before the app mounts fully.
        document.body.style.overflow = 'hidden';
        document.body.style.touchAction = 'none';

        return () => {
            document.body.style.overflow = '';
            document.body.style.touchAction = '';
        };
    }, []);

    // Wait for the duration of the animation before exiting
    useEffect(() => {
        const timer = setTimeout(() => setIsExiting(true), duration);
        return () => clearTimeout(timer);
    }, [duration]);

    const durationSec = duration / 1000;

    if (!mounted) return null;

    const content = (
        <AnimatePresence onExitComplete={onComplete}>
            {!isExiting && (
                <motion.div
                    key="preloader"
                    className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#F5F5F2] overflow-hidden"
                    exit={{
                        opacity: 0,
                        transition: { duration: 1.2, ease: 'easeIn', delay: 0.1 },
                    }}
                >
                    {/* ── Grain Texture ── */}
                    <GrainTexture />

                    {/* ── The Aperture Container ── */}
                    {/* This container scales up massively on exit to create the zoom-into-lens effect. */}
                    <motion.div
                        className="relative z-20 flex flex-col items-center justify-center w-full h-full"
                        exit={{
                            scale: 15, // 1500% Zoom into camera
                            opacity: 0,
                            filter: 'blur(20px)',
                            transition: {
                                duration: 1.2,
                                ease: [0.87, 0, 0.13, 1], // expo.inOut smooth
                            },
                        }}
                    >
                        {/* Animated Logo SVG with Pulsing Glow */}
                        <motion.div
                            className="w-48 h-48 md:w-56 md:h-56 relative"
                            initial={{ filter: 'drop-shadow(0 0 5px rgba(74, 108, 247, 0))', scale: 0.95 }}
                            animate={{
                                filter: [
                                    'drop-shadow(0 0 10px rgba(74, 108, 247, 0.2))',
                                    'drop-shadow(0 0 30px rgba(74, 108, 247, 0.8))',
                                    'drop-shadow(0 0 10px rgba(74, 108, 247, 0.2))',
                                ],
                                scale: 1,
                            }}
                            transition={{
                                scale: { duration: durationSec, ease: 'easeOut' },
                                filter: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
                            }}
                        >
                            <Logo animated duration={durationSec} className="w-full h-full" />
                        </motion.div>

                        {/* Brand Phrase */}
                        <motion.div
                            className="absolute mt-56 flex flex-col items-center gap-6"
                            exit={{ opacity: 0, transition: { duration: 0.3 } }}
                        >
                            <motion.span
                                className="text-[12px] md:text-sm text-[#0D1B4B]/50 uppercase tracking-[0.25em] font-medium text-center px-4"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
                            >
                                Inteligencia que entiende a tus pacientes.
                            </motion.span>
                        </motion.div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    // Make preloader a Portal so it escapes all DOM hierarchy constraints
    return createPortal(content, document.body);
};

export default Preloader;
