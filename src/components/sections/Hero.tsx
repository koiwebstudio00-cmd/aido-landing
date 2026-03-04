import React, { useRef, useState, useEffect, useCallback } from 'react';
import {
    motion,
    useScroll,
    useTransform,
    useMotionValue,
    useSpring,
} from 'motion/react';
import { ArrowRight, ArrowDown } from 'lucide-react';

import Section from '../layout/Section';
import Button from '../ui/Button';

// ─── Types ──────────────────────────────────────────────────────
interface HeroProps {
    ctaHref?: string;
}

// ─── Film Grain Overlay ─────────────────────────────────────────
// A CSS-only noise texture using a tiny inlined SVG filter.
const FilmGrain: React.FC = () => (
    <div className="absolute inset-0 z-20 pointer-events-none opacity-[0.035] mix-blend-multiply">
        <svg className="w-full h-full">
            <filter id="grain">
                <feTurbulence
                    type="fractalNoise"
                    baseFrequency="0.65"
                    numOctaves="3"
                    stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
    </div>
);

// ─── Mouse-Tracking Glowing Orb ─────────────────────────────────
const GlowingOrb: React.FC<{
    /** Spring stiffness — lower = lazier follow */
    stiffness: number;
    size: string;
    color: string;
    blur: string;
    offsetX?: number;
    offsetY?: number;
    mouseX: ReturnType<typeof useMotionValue>;
    mouseY: ReturnType<typeof useMotionValue>;
}> = ({ stiffness, size, color, blur, offsetX = 0, offsetY = 0, mouseX, mouseY }) => {
    const springConfig = { stiffness, damping: 40, mass: 1.5 };
    const x = useSpring(mouseX, springConfig);
    const y = useSpring(mouseY, springConfig);

    return (
        <motion.div
            className={`absolute rounded-full pointer-events-none ${size} ${color} ${blur}`}
            style={{
                x,
                y,
                translateX: `calc(-50% + ${offsetX}px)`,
                translateY: `calc(-50% + ${offsetY}px)`,
            }}
        />
    );
};

