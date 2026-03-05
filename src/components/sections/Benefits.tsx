import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    CheckCircle2,
    Calendar,
    MessageSquare,
} from 'lucide-react';

import Section from '../layout/Section';
import FadeIn from '../ui/FadeIn';



// ─── Benefit Data ───────────────────────────────────────────────
const benefits = [
    'Turnos confirmados sin llamadas ni idas y vueltas.',
    'Agenda siempre al día, sin huecos ni sorpresas.',
    'Pacientes que reciben respuesta rápida y vuelven.',
    'Más tiempo libre para lo que realmente importa.',
];

// ─── Blur To Focus Text Component ───────────────────────────────
const BlurToFocusText: React.FC<{ text: string }> = ({ text }) => {
    // Split into words, then map letters to maintain word wrapping
    const words = text.split(" ");

    return (
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-8 relative z-10 text-navy leading-tight flex flex-wrap gap-x-2">
            {words.map((word, wIdx) => (
                <span key={wIdx} className="inline-flex">
                    {word.split("").map((char, cIdx) => (
                        <motion.span
                            key={`${wIdx}-${cIdx}`}
                            initial={{ opacity: 0, filter: "blur(12px)", scale: 1.2, y: 10 }}
                            whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{
                                delay: (wIdx * 5 + cIdx) * 0.03, // Stagger effect
                                duration: 0.6,
                                type: "spring",
                                stiffness: 200,
                                damping: 20
                            }}
                        >
                            {char}
                        </motion.span>
                    ))}
                </span>
            ))}
        </h2>
    );
};

// ─── Double Interface Animation ───────────────────────────────────
const DoubleInterfaceAnimation: React.FC = () => {
    const [step, setStep] = useState(0);

    useEffect(() => {
        // Animation timeline sequence
        // 0: Empty state (0.5s)
        // 1: User message arrives (wait 1.5s)
        // 2: Typing indicator (wait 1.5s)
        // 3: AI Response replaces typing indicator (wait 1.2s)
        // 4: Calendar confirmation appears (wait 4s)
        // 5: Reset
        let timeout: NodeJS.Timeout;

        if (step === 0) {
            timeout = setTimeout(() => setStep(1), 500);
        } else if (step === 1) {
            timeout = setTimeout(() => setStep(2), 1500);
        } else if (step === 2) {
            timeout = setTimeout(() => setStep(3), 1500);
        } else if (step === 3) {
            timeout = setTimeout(() => setStep(4), 1200);
        } else if (step === 4) {
            timeout = setTimeout(() => setStep(0), 4000);
        }

        return () => clearTimeout(timeout);
    }, [step]);

    return (
        <div className="bg-[#FAFAFA]/80 backdrop-blur-xl rounded-[32px] p-6 md:p-10 aspect-square flex flex-col justify-center relative shadow-sm border border-gray-100 overflow-hidden">
            {/* Ambient Background Glow matching the mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-200/40 mix-blend-multiply blur-[80px] rounded-full pointer-events-none" />

            {/* Stack Container */}
            <div className="relative z-10 w-full max-w-[340px] mx-auto flex flex-col gap-6">

                {/* ── WhatsApp Interface (Top) ── */}
                <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 p-4">
                    <div className="flex items-center gap-2 mb-3 border-b border-gray-50 pb-2">
                        <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                            <MessageSquare className="w-3 h-3 text-green-600" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-px">
                            Mensaje de WhatsApp
                        </span>
                    </div>

                    <div className="min-h-[90px] flex flex-col justify-end gap-3 pb-1">
                        <AnimatePresence mode="popLayout">
                            {step >= 1 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 10, originX: 1, originY: 1 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                    className="self-end bg-[#DCF8C6] text-gray-800 text-[13px] px-3 py-2.5 rounded-xl rounded-tr-sm max-w-[90%] shadow-sm leading-relaxed"
                                >
                                    Hola, necesito turno para dermatología el martes.
                                </motion.div>
                            )}
                            {step === 2 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 10, originX: 0, originY: 1 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
                                    className="self-start bg-gray-100 text-gray-500 px-4 py-3 rounded-xl rounded-tl-sm shadow-sm flex items-center gap-1.5"
                                >
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                                </motion.div>
                            )}
                            {step >= 3 && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9, y: 10, originX: 0, originY: 1 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
                                    className="self-start bg-gray-100 text-gray-700 text-[13px] px-3 py-2.5 rounded-xl rounded-tl-sm max-w-[90%] shadow-sm leading-relaxed"
                                >
                                    ¡Hola! Sí, tengo un lugar a las 09:30. Ya te lo agendo. ✅
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* ── Calendar Interface (Bottom) ── */}
                <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50 p-4">
                    <div className="flex items-center gap-2 mb-3 border-b border-gray-50 pb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                            <Calendar className="w-3 h-3 text-blue-600" />
                        </div>
                        <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mt-px">
                            Agenda Médica
                        </span>
                    </div>

                    <div className="space-y-2">
                        {/* Fake empty slot */}
                        <div className="h-10 border border-dashed border-gray-200 rounded-lg flex items-center px-3">
                            <span className="text-xs font-mono text-gray-300">09:00</span>
                        </div>

                        {/* Target slot */}
                        <div className="relative h-14 border border-dashed border-gray-200 rounded-lg flex items-center px-3 bg-gray-50/50">
                            <span className="text-xs font-mono text-gray-300">09:30</span>

                            <AnimatePresence>
                                {step >= 4 && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                                        className="absolute inset-x-0 top-0 bottom-0 bg-green-500 rounded-lg p-2.5 flex items-center gap-3 shadow-[0_8px_20px_rgba(34,197,94,0.25)] z-10"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-5 h-5 text-white" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-white text-[13px] font-bold leading-tight">Dermatología</p>
                                            <p className="text-green-100 text-[11px] mt-0.5">Turno Confirmado</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Fake empty slot */}
                        <div className="h-10 border border-dashed border-gray-200 rounded-lg flex items-center px-3">
                            <span className="text-xs font-mono text-gray-300">10:00</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

