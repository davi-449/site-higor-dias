import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Dumbbell, 
  MapPin, 
  Phone, 
  Clock, 
  ArrowRight, 
  CheckCircle2, 
  Shield, 
  Target, 
  Activity, 
  TrendingUp, 
  UserCheck, 
  Compass,
  ChevronDown,
  Menu,
  X,
  MessageSquare
} from 'lucide-react';

// Google Maps coords for Diadema Center
const LATITUDE = "-23.68544";
const LONGITUDE = "-46.615494";
const WHATSAPP_URL = "https://wa.me/5511949429027";

export default function App() {
  return (
    <Router>
      <LandingPage />
    </Router>
  );
}

function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeFaq, setActiveFaq] = React.useState<number | null>(null);
  
  // High-ticket multi-step qualification form state
  const [step, setStep] = React.useState(1);
  const [answers, setAnswers] = React.useState({
    objective: '',
    experience: '',
    commitment: ''
  });


  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  const handleSelectOption = (field: string, value: string) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
    if (step < 3) {
      setStep(prev => prev + 1);
    }
  };

  const handleResetForm = () => {
    setAnswers({ objective: '', experience: '', commitment: '' });
    setStep(1);
  };

  const getWhatsAppMessage = () => {
    const text = `Olá Higor! Acabei de preencher o formulário de qualificação da sua consultoria:\n\n` +
      `🎯 Objetivo: ${answers.objective}\n` +
      `💪 Nível: ${answers.experience}\n` +
      `⏳ Frequência desejada: ${answers.commitment}\n\n` +
      `Gostaria de agendar minha sessão experimental e avaliar minha biomecânica.`;
    return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="min-h-screen bg-obsidian-950 text-obsidian-50 selection:bg-gold-400 selection:text-obsidian-950 font-sans overflow-x-hidden">
      
      {/* 1. Header/Navbar Glassmorphic */}
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-3 md:py-4">
        <nav className="max-w-7xl mx-auto glass-premium rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full gradient-gold-accent flex items-center justify-center shadow-lg">
              <Dumbbell className="w-5 h-5 text-obsidian-950 stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold tracking-tight text-lg leading-tight uppercase">Higor Dias</span>
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-semibold">Personal Trainer</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#metodologia" className="text-sm font-medium text-obsidian-300 hover:text-gold-400 transition-colors">Metodologia</a>
            <a href="#bento" className="text-sm font-medium text-obsidian-300 hover:text-gold-400 transition-colors">Dominância Local</a>
            <a href="#qualificacao" className="text-sm font-medium text-obsidian-300 hover:text-gold-400 transition-colors">Consultoria VIP</a>
            <a href="#faq" className="text-sm font-medium text-obsidian-300 hover:text-gold-400 transition-colors">Perguntas</a>
          </div>

          {/* Contact Button */}
          <div className="hidden md:block">
            <a 
              href={WHATSAPP_URL} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="glow-border relative inline-flex items-center justify-center px-6 py-2.5 rounded-full font-semibold text-xs tracking-wider uppercase bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-all duration-300"
            >
              Começar Agora
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden p-2 text-obsidian-300 hover:text-gold-400 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-obsidian-950/95 backdrop-blur-md flex flex-col justify-between p-6"
          >
            <div>
              <div className="flex justify-between items-center mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full gradient-gold-accent flex items-center justify-center">
                    <Dumbbell className="w-5 h-5 text-obsidian-950 stroke-[2.5]" />
                  </div>
                  <span className="font-display font-bold tracking-tight text-lg leading-tight uppercase">Higor Dias</span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-obsidian-300 hover:text-gold-400"
                >
                  <X className="w-7 h-7" />
                </button>
              </div>

              <div className="flex flex-col gap-6 text-2xl font-display font-semibold">
                <a 
                  href="#metodologia" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-400 transition-colors"
                >
                  Metodologia
                </a>
                <a 
                  href="#bento" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-400 transition-colors"
                >
                  Dominância Local
                </a>
                <a 
                  href="#qualificacao" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-400 transition-colors"
                >
                  Consultoria VIP
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="hover:text-gold-400 transition-colors"
                >
                  Perguntas
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <a 
                href={WHATSAPP_URL} 
                className="w-full text-center py-4 rounded-xl font-bold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-colors"
              >
                Chamar no WhatsApp
              </a>
              <span className="text-center text-xs text-obsidian-500">
                Av. Antônio Piranga, 887 • Diadema - SP
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. HERO SECTION - Compact viewport constraint */}
      <section className="relative h-screen max-h-screen flex items-center justify-center px-4 pt-20 overflow-hidden border-b border-obsidian-800/40">
        
        {/* Background Gradients */}
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] rounded-full bg-gold-900/10 blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] rounded-full bg-amber-950/15 blur-[150px] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_80%,rgba(5,5,6,1))]" />
        </div>

        <div className="max-w-7xl mx-auto w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
          
          {/* Text Left Column */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left lg:pr-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-obsidian-900/60 border border-gold-400/20 px-3.5 py-1.5 rounded-full w-fit mb-4 md:mb-5"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              <span className="text-xs uppercase tracking-wider text-gold-400 font-bold font-display">Vagas Limitadas para Junho 2026</span>
            </motion.div>

            {/* Title H1 (Max text-4xl mobile, text-5xl desktop) */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl md:text-5xl font-display font-bold leading-tight tracking-tight uppercase mb-4"
            >
              O Único <span className="gradient-gold-text">Personal Trainer</span> da <span className="underline decoration-gold-400 decoration-2 underline-offset-4">Av. Antônio Piranga</span> que entrega Alta Performance de Elite em <span className="text-glow-gold">Diadema</span>.
            </motion.h1>

            {/* Subtitle (Max text-lg / text-xl) */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-base md:text-lg text-obsidian-300 max-w-xl mb-6 md:mb-8 font-light leading-relaxed"
            >
              Treinamento individualizado de altíssimo padrão, fundamentado em ciência e biomecânica avançada para quem exige resultados rápidos e máxima eficiência.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center"
            >
              <a 
                href="#qualificacao" 
                className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-all duration-300 shadow-[0_4px_30px_rgba(197,168,128,0.25)] hover:shadow-[0_4px_35px_rgba(197,168,128,0.4)]"
              >
                <span>Fazer Avaliação Biomecânica</span>
                <ArrowRight className="w-5 h-5 stroke-[2.5]" />
              </a>
              <a 
                href={WHATSAPP_URL} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold border border-obsidian-800 hover:border-gold-400/40 hover:bg-obsidian-900/40 transition-all text-sm"
              >
                <MessageSquare className="w-4 h-4 text-gold-400" />
                <span>Conversar no WhatsApp</span>
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="grid grid-cols-3 gap-4 border-t border-obsidian-800/80 pt-6 mt-8 md:mt-10"
            >
              <div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-gold-400">100%</h3>
                <p className="text-xs text-obsidian-400 uppercase tracking-wider mt-0.5">Personalizado</p>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-gold-400">+31</h3>
                <p className="text-xs text-obsidian-400 uppercase tracking-wider mt-0.5">Avaliações 5★</p>
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-gold-400">Elite</h3>
                <p className="text-xs text-obsidian-400 uppercase tracking-wider mt-0.5">Biomecânica</p>
              </div>
            </motion.div>
          </div>

          {/* Image Right Column with Apple Glassmorphism Card */}
          <div className="lg:col-span-5 relative hidden lg:flex items-center justify-center h-full max-h-[85vh]">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-full aspect-[4/5] max-h-[70vh] rounded-3xl overflow-hidden border border-obsidian-800 shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              {/* Premium image */}
              <img 
                src="/images/img_3.jpg"
                alt="Personal Trainer Higor Dias" 
                className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-transparent to-transparent opacity-80" />
            </motion.div>

            {/* Apple-style Glassmorphism Google Review Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
              className="absolute -bottom-4 -left-6 max-w-sm glass-premium rounded-2xl p-5 shadow-2xl flex items-start gap-4 animate-float-slow"
            >
              <div className="p-2.5 bg-obsidian-900 border border-obsidian-800 rounded-xl">
                <MapPin className="w-6 h-6 text-gold-400" />
              </div>
              <div>
                <div className="flex items-center gap-1 mb-1">
                  <span className="text-amber-400 font-bold text-sm">⭐⭐⭐⭐⭐</span>
                  <span className="text-xs text-obsidian-300 font-bold">5.0</span>
                </div>
                <p className="text-sm font-semibold leading-tight text-obsidian-100">
                  Baseado em 31 avaliações no Google Maps
                </p>
                <span className="text-[10px] text-gold-400 uppercase tracking-widest font-bold mt-1.5 block">
                  Estúdio Privativo Diadema
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </section>

      {/* 3. METODOLOGIA & DIFERENCIAIS SECTION */}
      <section id="metodologia" className="py-24 px-4 relative border-b border-obsidian-800/40">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3 font-display">
              A CIÊNCIA POR TRÁS DA CONSULTORIA
            </h2>
            <p className="text-3xl md:text-4xl font-display font-bold leading-tight uppercase">
              Metodologia de Elite para Resultados Inquestionáveis
            </p>
            <p className="text-base text-obsidian-400 mt-4 max-w-xl mx-auto">
              Chega de treinos genéricos tirados da gaveta. Cada sessão é desenhada especificamente para a biomecânica da sua estrutura corporal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-premium glass-card-hover rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[350px]"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-obsidian-900 border border-obsidian-800 flex items-center justify-center mb-6">
                  <Activity className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="text-xl font-display font-bold uppercase mb-3 text-obsidian-100">
                  Avaliação Biomecânica
                </h3>
                <p className="text-sm text-obsidian-400 leading-relaxed">
                  Identificação precisa de encurtamentos musculares, desequilíbrios posturais e limitações de mobilidade antes de iniciar a sobrecarga. Segurança absoluta.
                </p>
              </div>
              
              <div className="mt-8 rounded-xl overflow-hidden h-32 relative border border-obsidian-850">
                <img 
                  src="/images/img_4.jpg" 
                  alt="Avaliação Biomecânica" 
                  className="w-full h-full object-cover grayscale brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 to-transparent" />
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-premium glass-card-hover rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[350px]"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-obsidian-900 border border-obsidian-800 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="text-xl font-display font-bold uppercase mb-3 text-obsidian-100">
                  Periodização Avançada
                </h3>
                <p className="text-sm text-obsidian-400 leading-relaxed">
                  Estruturação matemática do volume, intensidade e descanso do seu treino. Garantia de progressão de carga contínua sem estagnação biológica.
                </p>
              </div>
              
              <div className="mt-8 rounded-xl overflow-hidden h-32 relative border border-obsidian-850">
                <img 
                  src="/images/img_5.jpg" 
                  alt="Periodização Avançada" 
                  className="w-full h-full object-cover grayscale brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 to-transparent" />
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              whileHover={{ y: -5 }}
              className="glass-premium glass-card-hover rounded-2xl p-8 relative overflow-hidden flex flex-col justify-between min-h-[350px]"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-obsidian-900 border border-obsidian-800 flex items-center justify-center mb-6">
                  <UserCheck className="w-7 h-7 text-gold-400" />
                </div>
                <h3 className="text-xl font-display font-bold uppercase mb-3 text-obsidian-100">
                  Acompanhamento VIP
                </h3>
                <p className="text-sm text-obsidian-400 leading-relaxed">
                  Canal exclusivo para ajuste semanal da dieta, dúvidas sobre os treinos e acompanhamento contínuo da sua evolução física por fotos e métricas.
                </p>
              </div>
              
              <div className="mt-8 rounded-xl overflow-hidden h-32 relative border border-obsidian-850">
                <img 
                  src="/images/img_6.jpg" 
                  alt="Acompanhamento VIP" 
                  className="w-full h-full object-cover grayscale brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/90 to-transparent" />
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* 4. DYNAMIC BENTO BOX & LOCAL DOMINANCE */}
      <section id="bento" className="py-24 px-4 bg-obsidian-950 relative border-b border-obsidian-800/40">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3 font-display">DOMINÂNCIA LOCAL EM DIADEMA</h2>
            <p className="text-3xl md:text-4xl font-display font-bold uppercase">Sua Academia de Alta Performance na Região</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Bento: Google Maps Embed (60%) */}
            <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-obsidian-800 shadow-2xl relative min-h-[350px] lg:min-h-[450px]">
              <iframe 
                className="w-full h-full rounded-2xl shadow-xl border-0 min-h-[350px] lg:min-h-full" 
                loading="lazy" 
                src={`https://maps.google.com/maps?q=${LATITUDE},${LONGITUDE}&z=15&output=embed`}
                title="Localização Higor Dias"
              ></iframe>
            </div>

            {/* Right Bento: Aggressive Sales Text (40%) */}
            <div className="lg:col-span-5 flex flex-col justify-between glass-premium rounded-3xl p-8 lg:p-10 border border-obsidian-800 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-900/10 rounded-full blur-2xl pointer-events-none" />
              
              <div>
                <div className="flex items-center gap-2 mb-6">
                  <div className="px-3 py-1 rounded-full bg-gold-950/60 border border-gold-400/20 text-gold-400 text-xs font-bold font-display uppercase">
                    Diadema Centro
                  </div>
                  <div className="text-xs text-obsidian-400">
                    Av. Antônio Piranga, 887
                  </div>
                </div>

                <h3 className="text-2xl lg:text-3xl font-display font-bold uppercase mb-6 leading-snug">
                  Por que a <span className="text-gold-400">Higor Dias</span> domina o mercado em <span className="underline decoration-gold-400/50 decoration-wavy underline-offset-4">Diadema</span>
                </h3>

                <ul className="space-y-4 text-sm md:text-base text-obsidian-300">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <span><strong>Estúdio Exclusivo:</strong> Ambiente planejado para treinos sem filas, sem aglomerações e com privacidade total.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <span><strong>Localização Privilegiada:</strong> No centro financeiro de Diadema, com fácil acesso e estacionamento no local.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
                    <span><strong>Foco em Executivos:</strong> Metodologias curtas de alta intensidade que se encaixam perfeitamente na sua agenda.</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-obsidian-800/80">
                <a 
                  href={WHATSAPP_URL} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-flex w-full items-center justify-center gap-3 px-6 py-4 rounded-xl font-bold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-all duration-300"
                >
                  <span>Agendar Visita ao Estúdio</span>
                  <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                </a>
              </div>
            </div>

          </div>

          {/* Additional Bento Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="glass-premium rounded-2xl p-6 border border-obsidian-850 flex items-center gap-4">
              <div className="p-3 bg-obsidian-900 rounded-xl border border-obsidian-800 text-gold-400">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold uppercase text-sm">Privacidade VIP</h4>
                <p className="text-xs text-obsidian-400 mt-0.5">Treinos limitados por hora</p>
              </div>
            </div>
            <div className="glass-premium rounded-2xl p-6 border border-obsidian-850 flex items-center gap-4">
              <div className="p-3 bg-obsidian-900 rounded-xl border border-obsidian-800 text-gold-400">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold uppercase text-sm">Fácil Acesso</h4>
                <p className="text-xs text-obsidian-400 mt-0.5">Estacionamento privativo</p>
              </div>
            </div>
            <div className="glass-premium rounded-2xl p-6 border border-obsidian-850 flex items-center gap-4">
              <div className="p-3 bg-obsidian-900 rounded-xl border border-obsidian-800 text-gold-400">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display font-bold uppercase text-sm">Foco Biomecânico</h4>
                <p className="text-xs text-obsidian-400 mt-0.5">Sem risco de lesões</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. HIGH-TICKET PRE-QUALIFICATION INTERACTIVE FORM */}
      <section id="qualificacao" className="py-24 px-4 bg-obsidian-900/40 relative border-b border-obsidian-800/40">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(197,168,128,0.03),transparent_70%)]" />
        
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-2 block font-display">PROCESSO SELETIVO</span>
            <h2 className="text-3xl md:text-4xl font-display font-bold uppercase mb-4">Candidatura à Consultoria Premium</h2>
            <p className="text-sm md:text-base text-obsidian-400">
              Responda a estas 3 perguntas para analisarmos seu perfil biomecânico e estruturarmos uma proposta sob medida para sua realidade.
            </p>
          </div>

          <div className="glass-premium rounded-3xl p-8 border border-obsidian-850 shadow-3xl">
            
            {/* Progress bar */}
            <div className="w-full bg-obsidian-950 h-2 rounded-full mb-8 overflow-hidden border border-obsidian-800">
              <div 
                className="gradient-gold-accent h-full transition-all duration-500" 
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>

            {/* Step Content */}
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-display font-semibold uppercase mb-6 text-obsidian-100">
                    1. Qual o seu principal objetivo físico hoje?
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <button 
                      onClick={() => handleSelectOption('objective', 'Hipertrofia e Ganho de Massa')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>Hipertrofia muscular e ganho de força</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                    <button 
                      onClick={() => handleSelectOption('objective', 'Emagrecimento e Definição')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>Emagrecimento, definição e queima calórica</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                    <button 
                      onClick={() => handleSelectOption('objective', 'Tratar Dores e Postura')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>Eliminar dores articulares (postura/coluna)</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-display font-semibold uppercase mb-6 text-obsidian-100">
                    2. Qual o seu nível atual de experiência com treinos de força?
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <button 
                      onClick={() => handleSelectOption('experience', 'Iniciante absoluto')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>Iniciante (nunca treinei ou estou parado há muito tempo)</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                    <button 
                      onClick={() => handleSelectOption('experience', 'Intermediário (já treino às vezes)')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>Intermediário (sei fazer exercícios básicos, mas sem consistência)</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                    <button 
                      onClick={() => handleSelectOption('experience', 'Avançado (treino forte)')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>Avançado (treino pesado há anos e busco refinar biomecânica)</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl font-display font-semibold uppercase mb-6 text-obsidian-100">
                    3. Quantas vezes na semana você pretende treinar comigo?
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    <button 
                      onClick={() => handleSelectOption('commitment', '2 vezes por semana')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>2 vezes por semana (foco em otimização do tempo)</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                    <button 
                      onClick={() => handleSelectOption('commitment', '3 ou mais vezes por semana')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>3 ou mais vezes por semana (foco em máxima evolução)</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                    <button 
                      onClick={() => handleSelectOption('commitment', 'Híbrido (Consultoria Digital + Aulas presenciais)')}
                      className="text-left p-5 rounded-2xl bg-obsidian-950 hover:bg-obsidian-900 border border-obsidian-800 hover:border-gold-400/40 transition-all font-medium text-sm flex justify-between items-center"
                    >
                      <span>Híbrido (alguns treinos online e suporte constante)</span>
                      <ArrowRight className="w-4 h-4 text-gold-400" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Complete Step */}
              {step === 3 && answers.objective !== '' && answers.experience !== '' && answers.commitment !== '' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 p-6 bg-obsidian-950 border border-gold-400/20 rounded-2xl text-center"
                >
                  <h4 className="font-display font-bold text-lg text-gold-400 uppercase mb-3">Diagnóstico Pronto</h4>
                  <p className="text-sm text-obsidian-300 mb-6">
                    Seu formulário de qualificação foi preenchido com sucesso. Clique abaixo para enviar os dados diretamente ao Higor e liberar sua vaga para avaliação biomecânica presencial em Diadema.
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <a 
                      href={getWhatsAppMessage()} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold bg-gold-400 text-obsidian-950 hover:bg-gold-300 transition-colors shadow-lg"
                    >
                      <MessageSquare className="w-5 h-5 text-obsidian-950 stroke-[2.5]" />
                      <span>Enviar e Agendar via WhatsApp</span>
                    </a>
                    
                    <button 
                      onClick={handleResetForm}
                      className="px-6 py-4 border border-obsidian-800 hover:border-gold-400/30 rounded-xl text-sm font-medium transition-colors"
                    >
                      Refazer Respostas
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </section>

      {/* 6. FAQ (ACCORDION SECTION) */}
      <section id="faq" className="py-24 px-4 relative border-b border-obsidian-800/40">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-widest text-gold-400 mb-3 font-display">PERGUNTAS FREQUENTES</h2>
            <p className="text-3xl md:text-4xl font-display font-bold uppercase">Esclareça Suas Dúvidas Técnicas</p>
          </div>

          <div className="space-y-4">
            
            {faqData.map((item, idx) => (
              <div 
                key={idx} 
                className="glass-premium rounded-2xl overflow-hidden border border-obsidian-850 transition-all duration-300"
              >
                <button 
                  onClick={() => toggleFaq(idx)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between font-display font-bold text-base md:text-lg uppercase text-obsidian-100 hover:text-gold-400 transition-colors"
                >
                  <span>{item.question}</span>
                  <motion.div
                    animate={{ rotate: activeFaq === idx ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="p-1 bg-obsidian-900 border border-obsidian-800 rounded-lg text-gold-400"
                  >
                    <ChevronDown className="w-5 h-5" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-8 md:px-8 text-sm md:text-base text-obsidian-300 leading-relaxed border-t border-obsidian-850/60 pt-4">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}

          </div>

          <div className="text-center mt-12">
            <p className="text-sm text-obsidian-400">
              Tem alguma dúvida que não foi respondida aqui? 
              <a 
                href={WHATSAPP_URL} 
                className="text-gold-400 font-bold ml-1 hover:underline underline-offset-4"
              >
                Pergunte diretamente no WhatsApp.
              </a>
            </p>
          </div>

        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="bg-obsidian-950 py-16 px-4 border-t border-obsidian-900">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Brand Left */}
          <div className="md:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full gradient-gold-accent flex items-center justify-center shadow-lg">
                <Dumbbell className="w-5 h-5 text-obsidian-950 stroke-[2.5]" />
              </div>
              <span className="font-display font-bold tracking-tight text-lg leading-tight uppercase">Higor Dias</span>
            </div>
            <p className="text-sm text-obsidian-400 max-w-sm leading-relaxed">
              Consultoria fitness de alta performance e biomecânica avançada para executivos, médicos e empresários em Diadema - SP.
            </p>
            <div className="flex items-center gap-3 mt-2">
              <Shield className="w-4 h-4 text-gold-400" />
              <span className="text-xs text-obsidian-400 font-medium">Dados e Privacidade Protegidos por SSL</span>
            </div>
          </div>

          {/* Center Links */}
          <div className="md:col-span-3">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gold-400 mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm text-obsidian-400">
              <li><a href="#metodologia" className="hover:text-gold-400 transition-colors">Metodologia</a></li>
              <li><a href="#bento" className="hover:text-gold-400 transition-colors">Dominância Local</a></li>
              <li><a href="#qualificacao" className="hover:text-gold-400 transition-colors">Consultoria VIP</a></li>
              <li><a href="#faq" className="hover:text-gold-400 transition-colors">Perguntas</a></li>
            </ul>
          </div>

          {/* Contact Details Right */}
          <div className="md:col-span-4 flex flex-col gap-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-gold-400 mb-2">Contato do Estúdio</h4>
            
            <div className="flex items-start gap-3 text-sm text-obsidian-300">
              <MapPin className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <p>Av. Antônio Piranga, 887 - Centro</p>
                <p className="text-xs text-obsidian-400">Diadema - SP, 09911-160</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-obsidian-300">
              <Phone className="w-5 h-5 text-gold-400 shrink-0" />
              <span>(11) 94942-9027</span>
            </div>

            <div className="flex items-center gap-3 text-sm text-obsidian-300">
              <Clock className="w-5 h-5 text-gold-400 shrink-0" />
              <span>Segunda a Sexta: 06h às 22h</span>
            </div>
          </div>

        </div>

        {/* Bottom copy */}
        <div className="max-w-7xl mx-auto border-t border-obsidian-900 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-obsidian-500">
          <span>&copy; {new Date().getFullYear()} Higor Dias Personal Trainer. Todos os direitos reservados.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:underline">Políticas de Privacidade</a>
            <span>•</span>
            <a href="#" className="hover:underline">Termos de Uso</a>
          </div>
        </div>
      </footer>

    </div>
  );
}

// Technical and conversion FAQ questions & answers
const faqData = [
  {
    question: "Como funciona a avaliação biomecânica?",
    answer: "Na primeira sessão, não levantaremos pesos extremos. Realizamos um protocolo de testes físicos e fotográficos de mobilidade articular, flexibilidade e ativação neuromuscular. Mapeamos desequilíbrios na coluna, quadril e ombros para garantir que cada exercício de musculação subsequente respeite seu desenho ósseo, prevenindo lesões e maximizando resultados estéticos."
  },
  {
    question: "Atende em condomínios residenciais ou academias comerciais em Diadema?",
    answer: "Sim. O atendimento presencial pode ser realizado no estúdio privativo localizado no Centro de Diadema (Av. Antônio Piranga, 887) ou diretamente na academia do seu condomínio. O escopo geográfico é focado no Centro de Diadema e bairros adjacentes."
  },
  {
    question: "Qual o diferencial da consultoria de elite em relação ao personal tradicional?",
    answer: "Diferente de profissionais que apenas contam repetições, nossa consultoria envolve periodização científica de volume e intensidade, suporte nutricional complementar via anamnese de hábitos e acesso a um ecossistema digital para controle de cargas semanais. Se você é um profissional ocupado, otimizamos cada minuto do seu dia com rotinas de 45 a 55 minutos focadas no seu objetivo."
  },
  {
    question: "Como funciona o suporte via WhatsApp?",
    answer: "Nossos alunos têm acesso direto no chat privado para tirar dúvidas diárias sobre suplementação, ajustes na execução de exercícios (você pode filmar seus movimentos para correção remota) e adaptação de treinos por viagens corporativas ou imprevistos de agenda."
  }
];
