import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import Section from '../layout/Section';
import Card from '../ui/Card';
import FadeIn from '../ui/FadeIn';
import Button from '../ui/Button';

// ─── Plan Data ──────────────────────────────────────────────────
const plans = [
    {
        emoji: '🩺',
        name: 'Individual',
        price: 'Consultar', // Optional, if we want to show a placeholder
        description:
            'Para médicos y profesionales que trabajan solos y quieren automatizar su agenda sin complicaciones.',
        highlight: false,
    },
    {
        emoji: '🏥',
        name: 'Clínica',
        price: 'Consultar',
        description:
            'Para consultorios y clínicas con múltiples profesionales y mayor volumen de turnos.',
        highlight: true,
        badge: 'RECOMENDADO',
    },
];

// ─── Custom Spotlight Button ────────────────────────────────────
const SpotlightButton: React.FC<{ children: React.ReactNode; primary?: boolean }> = ({ children, primary }) => {
    const [position, setPosition] = React.useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = React.useState(0);
    const divRef = React.useRef<HTMLAnchorElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    return (
        <a
            ref={divRef}
            href="https://wa.me/5493815709287"
            target="_blank"
            rel="noopener noreferrer"
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            className={`relative overflow-hidden w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${primary
                ? 'bg-blue-primary text-white shadow-[0_4px_20px_rgba(20,52,244,0.3)] hover:shadow-[0_8px_30px_rgba(20,52,244,0.4)]'
                : 'bg-white text-navy border border-gray-200 hover:bg-gray-50 shadow-sm'
                }`}
        >
            <div
                className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 ${primary ? '' : 'hidden'}`}
                style={{
                    opacity,
                    background: `radial-gradient(100px circle at ${position.x}px ${position.y}px, rgba(255,255,255,0.25), transparent 100%)`,
                }}
            />
            <span className="relative z-10 flex items-center gap-2">
                {children} <ArrowRight className={`w-5 h-5 ${primary ? 'text-white' : 'text-blue-primary'}`} />
            </span>
        </a>
    );
};

// ─── Stagger Variants ───────────────────────────────────────────
const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: 'spring', stiffness: 260, damping: 24 },
    },
};

// ─── Component ──────────────────────────────────────────────────
const Pricing: React.FC = () => {
    return (
        <Section id="planes" bg="gradient-blue">
            {/* Animated Mesh Gradient Background */}
            <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-30">
                {/* Beige Glow */}
                <motion.div
                    className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-amber-100/40 rounded-full blur-[120px]"
                    animate={{ x: [0, 100, 0], y: [0, 50, 0], scale: [1, 1.1, 1] }}
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-blue-primary/20 rounded-full blur-[120px]"
                    animate={{ x: [0, -100, 0], y: [0, -50, 0], scale: [1, 1.2, 1] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute top-[20%] right-[20%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-white/60 rounded-full blur-[100px]"
                    animate={{ x: [0, -50, 50, 0], y: [0, 100, -50, 0], scale: [1, 1.1, 0.9, 1] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Heading */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <FadeIn>
                        <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                            Planes
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-navy">
                            Planes que se adaptan a tus necesidades específicas
                        </h2>
                        <p className="text-lg text-gray-500 leading-relaxed">
                            AIDO tiene opciones para médicos independientes y para clínicas
                            con varios profesionales. Elegís el que se adapta a tu volumen de
                            atención.
                        </p>
                    </FadeIn>
                </div>

                {/* Plan cards */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-center mt-12"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {plans.map((plan) => {
                        const isHighlighted = plan.highlight;
                        return (
                            <motion.div
                                key={plan.name}
                                variants={cardVariants}
                                className={`relative h-full flex transition-all duration-500 rounded-3xl ${isHighlighted ? 'md:scale-105 z-20' : 'z-10'}`}
                            >
                                {/* Animated Border Beam for Highlighted Card */}
                                {isHighlighted && (
                                    <>
                                        {/* Subtle Aurora Behind Card */}
                                        <div className="absolute -inset-12 bg-blue-500/20 blur-[80px] rounded-[3rem] pointer-events-none z-[-1]" />

                                        <div className="absolute -inset-[2px] rounded-[1.6rem] bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 opacity-75 blur-sm animate-pulse shadow-[0_0_40px_rgba(20,52,244,0.4)] pointer-events-none" />
                                    </>
                                )}

                                <div className={`relative flex flex-col w-full h-full rounded-3xl ${isHighlighted
                                    ? 'bg-[#0B1021] border border-white/10 text-white shadow-[0_20px_60px_rgba(0,0,0,0.5)]'
                                    : 'bg-white/80 backdrop-blur-xl border border-white/60 text-navy shadow-lg'
                                    }`}>

                                    {/* Badge outside overflow hidden */}
                                    {plan.badge && (
                                        <div className="absolute top-0 right-8 transform -translate-y-1/2 z-30">
                                            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-[10px] sm:text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg">
                                                {plan.badge}
                                            </span>
                                        </div>
                                    )}

                                    {/* Inner content wrapper with overflow-hidden */}
                                    <div className="relative flex flex-col w-full h-full p-8 md:p-10 rounded-3xl overflow-hidden z-20">

                                        {/* Glass reflection effect */}
                                        <div className={`absolute top-0 inset-x-0 h-px bg-gradient-to-r ${isHighlighted ? 'from-transparent via-white/20 to-transparent' : 'from-transparent via-white to-transparent'}`} />
                                        {isHighlighted && <div className="absolute -top-32 -left-32 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />}

                                        <div className="mb-8 mt-2 relative z-10">
                                            <div className="flex items-center gap-4 mb-4">
                                                <span className={`text-4xl p-3 rounded-2xl border ${isHighlighted ? 'bg-white/5 border-white/10 shadow-inner' : 'bg-blue-50/50 border-blue-100 shadow-sm'}`}>
                                                    {plan.emoji}
                                                </span>
                                                <h3 className={`text-3xl font-bold tracking-tight ${isHighlighted ? 'text-white' : 'text-navy'}`}>
                                                    {plan.name}
                                                </h3>
                                            </div>
                                            <p className={`text-lg leading-relaxed ${isHighlighted ? 'text-gray-300' : 'text-gray-600'}`}>
                                                {plan.description}
                                            </p>
                                        </div>

                                        <div className="mt-auto pt-8 relative z-10 flex flex-col">
                                            <div className={`mb-6 h-px w-full bg-gradient-to-r ${isHighlighted ? 'from-transparent via-white/10 to-transparent' : 'from-transparent via-gray-200 to-transparent'}`} />
                                            <SpotlightButton primary={isHighlighted}>
                                                Obtener plan {plan.name}
                                            </SpotlightButton>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div >
            </div >
        </Section >
    );
};

export default Pricing;
