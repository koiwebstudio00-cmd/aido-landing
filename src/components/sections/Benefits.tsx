import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    CheckCircle2,
    Bell,
    Calendar,
    AlertCircle,
    MessageSquare,
    type LucideIcon,
} from 'lucide-react';

import Section from '../layout/Section';
import FadeIn from '../ui/FadeIn';

// ─── Notification Data ──────────────────────────────────────────
interface Notification {
    id: number;
    icon: LucideIcon;
    iconBg: string;
    iconColor: string;
    title: string;
    desc: string;
}

const notifications: Notification[] = [
    {
        id: 1,
        icon: CheckCircle2,
        iconBg: 'bg-green-100',
        iconColor: 'text-green-600',
        title: 'Turno confirmado',
        desc: 'María López — Lunes 14:00',
    },
    {
        id: 2,
        icon: Bell,
        iconBg: 'bg-blue-100',
        iconColor: 'text-blue-600',
        title: 'Recordatorio enviado',
        desc: 'Carlos Ruiz — Mañana 09:30',
    },
    {
        id: 3,
        icon: Calendar,
        iconBg: 'bg-purple-100',
        iconColor: 'text-purple-600',
        title: 'Turno reprogramado',
        desc: 'Ana García — Miércoles 16:00',
    },
    {
        id: 4,
        icon: AlertCircle,
        iconBg: 'bg-amber-100',
        iconColor: 'text-amber-600',
        title: 'Cancelación gestionada',
        desc: 'Hueco cubierto automáticamente',
    },
    {
        id: 5,
        icon: MessageSquare,
        iconBg: 'bg-sky-100',
        iconColor: 'text-sky-600',
        title: 'Nuevo mensaje recibido',
        desc: 'AIDO respondió en 3 segundos',
    },
];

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

// ─── 3D Notification Stack (Refined Visuals) ────────────────────
const NotificationStack3D: React.FC = () => {
    const [stack, setStack] = useState(notifications);

    useEffect(() => {
        const interval = setInterval(() => {
            setStack((prev) => {
                const newStack = [...prev];
                const first = newStack.shift();
                if (first) newStack.push(first);
                return newStack;
            });
        }, 2500); // Slower interval for readability
        return () => clearInterval(interval);
    }, []);

    // Display only the top 3 items
    const visibleStack = stack.slice(0, 3);

    return (
        <div className="bg-[#FAFAFA]/80 backdrop-blur-xl rounded-[32px] p-6 md:p-10 aspect-square flex flex-col justify-center relative shadow-sm border border-gray-100">

            {/* Ambient Background Glow matching the mockup */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-200/40 mix-blend-multiply blur-[80px] rounded-full" />

            {/* Header Pill */}
            <div className="absolute top-8 left-8 z-20">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm">
                    <div className="relative flex items-center justify-center w-2.5 h-2.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500 absolute" />
                    </div>
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest mt-px">
                        Transmisión en vivo
                    </span>
                </div>
            </div>

            {/* Stack Container */}
            <div
                className="relative z-10 flex-1 w-full max-w-[340px] mx-auto min-h-[240px] mt-12"
            >
                <AnimatePresence mode="popLayout" initial={false}>
                    {visibleStack.map((notif, idx) => {
                        const Icon = notif.icon;

                        // Styling matches the image mockup
                        const isTop = idx === 0;

                        return (
                            <motion.div
                                key={notif.id}
                                layout
                                // Entrance from bottom
                                initial={{
                                    opacity: 0,
                                    y: 60,
                                    scale: 0.85,
                                    filter: "blur(10px)"
                                }}
                                // Ordered stack: purely Y translation, scale, and heavy blur for depth
                                animate={{
                                    opacity: isTop ? 1 : 1 - idx * 0.4,
                                    y: idx * 24, // Push downwards evenly
                                    scale: 1 - idx * 0.05, // Shrink slightly
                                    filter: isTop ? "blur(0px)" : `blur(${idx * 1.5}px)`,
                                    zIndex: 10 - idx
                                }}
                                // Exit upwards and blurred completely
                                exit={{
                                    opacity: 0,
                                    y: -80,
                                    scale: 1.05,
                                    filter: "blur(15px)"
                                }}
                                transition={{
                                    type: 'spring',
                                    stiffness: 400,
                                    damping: 30,
                                    mass: 0.8
                                }}
                                className={[
                                    "absolute inset-x-0 top-0 rounded-2xl p-5 flex items-center gap-4 transform-gpu",
                                    isTop
                                        ? "bg-[#F3F5FF] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white/50"
                                        : "bg-white border border-gray-50",
                                ].join(" ")}
                            >
                                <div
                                    className={`w-12 h-12 rounded-full ${notif.iconBg} ${notif.iconColor} flex items-center justify-center shrink-0`}
                                >
                                    <Icon className="w-5 h-5 stroke-[2.5]" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className={[
                                        "text-[15px] font-bold truncate",
                                        isTop ? "text-[#1C2341]" : "text-gray-500"
                                    ].join(" ")}>
                                        {notif.title}
                                    </p>
                                    <p className={[
                                        "text-[13px] truncate mt-0.5",
                                        isTop ? "text-[#7B8399]" : "text-gray-400"
                                    ].join(" ")}>
                                        {notif.desc}
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    );
};

// ─── Main Component ─────────────────────────────────────────────
const Benefits: React.FC = () => {
    return (
        <Section id="beneficios" bg="white">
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

                {/* ── Notification Stack Column ── */}
                <FadeIn delay={0.2} direction="right">
                    <NotificationStack3D />
                </FadeIn>
            </div>
        </Section>
    );
};

export default Benefits;
