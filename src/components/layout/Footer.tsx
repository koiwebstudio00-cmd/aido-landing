import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

// ─── Types ──────────────────────────────────────────────────────
export interface FooterLink {
    name: string;
    href: string;
}

export interface FooterProps {
    /** Brand logo element */
    logo: React.ReactNode;
    /** Navigation links */
    links?: FooterLink[];
    /** WhatsApp or contact URL */
    ctaHref?: string;
    /** Copyright year override */
    year?: number;
}

// ─── Component ──────────────────────────────────────────────────
const Footer: React.FC<FooterProps> = ({
    logo,
    links = [],
    ctaHref,
    year = new Date().getFullYear(),
}) => {
    // Split links into two columns for better structure if there are many
    const midPoint = Math.ceil(links.length / 2);
    const col1 = links.slice(0, midPoint);
    const col2 = links.slice(midPoint);

    return (
        <footer className="relative bg-[#050814] text-white overflow-hidden border-t border-white/5">
            {/* ─ Subtle Background glows ─ */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-900/50 to-transparent" />
            <div className="absolute -bottom-[20vh] left-1/2 -translate-x-1/2 w-[100vw] h-[50vh] bg-blue-900/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-6 pt-20 pb-10 relative z-10 w-full max-w-6xl">
                {/* ─ Main row ─ */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 mb-16">

                    {/* Brand Column */}
                    <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start gap-6">
                        <div className="scale-110 origin-left brightness-0 invert opacity-90">
                            {logo}
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-[280px]">
                            Tu asistente inteligente de turnos. Construido para hacer que tu clínica sea más eficiente, profesional y esté disponible 24/7.
                        </p>
                    </div>

                    {/* Links Columns */}
                    <div className="md:col-span-7 lg:col-span-8 flex flex-col sm:flex-row justify-between gap-10 sm:gap-16 lg:justify-end">

                        {col1.length > 0 && (
                            <div className="flex flex-col gap-4">
                                <h4 className="text-white font-bold tracking-wider text-sm uppercase mb-2">Navegación</h4>
                                {col1.map((link) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        whileHover={{ x: 5, color: '#60A5FA' }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                        className="text-gray-400 text-sm w-max transition-colors"
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>
                        )}

                        {col2.length > 0 && (
                            <div className="flex flex-col gap-4">
                                <h4 className="text-white font-bold tracking-wider text-sm uppercase mb-2">Legal</h4>
                                {col2.map((link) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        whileHover={{ x: 5, color: '#60A5FA' }}
                                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                        className="text-gray-400 text-sm w-max transition-colors"
                                    >
                                        {link.name}
                                    </motion.a>
                                ))}
                            </div>
                        )}

                        {/* Contact Column */}
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white font-bold tracking-wider text-sm uppercase mb-2">Contacto</h4>
                            <p className="text-sm text-gray-400 mb-2">
                                ¿Tenés consultas? Hablá con nosotros directamente.
                            </p>
                            {ctaHref && (
                                <motion.a
                                    href={ctaHref}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-max inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 transition-colors text-sm font-semibold"
                                >
                                    Hablemos <ArrowRight className="w-4 h-4" />
                                </motion.a>
                            )}
                        </div>

                    </div>
                </div>

                {/* ─ Bottom bar ─ */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-500">
                        © {year} AIDO. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6">
                        <motion.a
                            whileHover={{ color: '#E5E7EB' }}
                            href="#"
                            className="text-sm text-gray-500 transition-colors"
                        >
                            Privacidad
                        </motion.a>
                        <motion.a
                            whileHover={{ color: '#E5E7EB' }}
                            href="#"
                            className="text-sm text-gray-500 transition-colors"
                        >
                            Términos y Condiciones
                        </motion.a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
