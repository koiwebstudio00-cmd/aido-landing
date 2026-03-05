import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────────
interface HeroProps {
    ctaHref?: string;
}

// ─── Aurora AI Background ───────────────────────────────────────
// Three blurred orbs that drift infinitely, creating a living
// mesh-gradient-like aurora behind all content.
const AuroraBackground: React.FC = () => (
    <div className="absolute inset-0 z-0 overflow-hidden" style={{ backgroundColor: '#F8F9FA' }}>
        {/* Orb 1 — Primary blue */}
        <motion.div
            className="absolute rounded-full"
            style={{
                width: 650,
                height: 650,
                backgroundColor: 'rgba(74,108,247,0.50)',
                filter: 'blur(80px)',
                top: '5%',
                left: '10%',
            }}
            animate={{
                x: [0, 200, -100, 0],
                y: [0, -120, 140, 0],
                scale: [1, 1.2, 0.9, 1],
            }}
            transition={{
                duration: 14,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'linear',
            }}
        />
        {/* Orb 2 — Light sky blue */}
        <motion.div
            className="absolute rounded-full"
            style={{
                width: 600,
                height: 600,
                backgroundColor: 'rgba(140,210,255,0.55)',
                filter: 'blur(85px)',
                top: '25%',
                right: '5%',
            }}
            animate={{
                x: [0, -180, 120, 0],
                y: [0, 160, -80, 0],
                scale: [1, 0.85, 1.15, 1],
            }}
            transition={{
                duration: 12,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'linear',
            }}
        />
        {/* Orb 3 — Warm peach accent */}
        <motion.div
            className="absolute rounded-full"
            style={{
                width: 500,
                height: 500,
                backgroundColor: 'rgba(255,200,170,0.40)',
                filter: 'blur(90px)',
                bottom: '5%',
                left: '35%',
            }}
            animate={{
                x: [0, 140, -80, 0],
                y: [0, -100, 100, 0],
                scale: [1, 1.15, 0.9, 1],
            }}
            transition={{
                duration: 10,
                repeat: Infinity,
                repeatType: 'mirror',
                ease: 'linear',
            }}
        />
    </div>
);

// ─── Dot Matrix Overlay ─────────────────────────────────────────
// A repeating radial-gradient dot pattern for technical texture.
const DotMatrix: React.FC = () => (
    <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
            backgroundImage:
                'radial-gradient(circle, rgba(13,27,75,0.08) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
        }}
    />
);

// ─── Film Grain ─────────────────────────────────────────────────
const FilmGrain: React.FC = () => (
    <div className="absolute inset-0 z-[2] pointer-events-none opacity-[0.03] mix-blend-multiply">
        <svg className="w-full h-full">
            <filter id="hero-grain">
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.65"
                    numOctaves="3"
                    stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#hero-grain)" />
        </svg>
    </div>
);

// ─── Cascading Line Reveal ──────────────────────────────────────
// Reveals each line of text from below with staggered delay.
const RevealLine: React.FC<{
    children: React.ReactNode;
    delay: number;
    className?: string;
}> = ({ children, delay, className = '' }) => (
    <div className={`overflow-hidden ${className}`}>
        <motion.div
            initial={{ y: '100%', opacity: 0, filter: 'blur(8px)' }}
            animate={{ y: '0%', opacity: 1, filter: 'blur(0px)' }}
            transition={{
                delay,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    </div>
);

// ─── Scroll Arrow Indicator ─────────────────────────────────────
const ScrollArrow: React.FC = () => (
    <motion.div
        className="flex flex-col items-center gap-1.5 cursor-pointer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        onClick={() => {
            document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
        }}
    >
        <span className="text-[10px] text-navy/25 tracking-[0.2em] uppercase font-medium">
            Descubre más
        </span>
        <motion.div
            className="text-blue-primary/35"
            animate={{ y: [0, 8, 0] }}
            transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
            }}
        >
            <ArrowDown className="w-5 h-5" />
        </motion.div>
    </motion.div>
);

// ─── Main Component ─────────────────────────────────────────────
const Hero: React.FC<HeroProps> = ({
    ctaHref = 'https://wa.me/5493813360714',
}) => {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden">
            {/* ── Background Layers ── */}
            <AuroraBackground />
            <DotMatrix />
            <FilmGrain />

            {/* ── Content ── */}
            <div className="relative z-10 container mx-auto px-6 text-center flex flex-col items-center">
                {/* ── Badge ── */}
                <RevealLine delay={0.2}>
                    <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                                     bg-blue-primary/8 border border-blue-primary/15
                                     text-blue-primary text-xs font-semibold tracking-widest uppercase mb-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-primary animate-pulse" />
                        Inteligencia Artificial para tu negocio
                    </span>
                </RevealLine>

                {/* ── Headline — line-by-line reveal ── */}
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-navy max-w-4xl">
                    <RevealLine delay={0.4}>
                        <span>El asistente que</span>
                    </RevealLine>
                    <RevealLine delay={0.55}>
                        <span className="text-blue-primary">no duerme, no se estresa</span>
                    </RevealLine>
                    <RevealLine delay={0.7}>
                        <span>y nunca falla.</span>
                    </RevealLine>
                </h1>

                {/* ── Decorative line ── */}
                <motion.div
                    className="w-48 h-1 mx-auto mt-5 mb-5 rounded-full bg-gradient-to-r from-transparent via-blue-primary/30 to-transparent"
                    initial={{ scaleX: 0, opacity: 0 }}
                    animate={{ scaleX: 1, opacity: 1 }}
                    transition={{ delay: 1.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* ── Subtitle ── */}
                <RevealLine delay={0.9} className="max-w-2xl">
                    <p className="text-lg md:text-xl text-gray-500 leading-relaxed font-light mb-8">
                        Mientras vos atendés, descansás o dormís — AIDO responde, agenda
                        y organiza. Solo. Sin que tengas que hacer nada.
                    </p>
                </RevealLine>

                {/* ── CTA Buttons ── */}
                <motion.div
                    className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-4"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Primary CTA — solid dark pill */}
                    <motion.a
                        href={ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full
                                   bg-navy text-white text-lg font-semibold
                                   border border-white/10
                                   shadow-[0_2px_20px_rgba(13,27,75,0.25)]
                                   hover:shadow-[0_4px_30px_rgba(13,27,75,0.35)]
                                   transition-shadow duration-300 cursor-pointer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                    >
                        Conocé cómo funciona
                        <ArrowRight className="w-5 h-5" />
                    </motion.a>

                    {/* Secondary CTA — minimal text link */}
                    <motion.a
                        href="#pricing"
                        className="inline-flex items-center gap-1.5 text-navy/60 text-lg font-medium
                                   hover:text-navy transition-colors duration-200 cursor-pointer"
                        whileHover={{ x: 3 }}
                    >
                        Ver planes
                        <ArrowRight className="w-4 h-4" />
                    </motion.a>
                </motion.div>

                {/* ── Social proof line ── */}
                <RevealLine delay={1.3}>
                    <span className="text-sm text-gray-400 font-medium tracking-widest uppercase">
                        Para médicos independientes y clínicas
                    </span>
                </RevealLine>
            </div>

            {/* ── Scroll Arrow ── */}
            <div className="absolute bottom-10 z-10">
                <ScrollArrow />
            </div>
        </section>
    );
};

export default Hero;
