import React from 'react';
import { motion } from 'motion/react';

// ─── Types ──────────────────────────────────────────────────────
type CardVariant = 'glass' | 'solid' | 'elevated' | 'accent';

interface CardProps {
    variant?: CardVariant;
    children: React.ReactNode;
    className?: string;
    /** Disables the subtle hover lift animation */
    noHover?: boolean;
    /** Renders as a clickable element */
    onClick?: () => void;
}

// ─── Variant Styles ─────────────────────────────────────────────
const variantStyles: Record<CardVariant, string> = {
    // Default: frosted glass — translucent white, fine border, expansive shadow
    glass: [
        'bg-white/70 backdrop-blur-xl',
        'border border-white/60',
        'shadow-[0_8px_40px_rgba(0,0,0,0.04)]',
    ].join(' '),

    // Fully opaque white with subtle depth
    solid: [
        'bg-white',
        'border border-gray-100',
        'shadow-[0_8px_32px_rgba(0,0,0,0.06)]',
    ].join(' '),

    // Elevated: stronger shadow for prominent cards
    elevated: [
        'bg-white/80 backdrop-blur-lg',
        'border border-white/50',
        'shadow-[0_12px_48px_rgba(0,0,0,0.08)]',
    ].join(' '),

    // Accent: blue primary background for highlighted cards
    accent: [
        'bg-blue-primary text-white',
        'border border-white/20',
        'shadow-xl shadow-blue-primary/20',
    ].join(' '),
};

// ─── Component ──────────────────────────────────────────────────
const Card: React.FC<CardProps> = ({
    variant = 'glass',
    children,
    className = '',
    noHover = false,
    onClick,
}) => {
    const classes = [
        'rounded-[20px] p-8',
        'transition-all duration-300 ease-out',
        variantStyles[variant],
        className,
    ].join(' ');

    return (
        <motion.div
            className={classes}
            onClick={onClick}
            role={onClick ? 'button' : undefined}
            tabIndex={onClick ? 0 : undefined}
            whileHover={
                noHover
                    ? undefined
                    : {
                        y: -4,
                        boxShadow:
                            variant === 'accent'
                                ? '0 16px 56px rgba(74,108,247,0.3)'
                                : '0 16px 56px rgba(0,0,0,0.1)',
                    }
            }
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        >
            {children}
        </motion.div>
    );
};

export default Card;
