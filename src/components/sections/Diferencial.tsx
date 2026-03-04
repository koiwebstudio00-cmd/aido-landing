import React from 'react';
import { motion } from 'motion/react';
import { X, Check, CheckCircle2, MessageSquare, Clock, Shield, type LucideIcon } from 'lucide-react';

import Section from '../layout/Section';
import TiltCard from '../ui/TiltCard';
import FadeIn from '../ui/FadeIn';

// ─── Data ───────────────────────────────────────────────────────
interface Feature {
    icon: LucideIcon;
    title: string;
    desc: string;
    span?: 'wide' | 'tall' | 'normal';
}

const aidoFeatures: Feature[] = [
    {
        icon: MessageSquare,
        title: 'Conversación natural',
        desc: 'El paciente escribe como quiera. AIDO entiende contexto, intención y matices.',
        span: 'wide',
    },
    {
        icon: Shield,
        title: 'Entiende cualquier consulta',
        desc: 'Preguntas complejas, cambios de horario, múltiples temas en un mensaje.',
        span: 'normal',
    },
    {
        icon: Clock,
        title: '24/7 sin interrupciones',
        desc: 'De madrugada, fines de semana, feriados. Siempre respondiendo.',
        span: 'normal',
    },
    {
        icon: Check,
        title: 'Indistinguible de un humano',
        desc: 'El paciente no nota la diferencia. Sin menús, sin opciones numeradas.',
        span: 'wide',
    },
];

const botFeatures = [
    'Menús numerados',
    'Respuestas rígidas',
    'Solo en horario laboral',
    'Frustra al paciente',
];

// ─── Animated Icon Wrapper ──────────────────────────────────────
const AnimatedIcon: React.FC<{
    icon: LucideIcon;
    index: number;
}> = ({ icon: Icon, index }) => {
    const hoverAnimations: Record<number, object> = {
        0: { scale: [1, 1.15, 1], rotate: [0, -8, 8, 0] },   // MessageSquare pulses
        1: { rotate: [0, 10, -10, 0], scale: [1, 1.1, 1] },   // Shield shakes
        2: { rotate: [0, 360] },                                 // Clock rotates
        3: { pathLength: [0, 1] },                               // Check draws
    };

    return (
        <motion.div
            className="w-12 h-12 rounded-xl bg-white/30 flex items-center justify-center shrink-0 group-hover:bg-white/40 transition-colors"
            whileHover={hoverAnimations[index] || {}}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
            <Icon className="w-5 h-5" strokeWidth={2} />
        </motion.div>
    );
};

// ─── Stagger Variants ───────────────────────────────────────────
const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const cellVariants = {
    hidden: { opacity: 0, y: 25, scale: 0.97 },
    visible: {
        opacity: 1, y: 0, scale: 1,
        transition: { type: 'spring', stiffness: 280, damping: 24 },
    },
};

const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

const listItemVariant = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 24 } },
};

// ─── Decorative V-Lines ─────────────────────────────────────────
const DecorativeVLines: React.FC = () => (
    <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 opacity-20">
        <div className="absolute top-0 left-1/2 w-[1px] h-[500px] bg-gradient-to-b from-blue-300 to-transparent rotate-[-35deg] origin-top" />
        <div className="absolute top-0 left-1/2 w-[1px] h-[500px] bg-gradient-to-b from-blue-300 to-transparent rotate-[35deg] origin-top" />
    </div>
);

// ─── Component ──────────────────────────────────────────────────
const Diferencial: React.FC = () => {
    return (
        <Section bg="gradient-blue">
            <DecorativeVLines />

            <div className="container mx-auto px-6 relative z-10">
                {/* Heading */}
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <FadeIn>
                        <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                            La diferencia
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-navy">
                            No es un bot de opciones.{' '}
                            <br className="hidden md:block" />
                            <span className="text-blue-primary">Es una conversación real.</span>
                        </h2>
                        <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                            La mayoría de los bots te mandan un menú: "1. Sacar turno. 2.
                            Cancelar turno." AIDO no. Entiende el mensaje de tu paciente y
                            resuelve — igual que lo haría una recepcionista.
                        </p>
                    </FadeIn>
                </div>

                {/* ── Bento Grid: 3+1 layout ── */}
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* ─ Bot Tradicional (left column, spans 1) ─ */}
                    <FadeIn delay={0.1} direction="left">
                        <TiltCard
                            className="h-full"
                            bg="bg-white/60 backdrop-blur-lg"
                            maxTilt={5}
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-bold text-gray-300 tracking-tight">
                                    Bot tradicional
                                </h3>
                                <div className="text-gray-200 group-hover:text-red-300 transition-colors duration-300">
                                    <X className="w-6 h-6" strokeWidth={1.5} />
                                </div>
                            </div>

                            <motion.ul
                                className="space-y-4"
                                variants={listVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                            >
                                {botFeatures.map((item, i) => (
                                    <motion.li
                                        key={i}
                                        variants={listItemVariant}
                                        className="flex items-center gap-2.5 text-gray-300 line-through decoration-gray-200 text-sm"
                                    >
                                        <span className="w-1.5 h-1.5 rounded-full bg-gray-200 shrink-0" />
                                        {item}
                                    </motion.li>
                                ))}
                            </motion.ul>
                        </TiltCard>
                    </FadeIn>

                    {/* ─ AIDO Features Bento (right area, spans 2 cols) ─ */}
                    <motion.div
                        className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-60px' }}
                    >
                        {aidoFeatures.map((feat, idx) => (
                            <motion.div
                                key={idx}
                                variants={cellVariants}
                                className={feat.span === 'wide' ? 'sm:col-span-2' : ''}
                            >
                                <TiltCard
                                    className="h-full"
                                    bg="bg-blue-primary text-white"
                                >
                                    <div className="flex items-start gap-4 group">
                                        <AnimatedIcon icon={feat.icon} index={idx} />
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-bold text-base mb-1">{feat.title}</h4>
                                            <p className="text-blue-100 text-sm leading-relaxed">
                                                {feat.desc}
                                            </p>
                                        </div>
                                    </div>
                                </TiltCard>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* Tag cloud below */}
                <FadeIn delay={0.5}>
                    <div className="flex flex-wrap justify-center gap-3 mt-10 max-w-3xl mx-auto">
                        {['WhatsApp', 'Lenguaje natural', 'Sin menús', '24/7', 'IA conversacional'].map(
                            (tag) => (
                                <span
                                    key={tag}
                                    className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/60 text-navy/60 border border-navy/5 backdrop-blur-sm"
                                >
                                    {tag}
                                </span>
                            )
                        )}
                    </div>
                </FadeIn>
            </div>
        </Section>
    );
};

export default Diferencial;
