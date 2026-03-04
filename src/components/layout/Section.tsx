import React from 'react';

// ─── Types ──────────────────────────────────────────────────────
type SectionBg =
    | 'white'
    | 'gradient-blue'
    | 'gradient-hero'
    | 'gradient-dark'
    | 'transparent';

interface SectionProps {
    children: React.ReactNode;
    id?: string;
    bg?: SectionBg;
    className?: string;
    /** Extra vertical padding override */
    compact?: boolean;
}

// ─── Background Map ─────────────────────────────────────────────
const bgStyles: Record<SectionBg, string> = {
    white: 'bg-white',
    'gradient-blue': 'bg-gradient-to-b from-[#F0F7FF] to-[#E6F0FF]',
    'gradient-hero': 'bg-gradient-to-b from-[#E0F2FF] via-[#F5F5F2] to-[#FFFFFF]',
    'gradient-dark': 'bg-gradient-to-br from-[#0D1B4B] to-[#4A6CF7]',
    transparent: 'bg-transparent',
};

// ─── Component ──────────────────────────────────────────────────
const Section: React.FC<SectionProps> = ({
    children,
    id = '',
    bg = 'white',
    className = '',
    compact = false,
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
            {children}
        </section>
    );
};

export default Section;
