import React from 'react';
import { motion } from 'motion/react';

// ─── Types ──────────────────────────────────────────────────────
type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'white';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  children: React.ReactNode;
}

// ─── Variant Styles ─────────────────────────────────────────────
const variantStyles: Record<ButtonVariant, string> = {
  primary: [
    'bg-blue-primary text-white',
    'border border-white/20',
    'shadow-lg shadow-blue-primary/25',
    'hover:shadow-xl hover:shadow-blue-primary/30',
    'hover:brightness-110',
    // Glassmorphic inner glow on hover
    'after:absolute after:inset-0 after:rounded-full',
    'after:bg-gradient-to-b after:from-white/15 after:to-transparent',
    'after:opacity-0 hover:after:opacity-100',
    'after:transition-opacity after:duration-300',
  ].join(' '),

  outline: [
    'bg-white/5 text-blue-primary',
    'border border-blue-primary/40',
    'backdrop-blur-sm',
    'hover:bg-blue-primary/5',
    'hover:border-blue-primary/70',
    'hover:shadow-[inset_0_0_20px_rgba(74,108,247,0.08)]',
  ].join(' '),

  ghost: [
    'bg-transparent text-navy',
    'border border-transparent',
    'hover:bg-navy/5',
    'hover:border-navy/10',
  ].join(' '),

  white: [
    'bg-white/90 text-navy',
    'border border-white/50',
    'backdrop-blur-md',
    'shadow-lg shadow-black/5',
    'hover:bg-white hover:shadow-xl hover:shadow-black/10',
    'after:absolute after:inset-0 after:rounded-full',
    'after:bg-gradient-to-b after:from-white/40 after:to-transparent',
    'after:opacity-0 hover:after:opacity-100',
    'after:transition-opacity after:duration-300',
  ].join(' '),
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'px-5 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
};

// ─── Component ──────────────────────────────────────────────────
const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  icon,
  iconPosition = 'right',
  className = '',
  children,
  ...rest
}) => {
  const classes = [
    // Base
    'relative overflow-hidden inline-flex items-center justify-center',
    'rounded-full font-semibold cursor-pointer select-none',
    'transition-all duration-300 ease-out',
    // Variant + Size
    variantStyles[variant],
    sizeStyles[size],
    className,
  ].join(' ');

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === 'right' && <span className="relative z-10">{icon}</span>}
    </>
  );

  const motionProps = {
    whileHover: { scale: 1.03 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 20 },
  };

  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button className={classes} {...motionProps} {...rest}>
      {content}
    </motion.button>
  );
};

export default Button;
