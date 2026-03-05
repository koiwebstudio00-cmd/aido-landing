import React, { useRef } from 'react';
import {
    motion,
    useInView,
} from 'motion/react';
import {
    MessageCircle,
    Clock,
    CalendarCheck,
    Bell,
} from 'lucide-react';

import Section from '../layout/Section';

// ─── Feature Data ───────────────────────────────────────────────
interface Feature {
    icon: React.FC<{ className?: string }>;
    title: string;
    desc: string;
    color: string;      // accent bg
    textColor: string;   // accent text
    indicatorColor: string; // active side border color
}

const features: Feature[] = [
    {
        icon: MessageCircle,
        title: 'Conectado a tu WhatsApp',
        desc: 'Tus pacientes escriben como siempre. AIDO responde por vos, con lenguaje natural.',
        color: 'bg-green-50',
        textColor: 'text-green-600',
        indicatorColor: 'bg-green-600',
    },
    {
        icon: Clock,
        title: 'Disponible 24/7',
        desc: 'De madrugada, fines de semana, feriados. No importa cuándo escriban.',
        color: 'bg-blue-50',
        textColor: 'text-blue-primary',
        indicatorColor: 'bg-blue-primary',
    },
    {
        icon: CalendarCheck,
        title: 'Agenda automática',
        desc: 'Crea, modifica y cancela turnos al instante, integrado a tu agenda.',
        color: 'bg-violet-50',
        textColor: 'text-violet-500',
        indicatorColor: 'bg-violet-500',
    },
    {
        icon: Bell,
        title: 'Recordatorios inteligentes',
        desc: 'Envía recordatorios automáticos. Menos ausencias, más facturación.',
        color: 'bg-amber-50',
        textColor: 'text-amber-500',
        indicatorColor: 'bg-amber-500',
    },
];

// ─── Chat Bubbles for Phone Mockup ──────────────────────────────
const chatMessages = [
    { from: 'user', text: 'Hola, quiero sacar turno para el lunes' },
    { from: 'aido', text: '¡Hola! Tengo disponible lunes 10:00 y 15:30. ¿Cuál preferís?' },
    { from: 'user', text: 'A las 10 porfa' },
    { from: 'aido', text: '¡Listo! Turno confirmado para lunes 10:00. Te mando un recordatorio el domingo 😊' },
];

