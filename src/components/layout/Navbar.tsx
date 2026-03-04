import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Button from '../ui/Button';

// ─── Types ──────────────────────────────────────────────────────
interface NavLink {
    name: string;
    href: string;
}

interface NavbarProps {
    logo: React.ReactNode;
    links?: NavLink[];
    ctaLabel?: string;
    ctaHref?: string;
}

// ─── Magnetic Link Sub-component ────────────────────────────────
// Detects mouse proximity and shifts text toward cursor.
const MagneticLink: React.FC<{
    href: string;
    children: string;
    isActive: boolean;
    onHover: () => void;
    onLeave: () => void;
    isScrolled: boolean;
}> = ({ href, children, isActive, onHover, onLeave, isScrolled }) => {
    const ref = useRef<HTMLAnchorElement>(null);
    const [offset, setOffset] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback(
        (e: React.MouseEvent<HTMLAnchorElement>) => {
            if (!ref.current) return;
            const rect = ref.current.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            // Magnetic pull — capped to ±6px
            const dx = (e.clientX - centerX) * 0.15;
            const dy = (e.clientY - centerY) * 0.15;
            setOffset({
                x: Math.max(-6, Math.min(6, dx)),
                y: Math.max(-6, Math.min(6, dy)),
            });
        },
        []
    );

    const handleMouseLeave = useCallback(() => {
        setOffset({ x: 0, y: 0 });
        onLeave();
    }, [onLeave]);

    return (
        <a
            ref={ref}
            href={href}
            className="relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 cursor-pointer"
            onMouseMove={handleMouseMove}
            onMouseEnter={onHover}
            onMouseLeave={handleMouseLeave}
        >
            {/* layoutId hover indicator — follows active item */}
            {isActive && (
                <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-full bg-navy/[0.06]"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
            )}

            <motion.span
                className={[
                    'relative z-10 block',
                    isScrolled ? 'text-gray-600' : 'text-navy/70',
                    isActive ? (isScrolled ? 'text-navy' : 'text-navy') : '',
                ].join(' ')}
                animate={{ x: offset.x, y: offset.y }}
                transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            >
                {children}
            </motion.span>
        </a>
    );
};

// ─── Full Screen Mobile Overlay ─────────────────────────────────
const overlayVariants = {
    hidden: {
        opacity: 0,
        backdropFilter: 'blur(0px)',
        WebkitBackdropFilter: 'blur(0px)',
    },
    visible: {
        opacity: 1,
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
    },
    exit: {
        opacity: 0,
        backdropFilter: 'blur(0px)',
        WebkitBackdropFilter: 'blur(0px)',
        transition: { duration: 0.3, ease: 'easeIn' },
    },
};

const mobileLinkVariants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: {
            delay: 0.15 + i * 0.08,
            type: 'spring',
            stiffness: 200,
            damping: 22,
        },
    }),
    exit: { opacity: 0, y: -20, transition: { duration: 0.15 } },
};

// ─── Main Navbar Component ──────────────────────────────────────
const Navbar: React.FC<NavbarProps> = ({
    logo,
    links = [],
    ctaLabel = 'Conocé AIDO',
    ctaHref = '#',
}) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [hoveredLink, setHoveredLink] = useState<string | null>(null);

    // ── Scroll listener ──
    const handleScroll = useCallback(() => {
        setIsScrolled(window.scrollY > 20);
    }, []);

    useEffect(() => {
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, [handleScroll]);

    // ── Auto-close mobile menu on resize ──
    useEffect(() => {
        const onResize = () => {
            if (window.innerWidth >= 768) setIsMobileOpen(false);
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    // ── Lock body scroll when mobile overlay is open ──
    useEffect(() => {
        if (isMobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isMobileOpen]);

    return (
        <>
            {/* ═══════════════════════════════════════════════════════════
          FLOATING ISLAND (Desktop)
          ═══════════════════════════════════════════════════════════ */}
            <motion.nav
                className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.1 }}
            >
                <motion.div
                    className={[
                        'pointer-events-auto mt-4 flex items-center gap-2',
                        'rounded-full px-3 py-2',
                        'transition-all duration-500 ease-out',
                        isScrolled
                            ? [
                                'bg-white/75 backdrop-blur-2xl',
                                'shadow-[0_2px_12px_rgba(0,0,0,0.06),0_0_0_1px_rgba(255,255,255,0.5)]',
                                'border border-white/40',
                            ].join(' ')
                            : [
                                'bg-white/40 backdrop-blur-lg',
                                'shadow-[0_2px_8px_rgba(0,0,0,0.03)]',
                                'border border-white/30',
                            ].join(' '),
                    ].join(' ')}
                    layout
                    transition={{ layout: { type: 'spring', stiffness: 300, damping: 30 } }}
                >
                    {/* Logo */}
                    <div className="pl-2 pr-3">{logo}</div>

                    {/* Desktop links */}
                    <div className="hidden md:flex items-center gap-0.5">
                        {links.map((link) => (
                            <MagneticLink
                                key={link.name}
                                href={link.href}
                                isActive={hoveredLink === link.name}
                                onHover={() => setHoveredLink(link.name)}
                                onLeave={() => setHoveredLink(null)}
                                isScrolled={isScrolled}
                            >
                                {link.name}
                            </MagneticLink>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:block pl-2">
                        <Button variant="primary" size="sm" href={ctaHref}>
                            {ctaLabel}
                        </Button>
                    </div>

                    {/* Mobile toggle */}
                    <motion.button
                        className="md:hidden p-2.5 rounded-full text-navy hover:bg-navy/5 transition-colors"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                        whileTap={{ scale: 0.9 }}
                        aria-label={isMobileOpen ? 'Cerrar menú' : 'Abrir menú'}
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            {isMobileOpen ? (
                                <motion.div
                                    key="close"
                                    initial={{ rotate: -90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: 90, opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <X className="w-5 h-5" />
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="menu"
                                    initial={{ rotate: 90, opacity: 0 }}
                                    animate={{ rotate: 0, opacity: 1 }}
                                    exit={{ rotate: -90, opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                >
                                    <Menu className="w-5 h-5" />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.button>
                </motion.div>
            </motion.nav>

            {/* ═══════════════════════════════════════════════════════════
          FULL SCREEN MOBILE OVERLAY
          ═══════════════════════════════════════════════════════════ */}
            <AnimatePresence>
                {isMobileOpen && (
                    <motion.div
                        className="fixed inset-0 z-40 bg-white/80 flex flex-col items-center justify-center"
                        variants={overlayVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                    >
                        <nav className="flex flex-col items-center gap-3">
                            {links.map((link, idx) => (
                                <motion.a
                                    key={link.name}
                                    href={link.href}
                                    onClick={() => setIsMobileOpen(false)}
                                    custom={idx}
                                    variants={mobileLinkVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                    className="text-3xl md:text-4xl font-bold text-navy py-3 px-6 rounded-2xl hover:bg-blue-primary/5 transition-colors"
                                >
                                    {link.name}
                                </motion.a>
                            ))}

                            {/* Mobile CTA */}
                            <motion.div
                                custom={links.length}
                                variants={mobileLinkVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="mt-6"
                            >
                                <Button
                                    variant="primary"
                                    size="lg"
                                    href={ctaHref}
                                    className="px-10"
                                >
                                    {ctaLabel}
                                </Button>
                            </motion.div>
                        </nav>

                        {/* Bottom decoration */}
                        <motion.span
                            className="absolute bottom-10 text-xs text-navy/20 uppercase tracking-[0.3em]"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            AIDO
                        </motion.span>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
