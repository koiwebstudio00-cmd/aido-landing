import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Section from '../layout/Section';

// ─── Data ───────────────────────────────────────────────────────
const steps = [
    'Tu paciente escribe por WhatsApp.',
    'AIDO entiende el mensaje y responde de forma natural.',
    'Consulta disponibilidad y confirma el turno automáticamente.',
    'Envía recordatorio y vos lo ves todo organizado en tiempo real.',
];

// ─── Sub-Components ─────────────────────────────────────────────

interface StepItemProps {
    step: string;
    index: number;
    total: number;
}

const StepItem: React.FC<StepItemProps> = ({ step, index, total }) => {
    const itemRef = useRef<HTMLDivElement>(null);

    // Track scroll specifically for each item to drive its animations 
    const { scrollYProgress } = useScroll({
        target: itemRef,
        offset: ["start 75%", "center center"]
    });

    // Orb Animations
    const orbScale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);
    const orbBgOpacity = useTransform(scrollYProgress, [0.5, 1], [0, 1]);
    const textColor = useTransform(scrollYProgress, [0.5, 1], ["#94A3B8", "#FFFFFF"]);

    // Shockwave Ripple
    const rippleScale = useTransform(scrollYProgress, [0.8, 1], [1, 2.5]);
    const rippleOpacity = useTransform(scrollYProgress, [0.8, 1], [0.5, 0]);

    // Card Parallax
    const cardY = useTransform(scrollYProgress, [0, 1], [60, 0]);
    const cardOpacity = useTransform(scrollYProgress, [0, 0.6, 1], [0, 0.4, 1]);

    const isEven = index % 2 === 0;

    return (
        <div
            ref={itemRef}
            className={[
                'flex items-center gap-8 md:gap-16 relative',
                index < total - 1 ? 'mb-24 md:mb-40' : '',
                isEven ? 'md:flex-row-reverse' : ''
            ].join(' ')}
        >
            {/* Spacer for alternating layout */}
            <div className="flex-1 hidden md:block" />

            {/* Glowing Orb */}
            <div className="relative shrink-0 flex items-center justify-center w-14 h-14 md:w-16 md:h-16">
                <motion.div
                    className="absolute inset-0 rounded-full bg-white border-4 border-gray-100 flex items-center justify-center font-bold text-xl md:text-2xl z-20 shadow-sm overflow-hidden"
                    style={{ scale: orbScale }}
                >
                    {/* Fill background color dynamically */}
                    <motion.div
                        className="absolute inset-0 bg-blue-primary"
                        style={{ opacity: orbBgOpacity }}
                    />
                    <motion.span
                        className="relative z-30"
                        style={{ color: textColor }}
                    >
                        {index + 1}
                    </motion.span>
                </motion.div>

                {/* Ripple Effect escaping behind the orb */}
                <motion.div
                    className="absolute inset-0 rounded-full bg-blue-primary z-10"
                    style={{
                        scale: rippleScale,
                        opacity: rippleOpacity,
                        filter: "blur(4px)"
                    }}
                />
            </div>

            {/* Text Card with Parallax */}
            <motion.div
                className="flex-1 w-full"
                style={{ y: cardY, opacity: cardOpacity }}
            >
                <div
                    className={[
                        'bg-white/80 backdrop-blur-md p-8 md:p-10 rounded-3xl',
                        'shadow-[0_15px_40px_-15px_rgba(0,0,0,0.05)] border border-white/80',
                        'relative overflow-hidden group',
                        isEven ? 'md:text-right' : 'md:text-left'
                    ].join(' ')}
                >
                    {/* Watermark Number */}
                    <span
                        className={[
                            'absolute -top-6 md:-top-10 font-black text-gray-50 text-[100px] md:text-[140px]',
                            'select-none pointer-events-none z-0',
                            isEven ? 'left-4' : 'right-4'
                        ].join(' ')}
                    >
                        0{index + 1}
                    </span>

                    <p className="text-xl md:text-2xl font-semibold text-navy leading-relaxed relative z-10">
                        {step}
                    </p>
                </div>
            </motion.div>
        </div>
    );
};


// ─── Main Component ─────────────────────────────────────────────
const HowItWorks: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    // Overall scroll progress to track the timeline line and the background gradient
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    // Animate line from 0 to 100%
    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
    // Translate the background glow based on the progress
    const bgGlowTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <Section id="como-funciona" bg="gradient-blue" className="relative overflow-visible">
            {/* Ambient tracking radial gradient */}
            <motion.div
                className="absolute left-0 right-0 w-full h-[600px] bg-blue-primary/20 mix-blend-multiply blur-[120px] rounded-full pointer-events-none z-0"
                style={{ top: bgGlowTop, translateY: "-50%" }}
            />

            <div className="container mx-auto px-6 relative z-10" ref={containerRef}>
                <div className="text-center mb-24 relative z-20">
                    <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                        Proceso
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-navy">
                        Así trabaja AIDO
                    </h2>
                </div>

                <div className="max-w-5xl mx-auto relative pt-10 pb-10">
                    {/* Background faint line */}
                    <div className="absolute left-[28px] md:left-1/2 top-4 bottom-4 w-[2px] bg-blue-primary/10 -translate-x-1/2 rounded-full" />

                    {/* Active Illuminated Line */}
                    <motion.div
                        className="absolute left-[28px] md:left-1/2 top-4 w-[4px] bg-blue-primary -translate-x-1/2 shadow-[0_0_20px_rgba(74,108,247,0.8)] rounded-full z-10"
                        style={{ height: lineHeight, transformOrigin: 'top' }}
                    />

                    {/* Timeline Steps */}
                    <div className="relative z-20">
                        {steps.map((step, idx) => (
                            <StepItem
                                key={idx}
                                step={step}
                                index={idx}
                                total={steps.length}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default HowItWorks;
