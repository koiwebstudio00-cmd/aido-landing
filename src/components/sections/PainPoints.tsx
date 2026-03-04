import React from 'react';
import { motion } from 'motion/react';
import { Smartphone, Puzzle, Frown, Hourglass, type LucideIcon } from 'lucide-react';

import Section from '../layout/Section';
import TiltCard from '../ui/TiltCard';
import FadeIn from '../ui/FadeIn';

// ─── Data ───────────────────────────────────────────────────────
interface PainPoint {
    icon: LucideIcon;
    text: string;
    detail: string;
    accent: { bg: string; text: string };
    /** Grid span: 'wide' takes 2 cols on desktop */
    span?: 'wide' | 'normal';
}

const painPoints: PainPoint[] = [
    {
        icon: Smartphone,
        text: 'WhatsApp no para de sonar',
        detail: 'Y no tenés tiempo para responder a cada mensaje mientras atendés.',
        accent: { bg: 'bg-blue-50', text: 'text-blue-primary' },
        span: 'wide',
    },
    {
        icon: Puzzle,
        text: 'Turnos desordenados',
        detail: 'Se mezclan, se cancelan y nadie los registra bien.',
        accent: { bg: 'bg-purple-50', text: 'text-purple-500' },
        span: 'normal',
    },
    {
        icon: Frown,
        text: 'Más pendientes que al inicio',
        detail: 'Terminás el día con la sensación de que nada alcanza.',
        accent: { bg: 'bg-amber-50', text: 'text-amber-500' },
        span: 'normal',
    },
    {
        icon: Hourglass,
        text: 'Pacientes que no vuelven',
        detail: 'Esperan respuesta demasiado tiempo… y eligen a otro profesional.',
        accent: { bg: 'bg-rose-50', text: 'text-rose-500' },
        span: 'wide',
    },
];

// ─── Animated Icon Wrapper ──────────────────────────────────────
// Each icon gets a unique hover animation relevant to its meaning.
const AnimatedIcon: React.FC<{
    icon: LucideIcon;
    accentBg: string;
    accentText: string;
    index: number;
}> = ({ icon: Icon, accentBg, accentText, index }) => {
    // Different animations per icon context
    const hoverAnimations: Record<number, object> = {
        0: { rotate: [0, -10, 10, -5, 0] },   // Smartphone vibrates
        1: { rotate: [0, 180] },                // Puzzle rotates
        2: { y: [0, -4, 0, -2, 0] },           // Frown bounces sadly
        3: { rotate: [0, 360] },                // Hourglass spins
    };

    return (
        <motion.div
            className={[
                'w-14 h-14 rounded-2xl flex items-center justify-center shrink-0',
                accentBg,
                accentText,
                'transition-shadow duration-300',
                'group-hover:shadow-lg',
            ].join(' ')}
            whileHover={hoverAnimations[index] || {}}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
            <Icon className="w-6 h-6" strokeWidth={1.5} />
        </motion.div>
    );
};

// ─── Stagger Variants ───────────────────────────────────────────
const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1, delayChildren: 0.15 },
    },
};

const cellVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: 'spring', stiffness: 260, damping: 24 },
    },
};

// ─── Component ──────────────────────────────────────────────────
const PainPoints: React.FC = () => {
    return (
        <Section bg="white" className="relative">
            {/* Decorative blob */}
            <div className="pointer-events-none absolute bottom-0 left-0 z-0 overflow-hidden w-full h-full">
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-bg-light rounded-tr-full opacity-80" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Heading */}
                <FadeIn>
                    <div className="max-w-2xl mx-auto text-center mb-16">
                        <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                            El problema
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
                            ¿Te suena familiar?
                        </h2>
                    </div>
                </FadeIn>

                {/* Bento Grid */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {painPoints.map((item, idx) => (
                        <motion.div
                            key={idx}
                            variants={cellVariants}
                            className={
                                item.span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                            }
                        >
                            <TiltCard
                                className="h-full"
                                bg="bg-white/80 backdrop-blur-xl"
                            >
                                <div className="flex items-start gap-5 group">
                                    <AnimatedIcon
                                        icon={item.icon}
                                        accentBg={item.accent.bg}
                                        accentText={item.accent.text}
                                        index={idx}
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
                            </TiltCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
};

export default PainPoints;
