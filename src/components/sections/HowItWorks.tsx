import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from 'motion/react';
import Section from '../layout/Section';
import { MessageCircle, BrainCircuit, CalendarCheck, CheckCircle2 } from 'lucide-react';

// ─── Data ───────────────────────────────────────────────────────
const steps = [
    {
        title: 'Tu paciente escribe',
        desc: 'Manda un mensaje normal por WhatsApp. "Hola, quiero sacar turno para el lunes que viene".',
        icon: MessageCircle,
    },
    {
        title: 'AIDO entiende e interactúa',
        desc: 'Procesa la intención, revisa disponibilidad y responde al instante con opciones reales, sin menús rígidos.',
        icon: BrainCircuit,
    },
    {
        title: 'Turno confirmado',
        desc: 'Registra la cita directamente en tu calendario. Envía la confirmación al paciente sin que vos muevas un dedo.',
        icon: CalendarCheck,
    },
    {
        title: 'Todo organizado',
        desc: 'Envía recordatorios automáticos antes de la cita para reducir ausencias.',
        icon: CheckCircle2,
    },
];

// ─── Sub-Components ─────────────────────────────────────────────

interface StepItemProps {
    step: typeof steps[0];
    index: number;
}

const StepItem: React.FC<StepItemProps> = ({ step, index }) => {
    const itemRef = useRef<HTMLDivElement>(null);
    const Icon = step.icon;

    // Track scroll specifically for each item to drive its animations 
    const { scrollYProgress } = useScroll({
        target: itemRef,
        // Start animation when the item is 65% down the viewport, end when it hits center
        offset: ["start 65%", "start 40%"]
    });

    // Node animations (Pulse/Glow when light beam reaches it)
    const nodeScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const nodeBgOpacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const nodeShadowOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.6]);
    const nodeTextOpacity = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
    const nodeColor = useTransform(scrollYProgress, [0, 1], ["#94A3B8", "#FFFFFF"]);

    // Ring expanding outward as it turns active
    const ringScale = useTransform(scrollYProgress, [0.5, 1], [1, 2]);
    const ringOpacity = useTransform(scrollYProgress, [0.5, 1], [0.5, 0]);

    // Content alternatives (Blur to focus, slide in)
    const isEven = index % 2 === 0;
    const contentX = useTransform(scrollYProgress, [0, 1], [isEven ? -40 : 40, 0]);
    const contentBlur = useTransform(scrollYProgress, [0, 1], [10, 0]);
    const contentOpacity = useTransform(scrollYProgress, [0, 1], [0.4, 1]);

    // Active state for keeping the color persistent when scrolling reaches this step
    const [isActive, setIsActive] = React.useState(false);
    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        setIsActive(latest > 0.8);
    });

    return (
        <div
            ref={itemRef}
            className={[
                'flex items-center gap-6 md:gap-16 relative w-full',
                index < steps.length - 1 ? 'mb-24 md:mb-40' : '',
                isEven ? 'md:flex-row' : 'md:flex-row-reverse',
                // On mobile, always show content on the right, line on the left
                'flex-row'
            ].join(' ')}
        >
            {/* ── Desktop Alternative Spacer ── */}
            <div className="flex-1 hidden md:block" />

            {/* ── Node (Number) ── */}
            <div className="relative shrink-0 flex items-center justify-center w-12 h-12 md:w-16 md:h-16 z-20">
                <motion.div
                    className="absolute inset-0 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center font-bold text-lg md:text-2xl overflow-hidden transition-colors"
                    style={{
                        scale: nodeScale,
                        boxShadow: useTransform(nodeShadowOpacity, v => `0 0 30px rgba(74,108,247,${v})`),
                        borderColor: useTransform(scrollYProgress, [0, 1], ["#E2E8F0", "#4A6CF7"])
                    }}
                >
                    {/* Fill background color dynamically */}
                    <motion.div
                        className="absolute inset-0 bg-blue-primary"
                        style={{ opacity: nodeBgOpacity }}
                    />
                    <motion.span
                        className="relative z-30 font-mono"
                        style={{ color: nodeColor, opacity: nodeTextOpacity }}
                    >
                        0{index + 1}
                    </motion.span>
                </motion.div>

                {/* Pulse Ring */}
                <motion.div
                    className="absolute inset-0 rounded-full border-2 border-blue-primary pointer-events-none"
                    style={{
                        scale: ringScale,
                        opacity: ringOpacity,
                    }}
                />
            </div>

            {/* ── Content Card (Blurs into focus) ── */}
            <motion.div
                className="flex-1 w-full"
                style={{
                    x: contentX,
                    opacity: contentOpacity,
                    filter: useTransform(contentBlur, v => `blur(${v}px)`),
                }}
            >
                <motion.div
                    className={[
                        'relative backdrop-blur-xl p-6 md:p-8 rounded-3xl border',
                        isEven ? 'md:text-left' : 'md:text-right',
                        'text-left', // Mobile override
                        'group overflow-hidden cursor-pointer transition-all duration-500 ease-out',
                        isActive
                            ? 'bg-blue-primary/5 border-blue-primary/30 shadow-[0_10px_40px_rgba(74,108,247,0.12)]'
                            : 'bg-white/60 border-white/60 shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:bg-blue-primary/5 hover:border-blue-primary/30 hover:shadow-[0_10px_40px_rgba(74,108,247,0.12)]'
                    ].join(' ')}
                    whileHover={{ y: -5, scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                    {/* Dynamic Inner Glow */}
                    <div className={`absolute inset-0 z-[-1] pointer-events-none transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
                        style={{
                            background: 'radial-gradient(circle at center, rgba(74,108,247,0.15) 0%, transparent 70%)'
                        }}
                    />

                    <div className={['flex flex-col gap-4 relative z-10', isEven ? 'md:items-start' : 'md:items-end', 'items-start'].join(' ')}>
                        {/* Icon */}
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors duration-500 shadow-sm ${isActive ? 'bg-blue-primary text-white' : 'bg-blue-50 text-blue-primary group-hover:bg-blue-primary group-hover:text-white'}`}>
                            <Icon className="w-6 h-6" strokeWidth={1.5} />
                        </div>

                        <div>
                            <h3 className={`text-xl md:text-2xl font-bold mb-2 transition-colors duration-500 ${isActive ? 'text-blue-primary' : 'text-navy group-hover:text-blue-primary'}`}>
                                {step.title}
                            </h3>
                            <p className={`leading-relaxed text-sm md:text-base transition-colors duration-500 ${isActive ? 'text-gray-700' : 'text-gray-500 group-hover:text-gray-700'}`}>
                                {step.desc}
                            </p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};


// ─── Main Component ─────────────────────────────────────────────
const HowItWorks: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    // Global timeline scroll progress
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end 60%"]
    });

    return (
        <Section id="como-funciona" bg="transparent" bgEffect="grid" className="!py-0">

            {/* Premium Ambient Glows point absolute to the full section now */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
                {/* Top left subtle purple glow */}
                <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-purple-500/10 rounded-full blur-[120px]" />
                {/* Bottom right subtle blue glow */}
                <div className="absolute bottom-[0%] right-[-10%] w-[60vw] h-[60vw] max-w-[700px] max-h-[700px] bg-blue-primary/10 rounded-full blur-[120px]" />
            </div>

            {/* Scroll-tracked background luminous orb */}
            <motion.div
                className="absolute left-0 right-0 h-[800px] pointer-events-none z-0"
                style={{
                    // Move the orb vertically across the entire container
                    top: useTransform(scrollYProgress, [0, 1], ["0%", "100%"]),
                    y: "-50%",
                    background: 'radial-gradient(circle at center, rgba(74,108,247,0.25) 0%, rgba(74,108,247,0.05) 40%, transparent 70%)'
                }}
            />

            {/* Inner Content with padding restored */}
            <div className="container mx-auto px-6 relative z-10 py-20 md:py-32">
                {/* Header */}
                <div className="text-center mb-24 relative z-20">
                    <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                        Proceso
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
                        Así trabaja AIDO
                    </h2>
                </div>

                <div className="max-w-5xl mx-auto relative pt-10" ref={containerRef}>
                    {/* Background SVG Line (Track) */}
                    <div className="absolute left-[24px] md:left-1/2 top-10 bottom-24 w-[2px] bg-gray-200/50 -translate-x-1/2 z-0" />

                    {/* Animated Light Beam SVG Line */}
                    <div className="absolute left-[24px] md:left-1/2 top-10 bottom-24 w-[2px] -translate-x-1/2 z-10 overflow-hidden">
                        <motion.div
                            className="w-full bg-gradient-to-b from-blue-primary via-blue-400 to-transparent"
                            style={{
                                height: "100%",
                                originY: 0,
                                scaleY: scrollYProgress,
                                boxShadow: "0 0 20px 2px rgba(74,108,247,0.5)"
                            }}
                        />
                    </div>

                    {/* Timeline Steps */}
                    <div className="relative z-20 pb-16">
                        {steps.map((step, idx) => (
                            <StepItem
                                key={idx}
                                step={step}
                                index={idx}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default HowItWorks;