// ─── Phone Mockup ───────────────────────────────────────────────
const PhoneMockup: React.FC = () => (
    <div className="relative mx-auto w-[280px] md:w-[300px]">
        {/* Phone body */}
        <div className="relative bg-navy rounded-[36px] p-3 shadow-2xl shadow-navy/30">
            {/* Notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-navy rounded-b-2xl z-20" />

            {/* Screen */}
            <div className="bg-[#ECE5DD] rounded-[28px] overflow-hidden">
                {/* Status bar */}
                <div className="bg-[#075E54] px-4 py-3 pt-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">
                        AI
                    </div>
                    <div>
                        <p className="text-white text-sm font-semibold">AIDO</p>
                        <p className="text-green-200 text-[10px]">en línea</p>
                    </div>
                </div>

                {/* Chat area */}
                <div className="p-3 space-y-2 min-h-[320px]">
                    {chatMessages.map((msg, i) => (
                        <motion.div
                            key={i}
                            className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                            initial={{ opacity: 0, y: 15, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: 0.3 + i * 0.4,
                                duration: 0.5,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                        >
                            <div
                                className={[
                                    'max-w-[85%] px-3 py-2 text-[12px] leading-relaxed shadow-sm',
                                    msg.from === 'user'
                                        ? 'bg-[#DCF8C6] rounded-xl rounded-tr-sm text-gray-800'
                                        : 'bg-white rounded-xl rounded-tl-sm text-gray-700',
                                ].join(' ')}
                            >
                                {msg.text}
                                <span className="block text-right text-[9px] text-gray-400 mt-0.5">
                                    {msg.from === 'aido' ? '✓✓' : ''}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Input bar */}
                <div className="bg-[#F0F0F0] px-3 py-2 flex items-center gap-2">
                    <div className="flex-1 bg-white rounded-full px-3 py-1.5 text-[11px] text-gray-400">
                        Escribí un mensaje...
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#075E54] flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        {/* Glow behind phone */}
        <div
            className="absolute -inset-10 rounded-full opacity-30 pointer-events-none -z-10"
            style={{
                background: 'radial-gradient(circle, rgba(74,108,247,0.3) 0%, transparent 70%)',
            }}
        />
    </div>
);

// ─── Feature Card ───────────────────────────────────────────────
const FeatureCard: React.FC<{
    feature: Feature;
    index: number;
    activeIndex: number;
    onHover: (idx: number | null) => void;
}> = ({ feature, index, activeIndex, onHover }) => {
    const Icon = feature.icon;
    const isActive = activeIndex === index;

    return (
        <motion.div
            className="relative rounded-2xl p-6 transition-all duration-500 border overflow-hidden cursor-pointer group"
            onMouseEnter={() => onHover(index)}
            onMouseLeave={() => onHover(null)}
            style={{
                backgroundColor: isActive ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.4)',
                borderColor: isActive ? 'rgba(74,108,247,0.3)' : 'rgba(0,0,0,0.04)',
                opacity: isActive ? 1 : 0.5,
                filter: isActive ? 'blur(0px)' : 'blur(0.5px)',
            }}
            animate={{
                y: isActive ? -6 : 0,
                scale: isActive ? 1.02 : 1,
                boxShadow: isActive ? '0 20px 40px rgba(74,108,247,0.12)' : '0 4px 10px rgba(0,0,0,0.02)',
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            {/* Active indicator dot / elegant side border */}
            <div
                className={[
                    'absolute left-0 top-0 bottom-0 w-1.5 transition-opacity duration-300',
                    feature.indicatorColor,
                    isActive ? 'opacity-100' : 'opacity-0'
                ].join(' ')}
            />

            <div className="flex items-start gap-4">
                <div className={`w-11 h-11 rounded-xl ${feature.color} ${feature.textColor} flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                    <h3 className="font-bold text-navy text-[15px] mb-1">{feature.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
            </div>
        </motion.div>
    );
};

// ─── Component ──────────────────────────────────────────────────
const Features: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(sectionRef, { once: false, margin: '-20% 0px' });

    // Cycle through features every 3 seconds when in view,
    // but if the user hovers, permanently stop the auto-cycle and switch to manual
    const [activeIndex, setActiveIndex] = React.useState(0);
    const [isAutoCycling, setIsAutoCycling] = React.useState(true);
    const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    React.useEffect(() => {
        if (!isInView || !isAutoCycling) return;

        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % features.length);
        }, 4000);

        return () => clearInterval(interval);
    }, [isInView, isAutoCycling]);

    const handleHover = (idx: number | null) => {
        if (idx !== null) {
            setIsAutoCycling(false);
            setActiveIndex(idx);
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        } else {
            // Wait 4 seconds after hover ends to resume auto cycle
            hoverTimeoutRef.current = setTimeout(() => {
                setIsAutoCycling(true);
            }, 4000);
        }
    };

    return (
        <Section bg="transparent">
            <div ref={sectionRef} className="container mx-auto px-6 relative z-10">
                {/* Heading */}
                <motion.div
                    className="max-w-3xl mx-auto text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                    <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                        Tu asistente
                    </span>
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-navy">
                        AIDO es tu asistente{' '}
                        <br className="hidden md:block" />
                        <span className="text-blue-primary">inteligente de turnos</span>
                    </h2>
                </motion.div>

                {/* ── Desktop: Phone center + features sides ── */}
                <div className="hidden md:grid grid-cols-[1fr_auto_1fr] gap-10 items-center max-w-6xl mx-auto">
                    {/* Left features */}
                    <motion.div
                        className="flex flex-col gap-4"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.12 } },
                        }}
                    >
                        {features.slice(0, 2).map((f, i) => (
                            <motion.div
                                key={i}
                                variants={{
                                    hidden: { opacity: 0, x: -30 },
                                    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
                                }}
                            >
                                <FeatureCard feature={f} index={i} activeIndex={activeIndex} onHover={handleHover} />
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Center phone */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <PhoneMockup />
                    </motion.div>

                    {/* Right features */}
                    <motion.div
                        className="flex flex-col gap-4"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
                        }}
                    >
                        {features.slice(2, 4).map((f, i) => (
                            <motion.div
                                key={i + 2}
                                variants={{
                                    hidden: { opacity: 0, x: 30 },
                                    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
                                }}
                            >
                                <FeatureCard feature={f} index={i + 2} activeIndex={activeIndex} onHover={handleHover} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* ── Mobile: Phone top, features below ── */}
                <div className="md:hidden flex flex-col items-center gap-10">
                    <PhoneMockup />

                    <motion.div
                        className="flex flex-col gap-4 w-full"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.1 } },
                        }}
                    >
                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                variants={{
                                    hidden: { opacity: 0, y: 20 },
                                    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
                                }}
                            >
                                <FeatureCard feature={f} index={i} activeIndex={activeIndex} onHover={handleHover} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* ── SVG Connection Lines (desktop only) ── */}
                <svg
                    className="hidden md:block absolute inset-0 w-full h-full pointer-events-none z-0"
                    preserveAspectRatio="none"
                >
                    {/* Left top → center */}
                    <motion.line
                        x1="30%" y1="40%" x2="48%" y2="45%"
                        stroke="rgba(74,108,247,0.12)"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5 }}
                    />
                    {/* Left bottom → center */}
                    <motion.line
                        x1="30%" y1="60%" x2="48%" y2="55%"
                        stroke="rgba(74,108,247,0.12)"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.7 }}
                    />
                    {/* Right top → center */}
                    <motion.line
                        x1="70%" y1="40%" x2="52%" y2="45%"
                        stroke="rgba(74,108,247,0.12)"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.9 }}
                    />
                    {/* Right bottom → center */}
                    <motion.line
                        x1="70%" y1="60%" x2="52%" y2="55%"
                        stroke="rgba(74,108,247,0.12)"
                        strokeWidth="1"
                        strokeDasharray="6 6"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 1.1 }}
                    />
                </svg>
            </div>
        </Section>
    );
};

export default Features;
