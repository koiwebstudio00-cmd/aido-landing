import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Puzzle, Frown, Hourglass, type LucideIcon } from 'lucide-react';

import Section from '../layout/Section';

// ─── Data ───────────────────────────────────────────────────────
interface PainPoint {
    icon: LucideIcon;
    text: string;
    detail: string;
    accent: { bg: string; text: string; shadow: string; border: string };
    /** Grid span: 'wide' takes 2 cols on desktop */
    span?: 'wide' | 'normal';
}

const painPoints: PainPoint[] = [
    {
        icon: Smartphone,
        text: 'WhatsApp no para de sonar',
        detail: 'Y no tenés tiempo para responder a cada mensaje mientras atendés.',
        accent: {
            bg: 'bg-blue-50',
            text: 'text-blue-primary',
            shadow: 'rgba(74,108,247,0.18)',
            border: 'rgba(74,108,247,0.35)',
        },
        span: 'wide',
    },
    {
        icon: Puzzle,
        text: 'Turnos desordenados',
        detail: 'Se mezclan, se cancelan y nadie los registra bien.',
        accent: {
            bg: 'bg-purple-50',
            text: 'text-purple-500',
            shadow: 'rgba(168,85,247,0.18)',
            border: 'rgba(168,85,247,0.35)',
        },
        span: 'normal',
    },
    {
        icon: Frown,
        text: 'Más pendientes que al inicio',
        detail: 'Terminás el día con la sensación de que nada alcanza.',
        accent: {
            bg: 'bg-amber-50',
            text: 'text-amber-500',
            shadow: 'rgba(245,158,11,0.18)',
            border: 'rgba(245,158,11,0.35)',
        },
        span: 'normal',
    },
    {
        icon: Hourglass,
        text: 'Pacientes que no vuelven',
        detail: 'Esperan respuesta demasiado tiempo… y eligen a otro profesional.',
        accent: {
            bg: 'bg-rose-50',
            text: 'text-rose-500',
            shadow: 'rgba(244,63,94,0.18)',
            border: 'rgba(244,63,94,0.35)',
        },
        span: 'wide',
    },
];

// ─── Continuous Icon Animations ─────────────────────────────────
// Each icon runs a subtle infinite animation to convey stress.
const iconAnimations: Record<number, { animate: object; transition: object }> = {
    0: {
        // Smartphone vibrates
        animate: { rotate: [0, -3, 3, -2, 0] },
        transition: { duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' },
    },
    1: {
        // Puzzle wobbles
        animate: { rotate: [0, -8, 8, -4, 0] },
        transition: { duration: 2, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' },
    },
    2: {
        // Frown bounces sadly
        animate: { y: [0, 3, 0, 2, 0] },
        transition: { duration: 2.5, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' },
    },
    3: {
        // Hourglass flips
        animate: { rotate: [0, 180] },
        transition: { duration: 2, repeat: Infinity, repeatDelay: 4, ease: [0.22, 1, 0.36, 1] },
    },
};

const AnimatedIcon: React.FC<{
    icon: LucideIcon;
    accentBg: string;
    accentText: string;
    index: number;
}> = ({ icon: Icon, accentBg, accentText, index }) => {
    const anim = iconAnimations[index] || { animate: {}, transition: {} };

    return (
        <motion.div
            className={[
                'w-14 h-14 rounded-2xl flex items-center justify-center shrink-0',
                accentBg,
                accentText,
            ].join(' ')}
            animate={anim.animate}
            transition={anim.transition}
        >
            <Icon className="w-6 h-6" strokeWidth={1.5} />
        </motion.div>
    );
};

// ─── Stagger Variants ───────────────────────────────────────────
const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
};

const cellVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: 'spring', stiffness: 200, damping: 22 },
    },
};

// ─── Pain Point Card ────────────────────────────────────────────
const PainCard: React.FC<{ item: PainPoint; index: number }> = ({ item, index }) => (
    <motion.div
        variants={cellVariants}
        className={item.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'}
    >
        <motion.div
            className="relative h-full rounded-2xl p-8 bg-white/80 backdrop-blur-xl cursor-default group"
            style={{
                border: '1px solid rgba(0,0,0,0.06)',
            }}
            whileHover={{
                y: -6,
                boxShadow: `0 20px 50px ${item.accent.shadow}`,
                borderColor: item.accent.border,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
        >
            {/* Hover glow overlay */}
            <motion.div
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    background: `radial-gradient(600px circle at 50% 0%, ${item.accent.shadow}, transparent 70%)`,
                }}
            />

            {/* Content */}
            <div className="relative z-10 flex items-start gap-5">
                <AnimatedIcon
                    icon={item.icon}
                    accentBg={item.accent.bg}
                    accentText={item.accent.text}
                    index={index}
                />
                <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-navy mb-1">
                        {item.text}
                    </h3>
                    <p className="text-gray-500 leading-relaxed text-[15px]">
                        {item.detail}
                    </p>
                </div>
            </div>
        </motion.div>
    </motion.div>
);

// ─── Component ──────────────────────────────────────────────────
const PainPoints: React.FC = () => {
    return (
        <Section bg="transparent" className="relative">
            {/* Top Center Soft Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-blue-primary/5 blur-[100px] rounded-full pointer-events-none z-0" />

            {/* Decorative blob */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-0 overflow-hidden w-full h-full">
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-gray-50 rounded-tr-full opacity-80" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Heading */}
                <motion.div
                    className="max-w-2xl mx-auto text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                        El problema
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
                        ¿Te suena familiar?
                    </h2>
                </motion.div>

                {/* Bento Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {painPoints.map((item, idx) => (
                        <PainCard key={idx} item={item} index={idx} />
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

export default PainPoints;
