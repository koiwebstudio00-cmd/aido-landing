import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles } from 'lucide-react';
import FadeIn from '../ui/FadeIn';

const CTA: React.FC = () => {
    return (
        <section id="cta" className="px-4 md:px-10 py-20 max-w-[1600px] mx-auto">
            <div className="relative rounded-[3rem] bg-blue-primary overflow-hidden py-32 md:py-40 shadow-[0_20px_80px_rgba(74,108,247,0.3)]">
                {/* Deepening gradient at the bottom for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/40 z-0 pointer-events-none" />

                {/* Acoustic Wave Pattern (Symbolizing Voice/AI) */}
                <div
                    className="absolute inset-0 pointer-events-none z-0 opacity-10"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='160' height='160' viewBox='0 0 160 160' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='80' cy='80' r='75' stroke='%23FFFFFF' stroke-width='1.5' fill='none'/%3E%3Ccircle cx='80' cy='80' r='55' stroke='%23FFFFFF' stroke-width='1.5' fill='none'/%3E%3Ccircle cx='80' cy='80' r='35' stroke='%23FFFFFF' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")`,
                        backgroundSize: '160px 160px'
                    }}
                />

                {/* Massive Animated Atmospheric Orbs */}
                <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen">
                    {/* Top Left Warm Orb */}
                    <motion.div
                        className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-orange-400/40 rounded-full blur-[150px]"
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    />
                    {/* Bottom Right Pure White Orb */}
                    <motion.div
                        className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-white/30 rounded-full blur-[150px]"
                        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                <div className="container mx-auto px-6 relative z-10 text-center flex flex-col items-center">
                    <FadeIn>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-blue-100 text-sm font-semibold tracking-wide uppercase mb-10 backdrop-blur-md shadow-xl"
                        >
                            <Sparkles className="w-4 h-4 text-white" />
                            El futuro de tu clínica
                        </motion.div>
                    </FadeIn>

                    {/* Massive Typography with Spring Animation */}
                    <div className="overflow-hidden mb-10 w-full">
                        <motion.h2
                            initial={{ y: 80, opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{ type: "spring", stiffness: 100, damping: 20, mass: 1 }}
                            className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tight leading-[1.1] max-w-5xl mx-auto drop-shadow-2xl"
                        >
                            Tu clínica también puede funcionar así.
                        </motion.h2>
                    </div>

                    <FadeIn delay={0.2}>
                        <p className="text-2xl md:text-3xl text-blue-100 mb-14 font-medium max-w-3xl mx-auto leading-relaxed opacity-95">
                            Empezá hoy. Sin complicaciones, sin contratos largos. Dejá que AIDO tome el control de tu agenda.
                        </p>
                    </FadeIn>

                    <FadeIn delay={0.3}>
                        <motion.a
                            href="https://wa.me/5493815709287"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            transition={{ type: "spring", stiffness: 400, damping: 15 }}
                            className="group relative inline-flex items-center justify-center gap-4 px-10 py-5 md:px-12 md:py-6 text-xl md:text-2xl font-bold text-blue-primary bg-white rounded-full overflow-hidden shadow-[0_4px_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-shadow duration-300"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                Conocé AIDO <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
                            </span>
                        </motion.a>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default CTA;
