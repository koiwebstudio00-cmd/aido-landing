import React from 'react';
import { motion } from 'motion/react';
import { XCircle, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import Section from '../layout/Section';
import FadeIn from '../ui/FadeIn';

// ─── Data ───────────────────────────────────────────────────────
const botFeatures = [
    { icon: <Clock className="w-5 h-5" />, text: 'Menús interminables' },
    { icon: <AlertTriangle className="w-5 h-5" />, text: 'No entiende contexto' },
    { icon: <XCircle className="w-5 h-5" />, text: 'Deriva a humanos constantemente' },
];

const aidoFeatures = [
    { text: 'Conversación natural' },
    { text: 'Entiende cualquier consulta' },
    { text: '24/7 sin interrupciones' },
    { text: 'El paciente no nota la diferencia' },
];

// ─── Framer Motion Variants ──────────────────────────────────────
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
};

const itemBotVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
};

const itemAidoVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 200, damping: 20 } },
};

// ─── Component ──────────────────────────────────────────────────
const Diferencial: React.FC = () => {
    return (
        <Section bg="transparent" bgEffect="grid" id="diferencial" className="relative overflow-hidden py-24 md:py-32">

            {/* Split Background */}
            <div className="absolute inset-0 pointer-events-none z-0">
                {/* Left Side (Bot Tradicional) */}
                <div className="absolute top-0 bottom-0 left-0 w-full md:w-1/2 bg-gray-100" />
                {/* Right Side (AIDO) */}
                <div className="absolute top-0 bottom-0 right-0 w-full md:w-1/2 bg-gradient-to-br from-blue-primary/5 to-transparent" />
            </div>

            {/* Background Blob behind AIDO card */}
            <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[400px] h-[400px] bg-blue-primary/20 rounded-full blur-[100px] pointer-events-none z-0" />

            <div className="container mx-auto px-6 relative z-10 max-w-6xl">

                {/* Heading */}
                <div className="text-center mb-16 md:mb-24">
                    <FadeIn>
                        <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                            La diferencia
                        </span>
                        <h2 className="text-3xl md:text-5xl lg:text-5xl font-bold mb-6 text-navy max-w-3xl mx-auto tracking-tight">
                            No es un bot de opciones. <br className="hidden md:block" />
                            <span className="text-blue-primary">Es una conversación real.</span>
                        </h2>
                    </FadeIn>
                </div>

                {/* ── Bento Grid Comparison ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-stretch">

                    {/* ─ LEFT: Bot Tradicional (The Problem) ─ */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        className="bg-gray-50 rounded-3xl p-8 md:p-10 border border-gray-200 flex flex-col h-full shadow-sm"
                    >
                        <div className="mb-8">
                            <div className="w-12 h-12 rounded-xl bg-gray-200 flex items-center justify-center mb-6">
                                <span className="text-2xl grayscale opacity-60">🤖</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-400 font-mono tracking-tight mb-2">Bot Tradicional</h3>
                            <p className="text-gray-400 text-sm">Rígido, frustrante y obsoleto.</p>
                        </div>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="flex flex-col gap-6 mt-auto"
                        >
                            {botFeatures.map((feature, i) => (
                                <motion.div key={i} variants={itemBotVariants} className="flex items-center gap-4 text-gray-400">
                                    <div className="shrink-0 text-red-400/70 p-2 bg-red-50 rounded-lg">{feature.icon}</div>
                                    <span className="font-medium text-[15px]">{feature.text}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                    {/* ─ RIGHT: AIDO (The Premium Solution) ─ */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        whileHover={{ y: -5, transition: { duration: 0.3 } }}
                        className="relative bg-blue-primary rounded-3xl p-8 md:p-12 flex flex-col h-full shadow-2xl overflow-hidden group border border-blue-400/30"
                    >
                        {/* Decorative internal glow / gradients matching the image */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] -translate-y-[20%] translate-x-[20%] pointer-events-none" />

                        <div className="mb-12 relative z-10 flex items-start justify-between">
                            <div className="flex items-center gap-3">
                                <h3 className="text-4xl font-black tracking-tight text-white m-0">AIDO</h3>
                                <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mt-1">
                                    IA
                                </span>
                            </div>

                            {/* Top Right Check Icon */}
                            <div className="shrink-0 flex items-center justify-center w-12 h-12 rounded-full border-[3px] border-white/20 bg-transparent">
                                <CheckCircle2 className="w-6 h-6 text-white" />
                            </div>
                        </div>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="flex flex-col gap-6 mt-auto relative z-10"
                        >
                            {aidoFeatures.map((feature, i) => (
                                <motion.div key={i} variants={itemAidoVariants} className="flex items-center gap-4 text-white">
                                    <div className="shrink-0 bg-white/20 text-white p-1.5 rounded-full">
                                        <CheckCircle2 className="w-5 h-5" strokeWidth={3} />
                                    </div>
                                    <span className="font-bold text-[17px] tracking-wide">{feature.text}</span>
                                </motion.div>
                            ))}
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </Section>
    );
};

export default Diferencial;
