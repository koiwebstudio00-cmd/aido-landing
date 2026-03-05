import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import Section from '../layout/Section';

// ─── Animated Terminal Typing Effect ─────────────────────────────
const TypingTerminal: React.FC = () => {
    const lines = [
        "Conectando al bot...",
        "Por favor, elija una opción:",
        "1. Sacar turno",
        "2. Cancelar turno",
        "3. Modificar turno",
        "4. Hablar con un asesor (L a V de 9 a 18hs)",
        "Escriba un número..."
    ];

    const [displayedLines, setDisplayedLines] = useState<string[]>([]);
    const [currentLineIndex, setCurrentLineIndex] = useState(0);
    const [currentCharIndex, setCurrentCharIndex] = useState(0);

    useEffect(() => {
        if (currentLineIndex >= lines.length) return;

        const currentLine = lines[currentLineIndex];

        if (currentCharIndex < currentLine.length) {
            const timeout = setTimeout(() => {
                const currentText = currentLine.substring(0, currentCharIndex + 1);
                setDisplayedLines((prev) => {
                    const newLines = [...prev];
                    newLines[currentLineIndex] = currentText;
                    return newLines;
                });
                setCurrentCharIndex((prev) => prev + 1);
            }, 50); // Typing speed
            return () => clearTimeout(timeout);
        } else {
            const timeout = setTimeout(() => {
                setCurrentLineIndex((prev) => prev + 1);
                setCurrentCharIndex(0);
            }, 600); // Pause between lines
            return () => clearTimeout(timeout);
        }
    }, [currentCharIndex, currentLineIndex, lines]);

    return (
        <div className="font-mono text-xs md:text-[13px] text-gray-400/80 bg-[#F9F9F9] p-6 rounded-xl w-full max-w-[320px] mx-auto overflow-hidden border border-gray-100/50 shadow-sm flex flex-col items-start text-left mt-8 leading-relaxed">
            {displayedLines.map((line, i) => (
                <div key={i} className="mb-2 tracking-wide opacity-80">{"> " + line}</div>
            ))}
            {currentLineIndex < lines.length && (
                <motion.div
                    className="w-2.5 h-4 bg-gray-300 mt-1 inline-block"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                />
            )}
        </div>
    );
};

// ─── Interactive Sine Wave (AIDO natural conversation) ────────────
const SineWave: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    // Map scroll progress to path rendering offsets
    const pathLength1 = useTransform(scrollYProgress, [0, 1], [0.3, 1]);
    const pathLength2 = useTransform(scrollYProgress, [0, 1], [0.5, 1.2]);
    const pathLength3 = useTransform(scrollYProgress, [0, 1], [0.2, 0.9]);

    return (
        <div ref={containerRef} className="w-full h-32 md:h-48 flex items-center justify-center relative my-6">
            <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                {/* Glow Filter */}
                <defs>
                    <filter id="glow-blue" x="-20%" y="-20%" width="140%" height="140%">
                        <feGaussianBlur stdDeviation="6" result="blur" />
                        <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                </defs>

                {/* Base wave */}
                <motion.path
                    d="M 0,75 C 50,20 100,130 150,75 C 200,20 250,130 300,75 C 350,20 400,130 450,75 C 500,20 500,75 500,75"
                    fill="transparent"
                    stroke="rgba(74, 108, 247, 0.4)"
                    strokeWidth="3"
                    style={{ pathLength: pathLength1 }}
                />

                {/* Main energetic wave */}
                <motion.path
                    d="M 0,75 C 60,0 90,150 150,75 C 210,0 240,150 300,75 C 360,0 390,150 450,75 C 480,30 500,75 500,75"
                    fill="transparent"
                    stroke="#4A6CF7"
                    strokeWidth="5"
                    strokeLinecap="round"
                    filter="url(#glow-blue)"
                    style={{ pathLength: pathLength2 }}
                />

                {/* Counter wave */}
                <motion.path
                    d="M 0,75 C 40,130 110,20 150,75 C 190,130 260,20 300,75 C 340,130 410,20 450,75 C 470,100 500,75 500,75"
                    fill="transparent"
                    stroke="rgba(0, 200, 255, 0.5)"
                    strokeWidth="2"
                    style={{ pathLength: pathLength3 }}
                />
            </svg>
        </div>
    );
};

