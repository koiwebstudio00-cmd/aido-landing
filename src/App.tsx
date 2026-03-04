import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  Calendar,
  Clock,
  Check,
  ArrowRight,
  ArrowDown,
  Smartphone,
  Puzzle,
  Frown,
  Hourglass,
  Menu,
  X,
  CheckCircle2,
  Users,
  Bell,
  AlertCircle
} from 'lucide-react';

// --- Components ---

const Section = ({
  children,
  className = "",
  id = "",
  bg = "white"
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  bg?: "white" | "gradient-blue" | "gradient-hero" | "gradient-dark"
}) => {
  const bgClasses = {
    "white": "bg-white",
    "gradient-blue": "bg-gradient-to-b from-[#F0F7FF] to-[#E6F0FF]",
    "gradient-hero": "bg-gradient-to-b from-[#E0F2FF] via-[#F5F5F2] to-[#FFFFFF]",
    "gradient-dark": "bg-gradient-to-br from-[#0D1B4B] to-[#4A6CF7]"
  };

  return (
    <section id={id} className={`relative py-20 md:py-32 overflow-clip ${bgClasses[bg]} ${className}`}>
      {children}
    </section>
  );
};

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

const Pill = ({ children, className = "", variant = "outline", href }: { children: React.ReactNode; className?: string; variant?: "outline" | "solid" | "white"; href?: string }) => {
  const variants = {
    outline: "border border-blue-primary text-blue-primary bg-transparent hover:bg-blue-50",
    solid: "bg-blue-primary text-white border border-transparent hover:bg-blue-600 shadow-lg shadow-blue-500/20",
    white: "bg-white text-navy border border-transparent hover:bg-gray-50"
  };

  const classes = `px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button className={classes}>
      {children}
    </button>
  );
};

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white rounded-[20px] p-8 shadow-[0_8px_32px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-shadow duration-300 ${className}`}>
    {children}
  </div>
);

const Logo = () => (
  <div className="flex items-center gap-2.5">
    <img
      src="https://i.postimg.cc/X7HNr8Tq/Chat-GPT-Image-3-mar-2026-04-18-39-p-m-(1).png"
      alt="AIDO"
      className="h-10 w-auto object-contain"
    />
  </div>
);

// --- Decorative Components ---

const DecorativeArcsTopRight = ({ className = "", color = "border-blue-400" }: { className?: string; color?: string }) => (
  <div className={`pointer-events-none absolute top-0 right-0 z-0 overflow-hidden w-full h-full ${className}`}>
    <div className={`absolute -top-20 -right-20 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] border-[1px] ${color}/30 rounded-full`}></div>
    <div className={`absolute top-10 right-10 w-[30vw] h-[30vw] max-w-[300px] max-h-[300px] border-[1px] ${color}/20 rounded-full`}></div>
  </div>
);

const DecorativeArcBottomLeft = ({ className = "", solid = false }: { className?: string; solid?: boolean }) => (
  <div className={`pointer-events-none absolute bottom-0 left-0 z-0 overflow-hidden w-full h-full ${className}`}>
    {solid ? (
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#F5F5F2] rounded-tr-full"></div>
    ) : (
      <>
        <div className="absolute -bottom-20 -left-20 w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] border-[1px] border-blue-400/20 rounded-full"></div>
        <div className="absolute bottom-10 left-10 w-[25vw] h-[25vw] max-w-[300px] max-h-[300px] border-[1px] border-blue-400/10 rounded-full"></div>
      </>
    )}
  </div>
);

