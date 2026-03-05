import React from 'react';
import { AnimatedGrid } from '../ui/BackgroundEffects';

// ─── Types ──────────────────────────────────────────────────────
type SectionBg =
    | 'white'
    | 'gradient-blue'
    | 'gradient-hero'
    | 'gradient-dark'
    | 'transparent'
    | 'blue-primary'
    | 'slate-50';

interface SectionProps {
    children: React.ReactNode;
    id?: string;
    bg?: SectionBg;
    className?: string;
    /** Extra vertical padding override */
    compact?: boolean;
    bgEffect?: 'none' | 'grid' | 'glow';
}

// ─── Background Map ─────────────────────────────────────────────
const bgStyles: Record<SectionBg, string> = {
    white: 'bg-white',
    'gradient-blue': 'bg-gradient-to-b from-[#F0F7FF] to-[#E6F0FF]',
    'gradient-hero': 'bg-gradient-to-b from-[#E0F2FF] via-[#F5F5F2] to-[#FFFFFF]',
    'gradient-dark': 'bg-gradient-to-br from-[#0D1B4B] to-[#4A6CF7]',
    transparent: 'bg-transparent',
    'blue-primary': 'bg-blue-primary',
    'slate-50': 'bg-slate-50',
};

// ─── Component ──────────────────────────────────────────────────
const Section: React.FC<SectionProps> = ({
    children,
    id = '',
    bg = 'transparent',
    className = '',
    compact = false,
    bgEffect = 'none',
}) => {
    const padding = compact ? 'py-12 md:py-20' : 'py-20 md:py-32';

    return (
        <section
            id={id}
            className={[
                'relative overflow-clip',
                padding,
                bgStyles[bg],
                className,
            ].join(' ')}
        >
            {/* Conditional Effects */}
            {bgEffect === 'grid' && <AnimatedGrid />}
            {/* 'glow' could be implemented later via Section static glows if needed */}

            {/* Content Wrapper */}
            <div className="relative z-10 w-full">
                {children}
            </div>
        </section>
    );
};

export default Section;