// ─── Main Comparison Section ────────────────────────────────────
const Comparison: React.FC = () => {
    const [isHovered, setIsHovered] = useState(false);
    const [isInView, setIsInView] = useState(false);

    // The pushing logic: either hovered or in view.
    // If in view, AIDO pushes Bot (gets 65%). If hovered, the same.
    const aidoActive = isHovered || isInView;

    return (
        <Section bg="transparent">
            <div className="container mx-auto px-6 max-w-6xl">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                        La Evolución
                    </span>
                    <h2 className="text-3xl md:text-5xl font-bold text-navy mb-6">
                        El contraste es <span className="text-blue-primary">masivo.</span>
                    </h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Despídete de los menús rígidos. Dale la bienvenida a una inteligencia que realmente entiende y resuelve en el acto.
                    </p>
                </div>

                {/* ── Split View Layout ── */}
                <motion.div
                    className="flex flex-col md:flex-row gap-6 items-stretch h-auto min-h-[500px]"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    onViewportEnter={() => setIsInView(true)}
                    onViewportLeave={() => setIsInView(false)}
                    viewport={{ margin: "-150px" }}
                >
                    {/* Bot Tradicional Card */}
                    <motion.div
                        className="bg-[#FAFAFA] rounded-[32px] p-8 md:p-12 border border-gray-100 flex flex-col justify-between overflow-hidden relative shadow-sm"
                        animate={{
                            width: aidoActive ? "35%" : "50%",
                            opacity: aidoActive ? 0.7 : 1,
                        }}
                        initial={{ width: "50%" }}
                        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
                        style={{ filter: "grayscale(100%)" }}
                    >
                        <div className="relative z-10 text-center md:text-left">
                            <h3 className="text-3xl font-bold text-gray-400 tracking-tight">Bot Tradicional</h3>
                            <p className="text-gray-400/70 mt-3 text-base font-medium">Rígido. Frustrante. Lento.</p>
                        </div>

                        <div className="flex-1 flex items-center justify-center w-full relative z-10">
                            <TypingTerminal />
                        </div>
                    </motion.div>

                    {/* AIDO Card */}
                    <motion.div
                        className="bg-navy rounded-3xl p-8 md:p-10 border border-blue-900 shadow-2xl flex flex-col justify-between relative overflow-hidden"
                        animate={{
                            width: aidoActive ? "65%" : "50%"
                        }}
                        initial={{ width: "50%" }}
                        transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.1 }}
                    >
                        {/* Gradient Glow Background */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-blue-primary/20 blur-[100px] pointer-events-none" />

                        <div className="relative z-10 text-center md:text-left">
                            <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tight flex items-center justify-center md:justify-start gap-3">
                                AIDO
                                <motion.span
                                    className="px-3 py-1 bg-blue-primary/20 border border-blue-500/30 rounded-full text-[10px] uppercase tracking-widest text-blue-200"
                                    animate={{
                                        boxShadow: aidoActive ? "0 0 15px rgba(74, 108, 247, 0.5)" : "0 0 0px rgba(74, 108, 247, 0)",
                                        borderColor: aidoActive ? "rgba(74, 108, 247, 0.8)" : "rgba(74, 108, 247, 0.3)"
                                    }}
                                >
                                    Generación 2
                                </motion.span>
                            </h3>
                            <p className="text-blue-200 mt-2 text-base leading-relaxed">Fluido. Inteligente. Empático.</p>
                        </div>

                        {/* Interactive Sound Wave Area */}
                        <div className="flex-1 w-full relative z-10 flex items-center">
                            <SineWave />
                        </div>

                        {/* Floating Labels */}
                        <div className="relative z-10 flex flex-wrap gap-3 mt-auto justify-center md:justify-start">
                            {['Sin menús', 'IA Conversacional', 'Contexto Natural'].map((label, idx) => (
                                <motion.div
                                    key={label}
                                    className="px-4 py-2 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-blue-100 text-sm font-medium shadow-lg"
                                    animate={{
                                        y: aidoActive ? [0, -8, 0] : 0,
                                        boxShadow: aidoActive ? "0 10px 25px -5px rgba(74, 108, 247, 0.4)" : "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                                        borderColor: aidoActive ? "rgba(74, 108, 247, 0.4)" : "rgba(255, 255, 255, 0.1)"
                                    }}
                                    transition={{
                                        y: {
                                            duration: 2.5,
                                            repeat: Infinity,
                                            ease: "easeInOut",
                                            delay: idx * 0.2
                                        },
                                        boxShadow: { duration: 0.5 },
                                        borderColor: { duration: 0.5 }
                                    }}
                                >
                                    {label}
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </Section>
    );
};

export default Comparison;