// ─── Word Reveal Animation ──────────────────────────────────────
// Splits text into words and reveals each with clip-path mask + blur.
const RevealText: React.FC<{
    text: string;
    className?: string;
    highlightFrom?: number; // index where highlight color starts
    delay?: number;
}> = ({ text, className = '', highlightFrom, delay = 0 }) => {
    const words = text.split(' ');

    return (
        <span className={`inline ${className}`}>
            {words.map((word, i) => (
                <span
                    key={i}
                    className="inline-block overflow-hidden align-bottom"
                >
                    <motion.span
                        className={[
                            'inline-block pb-1',
                            highlightFrom !== undefined && i >= highlightFrom
                                ? 'text-blue-primary'
                                : '',
                        ].join(' ')}
                        initial={{
                            y: '110%',
                            filter: 'blur(8px)',
                            opacity: 0,
                        }}
                        animate={{
                            y: '0%',
                            filter: 'blur(0px)',
                            opacity: 1,
                        }}
                        transition={{
                            delay: delay + i * 0.06,
                            duration: 0.7,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        {word}
                    </motion.span>
                    {/* Space between words */}
                    {i < words.length - 1 && '\u00A0'}
                </span>
            ))}
        </span>
    );
};

// ─── Decorative Arcs ────────────────────────────────────────────
const DecorativeArcs: React.FC<{ parallaxY: any }> = ({ parallaxY }) => (
    <motion.div
        className="absolute top-0 right-0 w-full h-full pointer-events-none overflow-hidden"
        style={{ y: parallaxY }}
    >
        <div className="absolute -top-10 -right-10 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] border border-blue-sky-bright/25 rounded-bl-full" />
        <div className="absolute top-16 right-16 w-[30vw] h-[30vw] max-w-[320px] max-h-[320px] border border-blue-sky-bright/15 rounded-bl-full" />
    </motion.div>
);

const VLines: React.FC<{ parallaxY: any }> = ({ parallaxY }) => (
    <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-15"
        style={{ y: parallaxY }}
    >
        <div className="absolute top-0 left-1/2 w-[1px] h-[350px] bg-gradient-to-b from-blue-sky-bright to-transparent rotate-[-30deg] origin-top" />
        <div className="absolute top-0 left-1/2 w-[1px] h-[350px] bg-gradient-to-b from-blue-sky-bright to-transparent rotate-[30deg] origin-top" />
    </motion.div>
);

// ─── Main Component ─────────────────────────────────────────────
const Hero: React.FC<HeroProps> = ({
    ctaHref = 'https://wa.me/5493813360714',
}) => {
    const sectionRef = useRef<HTMLDivElement>(null);

    // ── Mouse tracking ──
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (!sectionRef.current) return;
            const rect = sectionRef.current.getBoundingClientRect();
            // Position relative to section center — so orbs orbit around center
            mouseX.set((e.clientX - rect.left - rect.width / 2) * 0.15);
            mouseY.set((e.clientY - rect.top - rect.height / 2) * 0.15);
        },
        [mouseX, mouseY]
    );

    // ── Scroll parallax ──
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start start', 'end start'],
    });

    const headlineY = useTransform(scrollYProgress, [0, 1], [0, -60]);
    const subtitleY = useTransform(scrollYProgress, [0, 1], [0, -40]);
    const ctaY = useTransform(scrollYProgress, [0, 1], [0, -25]);
    const decorFastY = useTransform(scrollYProgress, [0, 1], [0, 80]);
    const decorSlowY = useTransform(scrollYProgress, [0, 1], [0, 40]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
    const contentScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.97]);

    return (
        <div ref={sectionRef} onMouseMove={handleMouseMove}>
            <Section
                bg="gradient-hero"
                className="pt-32 pb-8 md:pt-44 md:pb-16 min-h-[90vh] flex items-center"
            >
                {/* ── Film Grain Texture ── */}
                <FilmGrain />

                {/* ── Decorative Layer ── */}
                <DecorativeArcs parallaxY={decorSlowY} />
                <VLines parallaxY={decorFastY} />

                {/* ── Mouse-Tracking Glowing Orbs ── */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                    {/* Large primary orb — follows slowly */}
                    <GlowingOrb
                        mouseX={mouseX}
                        mouseY={mouseY}
                        stiffness={15}
                        size="w-80 h-80 md:w-[28rem] md:h-[28rem]"
                        color="bg-blue-primary/[0.07]"
                        blur="blur-[80px]"
                        offsetX={200}
                        offsetY={-50}
                    />
                    {/* Secondary cyan orb — follows medium speed */}
                    <GlowingOrb
                        mouseX={mouseX}
                        mouseY={mouseY}
                        stiffness={25}
                        size="w-64 h-64 md:w-96 md:h-96"
                        color="bg-blue-sky-light/[0.12]"
                        blur="blur-[60px]"
                        offsetX={-150}
                        offsetY={100}
                    />
                    {/* Small accent orb — follows fastest */}
                    <GlowingOrb
                        mouseX={mouseX}
                        mouseY={mouseY}
                        stiffness={40}
                        size="w-48 h-48"
                        color="bg-purple-300/[0.06]"
                        blur="blur-[50px]"
                        offsetX={100}
                        offsetY={200}
                    />
                </div>

                {/* ── Content ── */}
                <motion.div
                    className="container mx-auto px-6 text-center relative z-10"
                    style={{ opacity: contentOpacity, scale: contentScale }}
                >
                    {/* ── Headline with word-by-word reveal ── */}
                    <motion.h1
                        className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.08] tracking-tight text-navy mb-6 max-w-4xl mx-auto"
                        style={{ y: headlineY }}
                    >
                        <RevealText
                            text="El asistente que no duerme, no se estresa y nunca falla."
                            highlightFrom={3}
                            delay={0.3}
                        />
                    </motion.h1>

                    {/* ── Decorative underline glow ── */}
                    <motion.div
                        className="w-48 h-1 mx-auto mb-8 rounded-full bg-gradient-to-r from-transparent via-blue-primary/30 to-transparent"
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    />

                    {/* ── Subtitle ── */}
                    <motion.p
                        className="text-lg md:text-xl text-gray-500 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
                        style={{ y: subtitleY }}
                        initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ delay: 1.0, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    >
                        Mientras vos atendés, descansás o dormís — AIDO responde, agenda
                        y organiza. Solo. Sin que tengas que hacer nada.
                    </motion.p>

                    {/* ── CTA Area ── */}
                    <motion.div
                        className="flex flex-col items-center gap-5"
                        style={{ y: ctaY }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.3, duration: 0.6, ease: 'easeOut' }}
                    >
                        {/* CTA Button with Glow Pulse */}
                        <div className="relative">
                            {/* Pulsing glow behind the button */}
                            <motion.div
                                className="absolute -inset-3 rounded-full bg-blue-primary/20 blur-xl pointer-events-none"
                                animate={{
                                    opacity: [0.4, 0.7, 0.4],
                                    scale: [1, 1.08, 1],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: 'easeInOut',
                                }}
                            />
                            <Button
                                variant="primary"
                                size="lg"
                                href={ctaHref}
                                icon={<ArrowRight className="w-5 h-5" />}
                                className="relative z-10 shadow-xl shadow-blue-primary/20"
                            >
                                Conocé cómo funciona
                            </Button>
                        </div>

                        <motion.span
                            className="text-sm text-gray-400 font-medium tracking-widest uppercase"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 1.6 }}
                        >
                            Para médicos independientes y clínicas
                        </motion.span>

                        {/* Scroll indicator */}
                        <motion.div
                            className="mt-6 text-blue-primary/40"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, y: [0, 10, 0] }}
                            transition={{
                                opacity: { delay: 2 },
                                y: { repeat: Infinity, duration: 2, ease: 'easeInOut', delay: 2 },
                            }}
                        >
                            <ArrowDown className="w-6 h-6" />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </Section>
        </div>
    );
};

export default Hero;
