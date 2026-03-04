import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Users, CheckCircle2 } from 'lucide-react';

import Section from '../layout/Section';
import FadeIn from '../ui/FadeIn';

// ─── Calendar Event Data ────────────────────────────────────────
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

// ─── Stagger Variants for Calendar Rows ─────────────────────────
const containerVariants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.3,
        },
    },
};

const rowVariants = {
    hidden: {
        opacity: 0,
        x: -30,
        scale: 0.96,
    },
    visible: {
        opacity: 1,
        x: 0,
        scale: 1,
        transition: {
            type: 'spring',
            stiffness: 280,
            damping: 22,
        },
    },
};

// ─── Sub-components ─────────────────────────────────────────────
const DashboardHeader: React.FC = () => (
    <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
        </div>
        <div className="text-[11px] font-mono text-gray-400 uppercase tracking-[0.2em]">
            Panel de Gestión AIDO
        </div>
        <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-600 font-semibold">En línea</span>
        </div>
    </div>
);

const CalendarRow: React.FC<{ event: CalendarEvent }> = ({ event }) => {
    const isAido = event.type === 'aido';

    return (
        <motion.div
            variants={rowVariants}
            className={[
                'flex items-center gap-3.5 p-3.5 rounded-xl',
                'transition-all duration-200',
                'hover:scale-[1.01]',
                isAido
                    ? 'bg-blue-50/80 border border-blue-100/80 hover:bg-blue-50'
                    : 'bg-gray-50/80 border border-gray-100 hover:bg-gray-50',
            ].join(' ')}
        >
            {/* Avatar */}
            <div
                className={[
                    'w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
                    isAido
                        ? 'bg-blue-primary text-white shadow-md shadow-blue-primary/20'
                        : 'bg-white border border-gray-200 text-purple-600 shadow-sm',
                ].join(' ')}
            >
                {isAido ? 'IA' : <Users className="w-4.5 h-4.5" />}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className={[
                    'text-sm font-semibold truncate',
                    isAido ? 'text-navy' : 'text-gray-700',
                ].join(' ')}>
                    {event.patient}
                </p>
                <p className={[
                    'text-xs font-medium',
                    isAido ? 'text-blue-500' : 'text-gray-400',
                ].join(' ')}>
                    {isAido ? 'Agendado por AIDO' : 'Carga manual'}
                </p>
            </div>

            {/* Time */}
            <div className="text-xs text-gray-400 font-mono shrink-0 tabular-nums">
                {event.time}
            </div>

            {/* Status dot */}
            <div
                className={[
                    'px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0',
                    event.status === 'Confirmado'
                        ? 'bg-green-100/80 text-green-700'
                        : 'bg-amber-100/80 text-amber-700',
                ].join(' ')}
            >
                {event.status}
            </div>
        </motion.div>
    );
};

// ─── Main Component ─────────────────────────────────────────────
const SystemPreview: React.FC = () => {
    return (
        <Section bg="white" className="relative overflow-hidden">
            {/* Decorative blob */}
            <div className="pointer-events-none absolute bottom-0 left-0 w-full h-full z-0 overflow-hidden">
                <div className="absolute -bottom-10 -left-10 w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] border border-blue-200/15 rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* ── Text Column ── */}
                    <FadeIn direction="left">
                        <div>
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

                            <ul className="space-y-7">
                                <li className="flex gap-4">
                                    <div className="bg-blue-50 p-3 rounded-2xl text-blue-primary h-fit shrink-0">
                                        <Calendar className="w-6 h-6" />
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
                                <li className="flex gap-4">
                                    <div className="bg-purple-50 p-3 rounded-2xl text-purple-500 h-fit shrink-0">
                                        <Users className="w-6 h-6" />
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
                        <div className="relative">
                            {/* Ambient glow behind the dashboard */}
                            <div className="absolute -inset-4 bg-gradient-to-br from-blue-100/40 via-transparent to-purple-100/30 rounded-[32px] blur-2xl pointer-events-none" />

                            <motion.div
                                className={[
                                    'relative bg-white rounded-2xl overflow-hidden',
                                    'shadow-[0_16px_64px_rgba(0,0,0,0.08)]',
                                    'border border-gray-100/80',
                                    'p-6',
                                ].join(' ')}
                                initial={{ rotate: 1 }}
                                whileHover={{ rotate: 0 }}
                                transition={{ duration: 0.5, ease: 'easeOut' }}
                            >
                                <DashboardHeader />

                                {/* Calendar rows — cascading entrance */}
                                <motion.div
                                    className="space-y-3"
                                    variants={containerVariants}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, margin: '-60px' }}
                                >
                                    {calendarEvents.map((event) => (
                                        <CalendarRow key={event.id} event={event} />
                                    ))}
                                </motion.div>

                                {/* Floating sync badge */}
                                <motion.div
                                    className={[
                                        'absolute bottom-4 right-4',
                                        'bg-green-50 text-green-700',
                                        'pl-2.5 pr-3 py-1.5 rounded-full',
                                        'text-xs font-bold',
                                        'flex items-center gap-1.5',
                                        'shadow-sm border border-green-100',
                                    ].join(' ')}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 1.2, type: 'spring', stiffness: 300, damping: 20 }}
                                >
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Sincronizado
                                </motion.div>
                            </motion.div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </Section>
    );
};

export default SystemPreview;

/*
 * ─── MIGRATION NOTES ────────────────────────────────────────────
 *
 * When integrating into App.tsx, remove the following:
 *
 * 1. The "NEW SECTION: SISTEMA DE GESTIÓN" block (lines ~491–571 in original):
 *    <Section className="relative overflow-hidden"> ... </Section>
 *
 * 2. All inline mock dashboard markup (traffic-light dots, calendar rows,
 *    floating badge, etc.) is now encapsulated here.
 *
 * 3. Replace with:
 *    import SystemPreview from './components/sections/SystemPreview';
 *    <SystemPreview />
 *
 * 4. Clean up from App.tsx imports:
 *    - Users (if unused elsewhere)
 *    - DecorativeArcBottomLeft (if no remaining users)
 * ────────────────────────────────────────────────────────────────
 */
