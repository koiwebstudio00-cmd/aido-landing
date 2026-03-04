import React from 'react';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

// ─── Types ──────────────────────────────────────────────────────
interface FooterLink {
    name: string;
    href: string;
}

interface FooterProps {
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
    return (
        <footer className="relative bg-[#FAFAFA] border-t border-gray-100">
            {/* ─ Subtle gradient overlay ─ */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/60 pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                {/* ─ Main row ─ */}
                <div className="py-14 flex flex-col md:flex-row justify-between items-center gap-10">
                    {/* Logo + tagline */}
                    <div className="flex flex-col items-center md:items-start gap-3">
                        {logo}
                        <p className="text-sm text-gray-400 max-w-xs text-center md:text-left">
                            Tu asistente inteligente de turnos. Disponible 24/7.
                        </p>
                    </div>

                    {/* Nav links */}
                    <div className="flex flex-wrap justify-center gap-x-8 gap-y-3">
                        {links.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-sm text-gray-500 hover:text-blue-primary transition-colors duration-200"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* CTA */}
                    {ctaHref && (
                        <Button
                            variant="outline"
                            size="sm"
                            href={ctaHref}
                            icon={<ArrowRight className="w-4 h-4" />}
                        >
                            Hablemos
                        </Button>
                    )}
                </div>

                {/* ─ Bottom bar ─ */}
                <div className="border-t border-gray-100 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-400">
                        © {year} AIDO. Todos los derechos reservados.
                    </p>
                    <div className="flex gap-6">
                        <a href="#" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
                            Privacidad
                        </a>
                        <a href="#" className="text-xs text-gray-400 hover:text-gray-600 transition-colors">
                            Términos
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
