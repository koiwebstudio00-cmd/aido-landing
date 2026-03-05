import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar, Users, CheckCircle } from 'lucide-react';

import Section from '../layout/Section';
import FadeIn from '../ui/FadeIn';

// ─── Data ───────────────────────────────────────────────────────
interface CalendarEvent {
    id: number;
    type: 'aido' | 'manual';
    patient: string;
    time: string;
    status: string;
}

const calendarEvents: CalendarEvent[] = [
    { id: 1, type: 'aido', patient: 'María López', time: '09:00', status: 'Confirmado' },
    { id: 2, type: 'manual', patient: 'Carlos Ruiz', time: '09:30', status: 'Confirmado' },
    { id: 3, type: 'aido', patient: 'Ana García', time: '10:00', status: 'Confirmado' },
    { id: 4, type: 'aido', patient: 'Luis Fernández', time: '10:30', status: 'Pendiente' },
    { id: 5, type: 'manual', patient: 'Sofía Méndez', time: '11:00', status: 'Confirmado' },
];

// ─── Sub-components ─────────────────────────────────────────────
const DashboardHeader: React.FC = () => (
    <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100/50">
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="text-[11px] font-mono text-gray-500 uppercase tracking-[0.2em] relative z-10">
            Panel de Gestión AIDO
        </div>
        <div className="flex items-center gap-1.5 bg-green-50 px-2 py-1 rounded-full border border-green-100">
            <motion.div
                className="w-2 h-2 rounded-full bg-green-500"
                animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="text-[10px] text-green-600 font-bold">En línea</span>
        </div>
    </div>
);

const CalendarRow: React.FC<{ event: CalendarEvent; index: number }> = ({ event, index }) => {
    const isAido = event.type === 'aido';

    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                type: 'spring',
                stiffness: 250,
                damping: 20,
                mass: 1,
                delay: 0.1 + index * 0.15 // Staggered spring
            }}
            className={[
                'flex items-center gap-3.5 p-3.5 rounded-xl relative z-10',
                'bg-white/60 backdrop-blur-md border border-white/40 shadow-sm',
                'hover:bg-white/80 transition-colors duration-300',
            ].join(' ')}
        >
            {/* Avatar */}
            <div
                className={[
                    'w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    isAido
                        ? 'bg-blue-primary/10 text-blue-600 border border-blue-200'
                        : 'bg-gray-50 border border-gray-200 text-gray-500',
                ].join(' ')}
            >
                {isAido ? 'IA' : <Users className="w-4 h-4" />}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className={[
                    'text-sm font-semibold truncate',
                    isAido ? 'text-navy' : 'text-gray-700',
                ].join(' ')}>
                    {event.patient}
                </p>
                <p className="text-[11px] font-medium text-gray-500 mt-0.5">
                    {isAido ? (
                        <span className="text-blue-500 flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block" /> Agendado por AIDO
                        </span>
                    ) : 'Carga manual'}
                </p>
            </div>

            {/* Time */}
            <div className="text-xs text-gray-500 font-mono shrink-0 tabular-nums font-semibold">
                {event.time}
            </div>

            {/* Status dot */}
            <div
                className={[
                    'px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0',
                    event.status === 'Confirmado'
                        ? 'bg-green-100 text-green-700 border border-green-200'
                        : 'bg-amber-100 text-amber-700 border border-amber-200',
                ].join(' ')}
            >
                {event.status}
            </div>
        </motion.div>
    );
};