// ─── Main Component ─────────────────────────────────────────────
const Benefits: React.FC = () => {
    return (
        <Section id="beneficios" bg="transparent" className="relative overflow-hidden">
            {/* Distant Corner Glow Orbs */}
            <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px] pointer-events-none z-0" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />

            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10 w-full max-w-6xl">
                {/* ── Text Column ── */}
                <div className="relative">
                    {/* Background blur decorations */}
                    <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full mix-blend-multiply blur-xl opacity-70" />
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-50 rounded-full mix-blend-multiply blur-xl opacity-70 pointer-events-none" />

                    <FadeIn direction="left">
                        <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4 relative z-10">
                            Resultados
                        </span>
                    </FadeIn>

                    {/* Blur to Focus Animated Title */}
                    <BlurToFocusText text="Con AIDO, tu clínica funciona diferente" />

                    <div className="space-y-6 relative z-10">
                        {benefits.map((benefit, idx) => (
                            <motion.div
                                key={idx}
                                className="flex items-start gap-4"
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + idx * 0.1, type: 'spring', stiffness: 260, damping: 24 }}
                            >
                                <div className="mt-1 flex items-center justify-center w-6 h-6 rounded-full bg-blue-50 text-blue-primary shrink-0 relative overflow-hidden group">
                                    <motion.div
                                        className="absolute inset-0 bg-blue-100/50"
                                        whileHover={{ scale: 1.5 }}
                                    />
                                    <CheckCircle2 className="w-4 h-4 relative z-10" />
                                </div>
                                <p className="text-lg text-gray-600 leading-relaxed">
                                    {benefit}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* ── Double Interface Column ── */}
                <FadeIn delay={0.2} direction="right">
                    <DoubleInterfaceAnimation />
                </FadeIn>
            </div>
        </Section>
    );
};

export default Benefits;
