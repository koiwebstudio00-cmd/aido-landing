import React, { useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';

// ─── Types ──────────────────────────────────────────────────────
interface TiltCardProps {
    children: React.ReactNode;
    className?: string;
    /** Max tilt angle in degrees (default: 8) */
    maxTilt?: number;
    /** Background class for the card surface */
    bg?: string;
    /** Disable the animated border beam */
    noBorder?: boolean;
}

// ─── Component ──────────────────────────────────────────────────
const TiltCard: React.FC<TiltCardProps> = ({
    children,
    className = '',
    maxTilt = 8,
    bg = 'bg-white/70 backdrop-blur-xl',
    noBorder = false,
}) => {
    const cardRef = useRef<HTMLDivElement>(null);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [isHovered, setIsHovered] = useState(false);
    // Track the conic-gradient angle for the border beam
    const [beamAngle, setBeamAngle] = useState(0);

    const handleMouseMove = useCallback(
        (e: React.MouseEvent) => {
            if (!cardRef.current) return;
            const rect = cardRef.current.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;  // 0..1
            const y = (e.clientY - rect.top) / rect.height;   // 0..1
            // Convert to tilt: center = 0, edges = ±maxTilt
            setTilt({
                rotateX: (0.5 - y) * maxTilt * 2,
                rotateY: (x - 0.5) * maxTilt * 2,
            });
            // Map cursor position to angle (0–360) for the border beam
            const angle = Math.atan2(y - 0.5, x - 0.5) * (180 / Math.PI) + 180;
            setBeamAngle(angle);
        },
        [maxTilt]
    );

    const handleMouseLeave = useCallback(() => {
        setTilt({ rotateX: 0, rotateY: 0 });
        setIsHovered(false);
    }, []);

    const handleMouseEnter = useCallback(() => {
        setIsHovered(true);
    }, []);

    return (
        <motion.div
            ref={cardRef}
            className={`relative rounded-[20px] overflow-hidden group ${className}`}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            animate={{
                rotateX: tilt.rotateX,
                rotateY: tilt.rotateY,
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            style={{ perspective: 800, transformStyle: 'preserve-3d' }}
        >
            {/* ── Animated Border Beam ── */}
            {!noBorder && (
                <div
                    className="absolute -inset-[1px] rounded-[20px] pointer-events-none z-0 transition-opacity duration-300"
                    style={{
                        opacity: isHovered ? 1 : 0,
                        background: `conic-gradient(from ${beamAngle}deg at 50% 50%, transparent 0deg, rgba(74,108,247,0.4) 40deg, transparent 80deg, transparent 360deg)`,
                    }}
                />
            )}

            {/* ── Inner surface ── */}
            <div
                className={[
                    // Inner card sits 1px inside the border beam
                    'relative z-10 rounded-[19px] p-8 h-full',
                    bg,
                    'transition-shadow duration-300',
                    isHovered ? 'shadow-[0_20px_60px_rgba(0,0,0,0.08)]' : 'shadow-[0_4px_20px_rgba(0,0,0,0.03)]',
                ].join(' ')}
            >
                {/* Specular highlight — follows cursor */}
                <div
                    className="absolute inset-0 rounded-[19px] pointer-events-none transition-opacity duration-300 z-0"
                    style={{
                        opacity: isHovered ? 0.6 : 0,
                        background: `radial-gradient(400px circle at ${cardRef.current
                                ? '50% 50%' // fallback
                                : '50% 50%'
                            }, rgba(74,108,247,0.04), transparent 70%)`,
                    }}
                />
                <div className="relative z-10">{children}</div>
            </div>
        </motion.div>
    );
};

export default TiltCard;