// ─── Main Component ─────────────────────────────────────────────
const PlatformPreview: React.FC = () => {
    const listRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({ target: listRef, offset: ["start end", "end start"] });

    // Rotating backgrounds based on scroll
    const rotate1 = useTransform(scrollYProgress, [0, 1], [0, 180]);
    const rotate2 = useTransform(scrollYProgress, [0, 1], [0, -180]);

    // Parallax mouse effect for 3D shadow and tilt
    const [mousePos, setMousePos] = React.useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        // Calculate position relative to center of element (-1 to 1)
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        setMousePos({ x, y });
    };

    const handleMouseLeave = () => {
        setMousePos({ x: 0, y: 0 });
    };

    return (
        <Section bg="transparent" className="relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* ── Text Column ── */}
                    <FadeIn direction="left">
                        <div ref={listRef}>
                            <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                                Plataforma
                            </span>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-navy leading-tight">
                                Sinergia perfecta:{' '}
                                <span className="text-blue-primary">IA + Equipo Humano</span>
                            </h2>
                            <p className="text-lg text-gray-500 mb-10 leading-relaxed">
                                AIDO no viene solo. Incluye un{' '}
                                <strong className="text-navy font-semibold">
                                    sistema de gestión completo
                                </strong>{' '}
                                donde conviven tu empleado digital y tus empleados físicos.
                            </p>

                            <ul className="space-y-8">
                                <li className="flex gap-5 group">
                                    <div className="relative shrink-0 w-14 h-14 flex items-center justify-center">
                                        <motion.div
                                            className="absolute inset-0 bg-blue-100 rounded-full border border-blue-200 border-dashed"
                                            style={{ rotate: rotate1 }}
                                        />
                                        <div className="relative bg-white rounded-xl shadow-sm border border-blue-50 p-2 text-blue-primary z-10 group-hover:scale-110 transition-transform duration-300">
                                            <Calendar className="w-5 h-5" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-navy text-lg mb-1">
                                            Calendario Unificado
                                        </h4>
                                        <p className="text-gray-500 leading-relaxed">
                                            AIDO carga los turnos automáticos y tu secretaria (o vos)
                                            cargan los manuales. Todo sincronizado en el mismo lugar.
                                        </p>
                                    </div>
                                </li>
                                <li className="flex gap-5 group">
                                    <div className="relative shrink-0 w-14 h-14 flex items-center justify-center">
                                        <motion.div
                                            className="absolute inset-0 bg-purple-100 rounded-full border border-purple-200 border-dashed"
                                            style={{ rotate: rotate2 }}
                                        />
                                        <div className="relative bg-white rounded-xl shadow-sm border border-purple-50 p-2 text-purple-600 z-10 group-hover:scale-110 transition-transform duration-300">
                                            <Users className="w-5 h-5" />
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-navy text-lg mb-1">
                                            Perfiles Personalizados
                                        </h4>
                                        <p className="text-gray-500 leading-relaxed">
                                            Accesos diferenciados para médicos y recepcionistas. Cada
                                            uno ve y gestiona lo que necesita.
                                        </p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </FadeIn>

                    {/* ── Dashboard Mockup Column ── */}
                    <FadeIn delay={0.2} direction="right">
                        <div
                            className="relative perspective-[1000px] w-full max-w-[550px] mx-auto py-10"
                            onMouseMove={handleMouseMove}
                            onMouseLeave={handleMouseLeave}
                        >
                            {/* Ambient background colors for the glass layer to reflect */}
                            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-primary/30 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob pointer-events-none" />
                            <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-400/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000 pointer-events-none" />

                            <motion.div
                                className={[
                                    'relative rounded-2xl p-6 md:p-8',
                                    'bg-white/40 backdrop-blur-xl border border-white/60',
                                    // Deep 3D Shadow
                                    'shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1),_inset_0_1px_0_rgba(255,255,255,1)]',
                                ].join(' ')}
                                animate={{
                                    rotateX: mousePos.y * -5,
                                    rotateY: mousePos.x * 5,
                                    boxShadow: `${mousePos.x * -20}px ${mousePos.y * -20 + 30}px 50px -15px rgba(0,0,0,0.15), inset 0 1px 0 rgba(255,255,255,1)`
                                }}
                                transition={{ type: "spring", stiffness: 150, damping: 20 }}
                                style={{ transformStyle: "preserve-3d" }}
                            >
                                <DashboardHeader />

                                {/* Calendar rows */}
                                <div className="space-y-3 relative z-10">
                                    {calendarEvents.map((event, idx) => (
                                        <CalendarRow key={event.id} event={event} index={idx} />
                                    ))}
                                </div>

                                {/* Sync Indicator */}
                                <motion.div
                                    className={[
                                        'absolute -bottom-5 right-6',
                                        'bg-white backdrop-blur-md border border-gray-100',
                                        'px-4 py-2 rounded-full',
                                        'flex items-center gap-2',
                                        'shadow-lg',
                                        'transform-gpu'
                                    ].join(' ')}
                                    // Make it float above the mockup
                                    style={{ transform: "translateZ(30px)" }}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="relative flex h-3 w-3">
                                        <motion.span
                                            className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
                                        />
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                                    </div>
                                    <span className="text-sm font-bold text-gray-700">Completamente sincronizado</span>
                                </motion.div>
                            </motion.div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </Section>
    );
};

export default PlatformPreview;
