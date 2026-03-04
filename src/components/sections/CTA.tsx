import React from 'react';
import { ArrowRight } from 'lucide-react';

import Section from '../layout/Section';
import FadeIn from '../ui/FadeIn';
import Button from '../ui/Button';

// ─── Component ──────────────────────────────────────────────────
const CTA: React.FC = () => {
    return (
        <Section bg="gradient-dark" className="text-center">
            {/* Decorative arcs */}
            <div className="pointer-events-none absolute top-0 right-0 z-0 overflow-hidden w-full h-full opacity-[0.03]">
                <div className="absolute -top-20 -right-20 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] border border-white rounded-full" />
                <div className="absolute top-10 right-10 w-[30vw] h-[30vw] max-w-[300px] max-h-[300px] border border-white rounded-full" />
            </div>

            {/* Background blobs */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-1/2 -left-1/4 w-[100vw] h-[100vw] bg-blue-500/20 rounded-full blur-3xl" />
                <div className="absolute -bottom-1/2 -right-1/4 w-[100vw] h-[100vw] bg-navy/40 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <FadeIn>
                    <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl mx-auto leading-tight">
                        Tu clínica también puede funcionar así.
                    </h2>
                    <p className="text-xl text-blue-100 mb-10 font-light max-w-xl mx-auto">
                        Empezá hoy. Sin complicaciones, sin contratos largos.
                    </p>
                    <Button
                        variant="white"
                        size="lg"
                        href="https://wa.me/5493813360714"
                        icon={<ArrowRight className="w-5 h-5" />}
                    >
                        Conocé AIDO
                    </Button>
                </FadeIn>
            </div>
        </Section>
    );
};

export default CTA;