const DecorativeVLines = ({ className = "" }: { className?: string }) => (
  <div className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-full h-full z-0 opacity-40 ${className}`}>
    <div className="absolute top-0 left-1/2 w-[1px] h-[500px] bg-gradient-to-b from-blue-300 to-transparent rotate-[-35deg] origin-top"></div>
    <div className="absolute top-0 left-1/2 w-[1px] h-[500px] bg-gradient-to-b from-blue-300 to-transparent rotate-[35deg] origin-top"></div>
  </div>
);

// --- Notification Stack ---

const notifications = [
  {
    id: 1,
    icon: CheckCircle2,
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    title: "Turno confirmado",
    desc: "María López — Lunes 14:00",
    accent: "border-l-green-400",
  },
  {
    id: 2,
    icon: Bell,
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    title: "Recordatorio enviado",
    desc: "Carlos Ruiz — Mañana 09:30",
    accent: "border-l-blue-400",
  },
  {
    id: 3,
    icon: Calendar,
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    title: "Turno reprogramado",
    desc: "Ana García — Miércoles 16:00",
    accent: "border-l-purple-400",
  },
  {
    id: 4,
    icon: AlertCircle,
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    title: "Cancelación gestionada",
    desc: "Hueco cubierto automáticamente",
    accent: "border-l-amber-400",
  },
  {
    id: 5,
    icon: MessageSquare,
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    title: "Nuevo mensaje recibido",
    desc: "AIDO respondió en 3 segundos",
    accent: "border-l-sky-400",
  },
];

const NotificationStack = () => {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleCount((prev) => {
        if (prev >= notifications.length) {
          // Reset after a brief pause showing all
          return 0;
        }
        return prev + 1;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const visibleNotifications = notifications.slice(0, visibleCount);

  return (
    <div className="bg-gray-100 rounded-[30px] p-6 md:p-8 aspect-square flex flex-col justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white"></div>

      {/* Header */}
      <div className="relative z-10 mb-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">AIDO activo</span>
        </div>
        <p className="text-sm text-gray-400">Notificaciones del sistema</p>
      </div>

      {/* Notification cards stack */}
      <div className="relative z-10 flex flex-col gap-3 min-h-[280px]">
        <AnimatePresence mode="popLayout">
          {visibleNotifications.map((notif, idx) => {
            const Icon = notif.icon;
            return (
              <motion.div
                key={notif.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, y: -20 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 30,
                  delay: idx === visibleCount - 1 ? 0.05 : 0,
                }}
                className={`bg-white rounded-xl p-4 shadow-md border-l-4 ${notif.accent} flex items-center gap-3`}
              >
                <div className={`w-9 h-9 rounded-full ${notif.iconBg} ${notif.iconColor} flex items-center justify-center shrink-0`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-navy truncate">{notif.title}</p>
                  <p className="text-xs text-gray-400 truncate">{notif.desc}</p>
                </div>
                <span className="text-[10px] text-gray-300 font-mono shrink-0">ahora</span>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {visibleCount === 0 && (
          <div className="flex items-center justify-center h-[280px]">
            <div className="flex flex-col items-center gap-2 text-gray-300">
              <Bell className="w-8 h-8 animate-pulse" />
              <span className="text-sm font-medium">Esperando actividad...</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const whatsappUrl = "https://wa.me/5493813360714";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Cómo funciona", href: "#como-funciona" },
    { name: "Beneficios", href: "#beneficios" },
    { name: "Planes", href: "#planes" },
  ];

  return (
    <div className="min-h-screen font-sans text-navy selection:bg-blue-primary/20">

      {/* 1. NAVBAR */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Logo />

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="text-sm font-medium text-gray-600 hover:text-blue-primary transition-colors">
                {link.name}
              </a>
            ))}
            <Pill variant="solid" className="!py-2 !px-5 text-sm" href={whatsappUrl}>Conocé AIDO</Pill>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-navy" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-white border-t border-gray-100 absolute w-full px-6 py-6 shadow-xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map(link => (
                <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium text-navy py-2">
                  {link.name}
                </a>
              ))}
              <Pill variant="solid" className="w-full mt-2" href={whatsappUrl}>Conocé AIDO</Pill>
            </div>
          </motion.div>
        )}
      </nav>

      {/* 2. HERO */}
      <Section bg="gradient-hero" className="pt-32 pb-4 md:pt-48 md:pb-12">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] border-[1px] border-blue-sky-bright/30 rounded-bl-full pointer-events-none"></div>
        <div className="absolute top-20 right-20 w-[30vw] h-[30vw] max-w-[300px] max-h-[300px] border-[1px] border-blue-sky-bright/20 rounded-bl-full pointer-events-none"></div>

        {/* Subtle V lines */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none opacity-20">
          <div className="absolute top-0 left-1/2 w-[1px] h-[300px] bg-blue-sky-bright rotate-[-30deg] origin-top"></div>
          <div className="absolute top-0 left-1/2 w-[1px] h-[300px] bg-blue-sky-bright rotate-[30deg] origin-top"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight text-navy mb-6 max-w-4xl mx-auto">
              El asistente que <span className="text-blue-primary">no duerme, no se estresa y nunca falla.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              Mientras vos atendés, descansás o dormís — AIDO responde, agenda y organiza. Solo. Sin que tengas que hacer nada.
            </p>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="flex flex-col items-center gap-4">
              <Pill variant="solid" className="text-lg px-8 py-4 shadow-xl shadow-blue-500/20 hover:scale-105 transition-transform" href={whatsappUrl}>
                Conocé cómo funciona <ArrowRight className="w-5 h-5" />
              </Pill>
              <span className="text-sm text-gray-500 font-medium tracking-wide uppercase">Para médicos independientes y clínicas</span>

              <div className="mt-4 animate-bounce text-blue-primary/50">
                <ArrowDown className="w-6 h-6" />
              </div>
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* 3. PAIN POINTS */}
      <Section className="relative">
        {/* Decorative Arc Bottom Left */}
        <DecorativeArcBottomLeft solid />

        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">¿Te suena familiar?</h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Smartphone, text: "Tu WhatsApp no para de sonar y no tenés tiempo para responder." },
              { icon: Puzzle, text: "Los turnos se mezclan, se cancelan y nadie los registra bien." },
              { icon: Frown, text: "Terminás el día con más pendientes que cuando empezaste." },
              { icon: Hourglass, text: "Tus pacientes esperan respuesta… y algunos no vuelven." }
            ].map((item, idx) => (
              <FadeIn key={idx} delay={idx * 0.1}>
                <Card className="flex items-start gap-4 h-full border border-gray-50">
                  <div className="p-3 bg-blue-50 rounded-full text-blue-primary shrink-0">
                    <item.icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <p className="text-lg text-gray-700 font-medium">{item.text}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. DIFERENCIAL */}
      <Section bg="gradient-blue">
        <DecorativeVLines className="opacity-20" />
        <DecorativeArcBottomLeft />

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                No es un bot de opciones. <br className="hidden md:block" />
                <span className="text-blue-primary">Es una conversación real.</span>
              </h2>
              <p className="text-lg text-gray-600">
                La mayoría de los bots te mandan un menú: '1. Sacar turno. 2. Cancelar turno.' AIDO no. Entiende el mensaje de tu paciente, hace las preguntas necesarias y resuelve — igual que lo haría una recepcionista, pero disponible todo el día.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Bad Bot */}
            <FadeIn delay={0.2}>
              <Card className="bg-gray-50 border border-gray-100 h-full relative overflow-hidden group">
                <div className="absolute top-4 right-4 text-gray-300 group-hover:text-red-400 transition-colors">
                  <X className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-400 mb-6">Bot tradicional</h3>
                <ul className="space-y-4">
                  {["Menús numerados", "Respuestas rígidas", "Solo en horario laboral", "Frustra al paciente"].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-400 line-through decoration-gray-300">
                      <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>

            {/* AIDO */}
            <FadeIn delay={0.4}>
              <Card className="!bg-blue-primary text-white h-full relative overflow-hidden transform md:-translate-y-4 shadow-xl shadow-blue-500/20 ring-4 ring-white/50">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full"></div>
                <div className="absolute top-4 right-4 text-blue-200">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  AIDO <span className="text-xs bg-white/20 px-2 py-1 rounded-full font-normal">IA</span>
                </h3>
                <ul className="space-y-4">
                  {[
                    "Conversación natural",
                    "Entiende cualquier consulta",
                    "24/7 sin interrupciones",
                    "El paciente no nota la diferencia"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-medium text-lg">
                      <div className="bg-white/20 p-1 rounded-full">
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* 5. SOLUCIÓN */}
      <Section id="solucion">
        <DecorativeArcsTopRight className="opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">AIDO es tu asistente inteligente de turnos</h2>
              <p className="text-lg text-gray-600">
                Conectado a tu WhatsApp, AIDO entiende lo que escribe cada paciente y responde como lo haría una persona de tu equipo. Agenda turnos, envía recordatorios y mantiene todo organizado, solo.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Clock, title: "Disponible 24/7", desc: "Siempre hay alguien respondiendo, incluso cuando vos descansás." },
              { icon: Calendar, title: "Agenda automática", desc: "Confirma, modifica y organiza turnos al instante." },
              { icon: MessageSquare, title: "Recordatorios inteligentes", desc: "Reduce olvidos y cancelaciones sin esfuerzo." }
            ].map((feature, idx) => (
              <FadeIn key={idx} delay={idx * 0.2}>
                <Card className="h-full text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-16 h-16 mx-auto bg-blue-50 rounded-2xl flex items-center justify-center text-blue-primary mb-6">
                    <feature.icon className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                </Card>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* NEW SECTION: SISTEMA DE GESTIÓN */}
      <Section className="relative overflow-hidden">
        <DecorativeArcBottomLeft className="opacity-30" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Sinergia perfecta: <span className="text-blue-primary">IA + Equipo Humano</span></h2>
              <p className="text-lg text-gray-600 mb-8">
                AIDO no viene solo. Incluye un <strong>sistema de gestión completo</strong> donde conviven tu empleado digital y tus empleados físicos.
              </p>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-primary h-fit"><Calendar className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-navy text-lg">Calendario Unificado</h4>
                    <p className="text-gray-600">AIDO carga los turnos automáticos y tu secretaria (o vos) cargan los manuales. Todo sincronizado en el mismo lugar.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="bg-blue-100 p-3 rounded-xl text-blue-primary h-fit"><Users className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-navy text-lg">Perfiles Personalizados</h4>
                    <p className="text-gray-600">Accesos diferenciados para médicos y recepcionistas. Cada uno ve y gestiona lo que necesita.</p>
                  </div>
                </li>
              </ul>
            </FadeIn>

            {/* Visual Representation (Mock Dashboard) */}
            <FadeIn delay={0.3}>
              <div className="bg-white rounded-2xl shadow-2xl border border-gray-100 p-6 relative overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                {/* Mock Header */}
                <div className="flex items-center justify-between mb-6 border-b border-gray-100 pb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-xs font-mono text-gray-400 uppercase tracking-widest">Panel de Gestión AIDO</div>
                </div>
                {/* Mock Calendar Rows */}
                <div className="space-y-3">
                  {/* Row 1: AIDO */}
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="w-10 h-10 rounded-full bg-blue-primary text-white flex items-center justify-center text-xs font-bold shadow-md">IA</div>
                    <div className="flex-1">
                      <div className="h-2 w-24 bg-blue-200 rounded mb-2"></div>
                      <div className="text-xs text-blue-600 font-bold">Turno agendado por AIDO</div>
                    </div>
                    <div className="text-xs text-gray-500 font-mono">09:00 AM</div>
                  </div>
                  {/* Row 2: Manual */}
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="w-10 h-10 rounded-full bg-white border border-gray-200 text-purple-600 flex items-center justify-center shadow-sm"><Users className="w-5 h-5" /></div>
                    <div className="flex-1">
                      <div className="h-2 w-32 bg-gray-300 rounded mb-2"></div>
                      <div className="text-xs text-gray-500 font-bold">Carga manual (Secretaria)</div>
                    </div>
                    <div className="text-xs text-gray-500 font-mono">09:30 AM</div>
                  </div>
                  {/* Row 3: AIDO */}
                  <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border border-blue-100">
                    <div className="w-10 h-10 rounded-full bg-blue-primary text-white flex items-center justify-center text-xs font-bold shadow-md">IA</div>
                    <div className="flex-1">
                      <div className="h-2 w-20 bg-blue-200 rounded mb-2"></div>
                      <div className="text-xs text-blue-600 font-bold">Turno agendado por AIDO</div>
                    </div>
                    <div className="text-xs text-gray-500 font-mono">10:00 AM</div>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute bottom-4 right-4 bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm border border-green-200">
                  <CheckCircle2 className="w-3 h-3" /> Sincronizado
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      {/* 6. CÓMO FUNCIONA */}
      <Section id="como-funciona" bg="gradient-blue">
        <DecorativeVLines className="opacity-20" />
        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-20">Así trabaja AIDO</h2>
          </FadeIn>

          <div className="max-w-4xl mx-auto relative">
            {/* Vertical Line */}
            <div className="absolute left-[28px] md:left-1/2 top-7 bottom-7 w-[2px] bg-blue-200 -translate-x-1/2 hidden md:block"></div>
            <div className="absolute left-[28px] top-7 bottom-7 w-[2px] bg-blue-200 -translate-x-1/2 md:hidden"></div>

            {[
              "Tu paciente escribe por WhatsApp.",
              "AIDO entiende el mensaje y responde de forma natural.",
              "Consulta disponibilidad y confirma el turno automáticamente.",
              "Envía recordatorio y vos lo ves todo organizado en tiempo real."
            ].map((step, idx) => (
              <FadeIn key={idx} delay={idx * 0.2}>
                <div className={`flex items-center gap-8 ${idx < 3 ? 'mb-12 md:mb-24' : ''} relative ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                  {/* Content Side */}
                  <div className="flex-1 hidden md:block"></div>

                  {/* Number Bubble */}
                  <div className="w-14 h-14 rounded-full bg-blue-primary text-white flex items-center justify-center font-bold text-xl shadow-lg ring-4 ring-white z-10 shrink-0">
                    {idx + 1}
                  </div>

                  {/* Text Side */}
                  <div className="flex-1">
                    <div className={`bg-white p-6 rounded-2xl shadow-sm border border-gray-100 ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <p className="text-lg font-medium text-navy">{step}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* 7. BENEFICIOS */}
      <Section id="beneficios">
        <DecorativeArcBottomLeft className="opacity-50" />
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <FadeIn>
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-pink-50 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8 relative z-10">Con AIDO, tu clínica funciona diferente</h2>
              <div className="space-y-6 relative z-10">
                {[
                  "Turnos confirmados sin llamadas ni idas y vueltas.",
                  "Agenda siempre al día, sin huecos ni sorpresas.",
                  "Pacientes que reciben respuesta rápida y vuelven.",
                  "Más tiempo libre para lo que realmente importa."
                ].map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="mt-1 text-blue-primary">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <p className="text-lg text-gray-700">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <NotificationStack />
          </FadeIn>
        </div>
      </Section>

      {/* 8. PLANES */}
      <Section id="planes" bg="gradient-blue">
        <DecorativeArcsTopRight className="opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Planes que se adaptan a tus necesidades específicas</h2>
              <p className="text-lg text-gray-600">
                AIDO tiene opciones para médicos independientes y para clínicas con varios profesionales. Elegís el que se adapta a tu volumen de atención.
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Individual Plan */}
            <FadeIn delay={0.2}>
              <Card className="h-full flex flex-col border-t-4 border-blue-300">
                <div className="mb-6">
                  <span className="text-4xl mb-2 block">🩺</span>
                  <h3 className="text-2xl font-bold text-navy">Individual</h3>
                </div>
                <p className="text-gray-600 text-lg flex-grow">
                  Para médicos y profesionales que trabajan solos y quieren automatizar su agenda sin complicaciones.
                </p>
              </Card>
            </FadeIn>

            {/* Clinic Plan */}
            <FadeIn delay={0.4}>
              <Card className="h-full flex flex-col border-t-4 border-blue-primary relative">
                <div className="absolute top-4 right-4">
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Popular</span>
                </div>
                <div className="mb-6">
                  <span className="text-4xl mb-2 block">🏥</span>
                  <h3 className="text-2xl font-bold text-navy">Clínica</h3>
                </div>
                <p className="text-gray-600 text-lg flex-grow">
                  Para consultorios y clínicas con múltiples profesionales y mayor volumen de turnos.
                </p>
              </Card>
            </FadeIn>
          </div>

          <FadeIn delay={0.6}>
            <a href="https://wa.me/5493815709287">
              <div className="text-center mt-12">
                <Pill variant="outline" className="mx-auto">Consultar por planes <ArrowRight className="w-4 h-4" /></Pill>
              </div>
            </a>
          </FadeIn>
        </div>
      </Section>

      {/* 9. CTA FINAL */}
      <Section bg="gradient-dark" className="text-center">
        <DecorativeArcsTopRight color="border-white" className="opacity-[0.03]" />
        <DecorativeArcBottomLeft color="border-white" className="opacity-10" />

        <div className="container mx-auto px-6 relative z-10">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Tu clínica también puede funcionar así.</h2>
            <p className="text-xl text-blue-100 mb-10 font-light">Empezá hoy. Sin complicaciones, sin contratos largos.</p>
            <Pill variant="white" className="text-lg px-10 py-4 mx-auto hover:scale-105 transform transition-transform" href="https://wa.me/5493813360714">
              Conocé AIDO <ArrowRight className="w-5 h-5" />
            </Pill>
          </FadeIn>
        </div>

        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-1/2 -left-1/4 w-[100vw] h-[100vw] bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-1/2 -right-1/4 w-[100vw] h-[100vw] bg-navy/40 rounded-full blur-3xl"></div>
        </div>
      </Section>

      {/* 10. FOOTER */}
      <footer className="bg-white py-12 border-t border-gray-100">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo />

          <div className="flex gap-8">
            {["Cómo funciona", "Beneficios", "Planes", "Contacto"].map(link => (
              <a key={link} href="#" className="text-sm text-gray-500 hover:text-blue-primary transition-colors">
                {link}
              </a>
            ))}
          </div>

          <p className="text-sm text-gray-400">
            © 2025 AIDO. Todos los derechos reservados.
          </p>
        </div>
      </footer>

    </div>
  );
}
