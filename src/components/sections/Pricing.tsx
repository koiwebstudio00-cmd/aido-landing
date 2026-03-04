import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import Section from '../layout/Section';
import Card from '../ui/Card';
import FadeIn from '../ui/FadeIn';
import Button from '../ui/Button';

// ─── Plan Data ──────────────────────────────────────────────────
const plans = [
    {
        emoji: '🩺',
        name: 'Individual',
        description:
            'Para médicos y profesionales que trabajan solos y quieren automatizar su agenda sin complicaciones.',
        highlight: false,
        borderColor: 'border-t-blue-300',
    },
    {
        emoji: '🏥',
        name: 'Clínica',
        description:
            'Para consultorios y clínicas con múltiples profesionales y mayor volumen de turnos.',
        highlight: true,
        borderColor: 'border-t-blue-primary',
    },
];

// ─── Stagger Variants ───────────────────────────────────────────
const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15, delayChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: 'spring', stiffness: 260, damping: 24 },
    },
};

// ─── Component ──────────────────────────────────────────────────
const Pricing: React.FC = () => {
    return (
        <Section id="planes" bg="gradient-blue">
            {/* Decorative arcs */}
            <div className="pointer-events-none absolute top-0 right-0 z-0 overflow-hidden w-full h-full opacity-10">
                <div className="absolute -top-20 -right-20 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] border border-blue-400/30 rounded-full" />
                <div className="absolute top-10 right-10 w-[30vw] h-[30vw] max-w-[300px] max-h-[300px] border border-blue-400/20 rounded-full" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Heading */}
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <FadeIn>
                        <span className="inline-block text-sm font-semibold text-blue-primary/80 tracking-widest uppercase mb-4">
                            Planes
                        </span>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-navy">
                            Planes que se adaptan a tus necesidades específicas
                        </h2>
                        <p className="text-lg text-gray-500 leading-relaxed">
                            AIDO tiene opciones para médicos independientes y para clínicas
                            con varios profesionales. Elegís el que se adapta a tu volumen de
                            atención.
                        </p>
                    </FadeIn>
                </div>

                {/* Plan cards */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {plans.map((plan) => (
                        <motion.div key={plan.name} variants={cardVariants}>
                            <Card
                                variant="solid"
                                className={`h-full flex flex-col border-t-4 ${plan.borderColor} relative`}
                            >
                                {plan.highlight && (
                                    <span className="absolute top-4 right-4 bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                        Popular
                                    </span>
                                )}
                                <div className="mb-6">
                                    <span className="text-4xl mb-2 block">{plan.emoji}</span>
                                    <h3 className="text-2xl font-bold text-navy">{plan.name}</h3>
                                </div>
                                <p className="text-gray-500 text-lg flex-grow leading-relaxed">
                                    {plan.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom CTA */}
                <FadeIn delay={0.4}>
                    <div className="text-center mt-12">
                        <Button
                            variant="outline"
                            size="md"
                            href="https://wa.me/5493815709287"
                            icon={<ArrowRight className="w-4 h-4" />}
                        >
                            Consultar por planes
                        </Button>
                    </div>
                </FadeIn>
            </div>
        </Section>
    );
};

export default Pricing;
