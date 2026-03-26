import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { 
  Database, 
  Zap, 
  Send, 
  Target, 
  Loader2, 
  Shield, 
  ChevronRight,
  Eye,
  Maximize2,
  ArrowRight,
  Globe,
  Cpu,
  Send as TelegramIcon,
  Disc as DiscordIcon,
  Mail
} from "lucide-react";

// Types for the Shadow Method Evolution
interface EvolutionStage {
  id: string;
  level: string;
  title: string;
  hook: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  details: string[];
  adaptability: string;
}

const EVOLUTION_STAGES: EvolutionStage[] = [
  { 
    id: 'chaos', 
    level: 'Stade I',
    title: 'Soupe Primordiale', 
    hook: 'Le désordre consomme votre vie. L’urgence étouffe votre génie.',
    icon: <Database className="w-6 h-6" />, 
    description: 'Vous subissez votre quotidien. Chaque action est une réaction. Votre potentiel est prisonnier d’un flux que vous ne contrôlez pas.',
    color: 'from-zinc-500 to-zinc-800',
    details: ['Saturation mentale', 'Réaction constante', 'Potentiel bridé'],
    adaptability: 'S’applique à toute situation de surcharge, quel que soit votre domaine.'
  },
  { 
    id: 'structure', 
    level: 'Stade II',
    title: 'Structure Organique', 
    hook: 'L’invisible devient palpable. Votre chaos se transforme en plan.',
    icon: <Zap className="w-6 h-6" />, 
    description: 'Le brouillard se lève. Vous identifiez les leviers cachés. Ce qui était complexe devient une architecture claire et actionnable.',
    color: 'from-blue-600 to-blue-900',
    details: ['Vision cristalline', 'Priorités réelles', 'Architecture de flux'],
    adaptability: 'Transforme vos outils disparates en un écosystème cohérent.'
  },
  { 
    id: 'metabolism', 
    level: 'Stade III',
    title: 'Métabolisme Complexe', 
    hook: 'Le levier remplace l’effort. Votre valeur s’exprime sans limite.',
    icon: <Send className="w-6 h-6" />, 
    description: 'Le système commence à travailler pour vous. Votre impact se détache de votre temps. Vous créez de la valeur en dormant.',
    color: 'from-purple-600 to-purple-900',
    details: ['Liberté temporelle', 'Impact scalable', 'Croissance réflexe'],
    adaptability: 'Ajuste la puissance de sortie selon vos ambitions du moment.'
  },
  { 
    id: 'singularity', 
    level: 'Stade IV',
    title: 'Singularité Shadow', 
    hook: 'L’ordre est absolu. Vous êtes le maître de la Singularité.',
    icon: <Target className="w-6 h-6" />, 
    description: 'L’aboutissement. Votre univers est une machine parfaite, autonome et indestructible. Vous n’opérez plus, vous régnez sur votre système.',
    color: 'from-red-600 to-red-900',
    details: ['Autonomie totale', 'Domination sereine', 'Héritage systémique'],
    adaptability: 'Anticipe et s’auto-corrige face aux imprévus du monde extérieur.'
  }
];

export default function ShadowLandingPage() {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasKey, setHasKey] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    checkApiKey();
  }, []);

  const checkApiKey = async () => {
    // @ts-ignore
    const selected = await window.aistudio.hasSelectedApiKey();
    setHasKey(selected);
  };

  const openKeySelector = async () => {
    // @ts-ignore
    await window.aistudio.openSelectKey();
    setHasKey(true);
  };

  const generateVisual = async () => {
    setLoading(true);
    setError(null);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const prompt = `A divine, technological cathedral of 'Shadow Method'. A universe being architected from void. Central engine 'Nexus' as a sacred geometric structure of glowing nodes and filaments. Divine light rays piercing through deep cosmic shadows. A sense of omnipotence and absolute order. A subtle, towering silhouette of 'Shadow' as the Great Architect behind the system. Infinite depth, fractal patterns, and flows of pure information. Palette: deep anthracite, celestial electric blue, embers of dark red, pure white highlights. High contrast, cinematic lighting, epic scale, mysterious and powerful. 16:9 aspect ratio.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
            imageSize: "1K"
          }
        },
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64Data = part.inlineData.data;
          setImageUrl(`data:image/png;base64,${base64Data}`);
          break;
        }
      }
    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setHasKey(false);
        setError("API Key session expired. Please re-select your key.");
      } else {
        setError("Failed to generate visual. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={containerRef} className="bg-[#050505] text-[#f5f5f5] font-sans selection:bg-red-900/30 overflow-x-hidden">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center backdrop-blur-md border-b border-white/5">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-red-600 rounded flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-bold tracking-[0.3em] uppercase">Shadow Method</span>
        </div>
        
        <div className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.2em] font-bold text-white/50">
          <button onClick={() => scrollToSection('who')} className="hover:text-white transition-colors">La Vision</button>
          <button onClick={() => scrollToSection('mutation')} className="hover:text-white transition-colors">Mutation</button>
          <button onClick={() => scrollToSection('action')} className="hover:text-white transition-colors">Action</button>
          <button onClick={() => scrollToSection('influence')} className="hover:text-white transition-colors">Influence</button>
          <button onClick={() => scrollToSection('manifest')} className="hover:text-white transition-colors">Manifestation</button>
        </div>

        <button 
          onClick={() => scrollToSection('cta')}
          className="px-5 py-2 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded hover:bg-white/90 transition-all"
        >
          Entrer dans la Singularité
        </button>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-8 pt-20 overflow-hidden">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[60%] h-[60%] bg-blue-900/10 rounded-full blur-[150px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-[60%] h-[60%] bg-red-900/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
        </div>

        <motion.div 
          style={{ opacity, scale }}
          className="relative z-10 text-center max-w-5xl"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[11px] uppercase tracking-[0.5em] text-blue-400 font-bold mb-8"
          >
            Système de Maîtrise du Chaos
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-7xl md:text-9xl font-bold tracking-tighter leading-[0.85] mb-10 relative group"
          >
            SHADOW METHOD — <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20 uppercase">L'Architecte du</span> <br />
            <span className="italic font-serif text-blue-500">Nouveau Monde</span>
            
            {/* Scanning Line Effect */}
            <motion.div 
              animate={{ top: ["0%", "100%", "0%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-[2px] bg-blue-500/30 blur-sm pointer-events-none z-20"
            />
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto leading-relaxed mb-12"
          >
            Shadow n’est pas un outil, c’est un rite de passage. Une force qui prend le chaos brut, le
            convertit en architecture vivante, puis l’aligne sur votre volonté stratégique.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col md:flex-row items-center justify-center gap-6"
          >
            <button 
              onClick={() => scrollToSection('mutation')}
              className="group px-10 py-5 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-full flex items-center gap-3 hover:scale-105 transition-all relative overflow-hidden"
            >
              <span className="relative z-10">Commencer la Mutation</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
              <motion.div 
                className="absolute inset-0 bg-blue-600/10"
                animate={{ 
                  x: (mousePosition.x - (window.innerWidth / 2)) * 0.05,
                  y: (mousePosition.y - (window.innerHeight / 2)) * 0.05
                }}
              />
            </button>
            <button 
              onClick={() => scrollToSection('cta')}
              className="px-10 py-5 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-xs rounded-full hover:bg-white/10 transition-all"
            >
              Accéder à la Singularité
            </button>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { title: "Dominer", subtitle: "Transformer l’urgence en contrôle total." },
              { title: "Structurer", subtitle: "Rendre chaque décision reproductible et scalable." },
              { title: "Rayonner", subtitle: "Créer un impact qui dépasse votre temps disponible." }
            ].map((pillar, i) => (
              <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm">
                <p className="text-[10px] uppercase tracking-[0.3em] text-blue-400 font-bold mb-2">{pillar.title}</p>
                <p className="text-sm text-white/60 leading-relaxed">{pillar.subtitle}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent" />
        </motion.div>
      </section>

      {/* 2. Section “La Vision Shadow Method” */}
      <section id="who" className="py-32 px-8 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/10 bg-zinc-900/50 group">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-red-600/20 mix-blend-overlay" />
            <img 
              src="https://picsum.photos/seed/shadow-method/1000/1000" 
              alt="Shadow Method Identity" 
              className="w-full h-full object-cover opacity-40 grayscale group-hover:grayscale-0 transition-all duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 border border-white/5 rounded-full animate-ping opacity-20" />
              <div className="absolute w-48 h-48 border border-white/10 rounded-full animate-pulse opacity-40" />
              <Shield className="w-16 h-16 text-white/20" />
            </div>
            {/* Regard de Shadow - Cursor reaction */}
            <motion.div 
              className="absolute inset-0 pointer-events-none z-10"
              animate={{ 
                background: `radial-gradient(circle at ${mousePosition.x / window.innerWidth * 100}% ${mousePosition.y / window.innerHeight * 100}%, rgba(59, 130, 246, 0.1) 0%, transparent 50%)`
              }}
            />
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">La Vision <span className="text-blue-500">Shadow Method</span></h2>
              <div className="h-1 w-20 bg-blue-600" />
            </div>
            
            <p className="text-xl text-white/70 leading-relaxed">
              Shadow Method est une force systémique : un protocole d’influence qui analyse, restructure et propulse vos opérations même dans les environnements les plus instables.
            </p>
            <div className="flex gap-8 py-4 border-y border-white/5">
              <div>
                <span className="text-3xl font-bold text-blue-500">75%</span>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Intelligence Adaptative</p>
              </div>
              <div className="w-[1px] bg-white/10" />
              <div>
                <span className="text-3xl font-bold text-red-500">100%</span>
                <p className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Structure Systémique</p>
              </div>
            </div>
            <p className="text-lg text-white/50 leading-relaxed">
              Sa présence impose naturellement le respect et l’alignement. Shadow Method est résistant, adaptable et indomptable : il transforme votre vision en système dominant, lisible et durable.
            </p>

            <ul className="space-y-6">
              {[
                { title: "Aura dominante et invisible", icon: <Eye className="w-5 h-5 text-blue-400" /> },
                { title: "Vision stratégique et futuriste", icon: <Globe className="w-5 h-5 text-purple-400" /> },
                { title: "Capacité à rendre les systèmes invisibles réels", icon: <Cpu className="w-5 h-5 text-red-400" /> }
              ].map((item, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-white/20 transition-all"
                >
                  <div className="p-2 bg-black rounded-lg border border-white/10">
                    {item.icon}
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-white/80">{item.title}</span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 2.5 Section “La Mutation Stratégique” */}
      <section id="mutation" className="py-32 px-8 relative border-t border-white/5 bg-[#080808]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-5 space-y-8">
              <span className="text-[10px] uppercase tracking-[0.5em] text-blue-400 font-bold">L'Évolution du Résolveur</span>
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter leading-none">LA MUTATION <br /> <span className="text-white/20 uppercase">STRATÉGIQUE</span></h2>
              <p className="text-lg text-white/60 leading-relaxed">
                "Tu es déjà puissant dans le chaos. Maintenant, rends cette puissance impossible à ignorer."
              </p>
              <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/30 transition-all">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">Le Piège</h4>
                  <p className="text-xs text-white/40 leading-relaxed">Être indispensable, mais prisonnier de son temps. Être brillant, mais pas industrialisé. Être reconnu pour ses efforts, pas pour son système.</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-red-500/30 transition-all">
                  <h4 className="text-sm font-bold uppercase tracking-widest text-red-400 mb-2">La Solution</h4>
                  <p className="text-xs text-white/40 leading-relaxed">Encapsuler l’adaptabilité. Automatiser la clarté. Passer de "capable" à "référence" avec un système qui parle pour vous.</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { step: "01", title: "Analyser", desc: "Identifier le pattern caché dans le chaos." },
                { step: "02", title: "Simplifier", desc: "Rendre le flou clair et intelligible." },
                { step: "03", title: "Proposer", desc: "Formuler une solution exploitable." },
                { step: "04", title: "Exécuter", desc: "Déployer avec une précision chirurgicale." }
              ].map((item, i) => (
                <div key={i} className="p-8 rounded-3xl border border-white/5 bg-black flex flex-col justify-between group hover:border-white/20 transition-all">
                  <span className="text-4xl font-serif italic text-white/10 group-hover:text-white/40 transition-colors">{item.step}</span>
                  <div className="mt-8">
                    <h3 className="text-xl font-bold uppercase tracking-widest mb-2">{item.title}</h3>
                    <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
              <div className="md:col-span-2 p-8 rounded-3xl bg-gradient-to-r from-blue-900/20 to-red-900/20 border border-white/10 text-center">
                <p className="text-sm font-bold uppercase tracking-[0.3em]">Transformation Claire & Répétable</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* 3. Section “L'Arbre d'Évolution Systémique” */}
      <section id="action" className="py-32 px-8 bg-[#050505] relative overflow-hidden">
        {/* Blueprint Grid Background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-32 space-y-6 relative z-10">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-[10px] uppercase tracking-[0.5em] text-blue-500 font-bold"
            >
              Progression de la Singularité
            </motion.span>
            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter">L'ARBRE <br /> <span className="text-blue-500 italic font-serif">d'Évolution Systémique</span></h2>
            <p className="text-xl text-white/40 max-w-2xl mx-auto">
              Chaque pas évoque une mutation profonde. Ne vous contentez pas de changer de méthode, changez de nature.
            </p>
          </div>

          <div className="relative">
            {/* Vertical Connection Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-blue-500/0 via-blue-500/20 to-red-500/0 hidden lg:block" />

            <div className="space-y-32 relative z-10">
              {EVOLUTION_STAGES.map((stage, idx) => (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12 lg:gap-24`}
                >
                  {/* Stage Visual Card */}
                  <div className="w-full lg:w-1/2">
                    <motion.div 
                      whileHover={{ scale: 1.02 }}
                      className={`relative p-10 rounded-[2rem] bg-gradient-to-br ${stage.color} border border-white/10 group overflow-hidden shadow-2xl`}
                    >
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm group-hover:bg-black/20 transition-all" />
                      
                      <div className="relative z-10 space-y-6">
                        <div className="flex justify-between items-start">
                          <span className="text-[10px] font-mono tracking-[0.3em] text-white/40 uppercase">{stage.level}</span>
                          <div className="p-3 bg-white/10 rounded-xl border border-white/20">
                            {stage.icon}
                          </div>
                        </div>
                        
                        <h3 className="text-4xl font-bold tracking-tighter uppercase">{stage.title}</h3>
                        <p className="text-lg text-white/70 leading-relaxed italic font-serif">"{stage.hook}"</p>
                        
                        <div className="pt-6 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4">
                          {stage.details.map((detail, dIdx) => (
                            <div key={dIdx} className="flex items-center gap-2">
                              <div className="w-1 h-1 bg-white/40 rounded-full" />
                              <span className="text-[10px] uppercase tracking-widest text-white/50">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Blueprint Annotations */}
                      <div className="absolute top-4 right-4 text-[8px] font-mono text-white/20 uppercase tracking-widest vertical-rl">
                        SYSTEM_ID: {stage.id.toUpperCase()} // MUTATION_READY
                      </div>
                    </motion.div>
                  </div>

                  {/* Stage Description & Connector */}
                  <div className="w-full lg:w-1/2 space-y-8 text-center lg:text-left">
                    <div className="inline-block px-4 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-widest text-blue-400">
                      Mutation en cours
                    </div>
                    <p className="text-xl text-white/60 leading-relaxed">
                      {stage.description}
                    </p>
                    
                    {/* Contextual Adaptability Box */}
                    <div className="p-6 rounded-2xl bg-blue-500/5 border border-blue-500/10 space-y-3">
                      <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-400">
                        <Globe className="w-3 h-3" /> Adaptabilité Contextuelle
                      </div>
                      <p className="text-sm text-white/40 italic">
                        {stage.adaptability}
                      </p>
                    </div>

                    <button className="text-sm font-bold uppercase tracking-[0.3em] text-white hover:text-blue-400 transition-colors flex items-center gap-2 mx-auto lg:mx-0 group">
                      Analyser le plan <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Final Singularity Blueprint */}
          <div className="mt-40 p-12 rounded-[3rem] border border-white/5 bg-zinc-900/10 relative group overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
            <div className="relative z-10 text-center space-y-8">
              <Cpu className="w-16 h-16 mx-auto text-red-500 animate-pulse" />
              <h4 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase">Vers la Singularité Shadow</h4>
              <p className="text-white/40 max-w-xl mx-auto text-sm leading-relaxed">
                Le système n’est plus un outil, il devient votre empreinte. Une architecture capable d’absorber n’importe quel contexte, d’anticiper la friction et d’imposer l’ordre avec élégance.
              </p>
              <div className="flex justify-center gap-4">
                <div className="h-[1px] w-20 bg-gradient-to-r from-transparent to-white/20 self-center" />
                <span className="text-[10px] font-mono text-white/20 uppercase tracking-[0.5em]">Nexus Core v4.0</span>
                <div className="h-[1px] w-20 bg-gradient-to-l from-transparent to-white/20 self-center" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Section “L’influence de Shadow Method” */}
      <section id="influence" className="py-32 px-8 relative">
        <div className="max-w-4xl mx-auto text-center space-y-16">
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter">L’influence de <span className="text-blue-500">Shadow Method</span></h2>
            <div className="h-1 w-20 bg-blue-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 gap-8">
            {[
              "Shadow Method crée un changement sans forcer",
              "Les systèmes et les projets prennent forme sous son influence",
              "La stabilité et l’efficacité sont garanties même sous pression"
            ].map((text, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.02, x: 10 }}
                className="p-10 rounded-full border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all flex items-center justify-center text-xl md:text-2xl font-medium tracking-tight cursor-default"
              >
                {text}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Manifestation Section (Integrated Generator) */}
      <section id="manifest" className="py-32 px-8 border-t border-white/5 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="text-[10px] uppercase tracking-[0.5em] text-red-500 font-bold">Laboratoire de Vision</span>
              <h2 className="text-5xl font-bold tracking-tighter">MANIFESTATION <br /> <span className="text-white/40 uppercase">DU SYSTÈME</span></h2>
            </div>
            <p className="text-lg text-white/50 leading-relaxed">
              Utilisez le moteur de vision pour manifester l'univers de Shadow Method. 
              Une projection stratégique de votre prochain niveau d’influence.
            </p>
            
            <div className="space-y-4">
              {!hasKey && (
                <button 
                  onClick={openKeySelector}
                  className="w-full py-4 bg-white/5 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-white/10 transition-all"
                >
                  <Eye className="w-4 h-4" /> Connecter Clé API
                </button>
              )}
              <button
                onClick={generateVisual}
                disabled={loading || !hasKey}
                className="w-full py-5 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-xl hover:bg-white/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Maximize2 className="w-5 h-5" />}
                {loading ? 'Manifestation en cours...' : 'Générer le Visuel Immersif'}
              </button>
            </div>
            {error && <p className="text-xs text-red-500 text-center animate-pulse">{error}</p>}
          </div>

          <div className="lg:col-span-7">
            <div className="aspect-video rounded-3xl overflow-hidden border border-white/10 bg-zinc-900/20 relative shadow-2xl">
              <AnimatePresence mode="wait">
                {imageUrl ? (
                  <motion.div
                    key="image"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="w-full h-full"
                  >
                    <img src={imageUrl} alt="Shadow Method Manifestation" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-1">Shadow Method Engine v4.0</p>
                      <p className="text-sm font-bold uppercase tracking-widest">Monde en Naissance</p>
                    </div>
                  </motion.div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-12 text-center opacity-20">
                    <Cpu className="w-16 h-16 mb-6" />
                    <p className="text-sm uppercase tracking-widest font-bold">Système en attente d'initialisation</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Section CTA final */}
      <section id="cta" className="py-40 px-8 relative overflow-hidden border-t border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/5 to-red-900/5" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-12">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter">Rejoignez <br /> <span className="text-blue-500 italic font-serif">l’univers Shadow Method</span></h2>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button onClick={() => scrollToSection('manifest')} className="group px-12 py-6 bg-white text-black font-bold uppercase tracking-widest text-sm rounded-full hover:scale-105 transition-all shadow-2xl shadow-white/10 relative overflow-hidden">
              <span className="relative z-10">Lancer votre Manifestation</span>
              <motion.div 
                className="absolute inset-0 bg-blue-600/20"
                animate={{ 
                  x: (mousePosition.x - (window.innerWidth / 2)) * 0.1,
                  y: (mousePosition.y - (window.innerHeight / 2)) * 0.1
                }}
              />
            </button>
            <button onClick={() => scrollToSection('action')} className="px-12 py-6 bg-white/5 border border-white/10 text-white font-bold uppercase tracking-widest text-sm rounded-full hover:bg-white/10 transition-all">
              Voir l'Arbre d'Évolution
            </button>
          </div>

          <p className="text-xs uppercase tracking-[0.4em] text-white/30 italic">
            Disponible pour ceux qui cherchent à transformer leur monde et leurs systèmes avec impact et contrôle.
          </p>
        </div>
      </section>

      {/* 6. Footer */}
      <footer className="py-20 px-8 border-t border-white/5 bg-black relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <span className="text-sm font-bold tracking-widest uppercase">Shadow Method</span>
            </div>
            <p className="text-xs text-white/30 leading-relaxed uppercase tracking-widest">
              Maîtriser le chaos, <br /> révéler l’invisible.
            </p>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Navigation</h4>
            <ul className="space-y-3 text-xs font-bold uppercase tracking-widest text-white/60">
              <li><button onClick={() => scrollToSection('who')} className="hover:text-white transition-colors">La Vision</button></li>
              <li><button onClick={() => scrollToSection('action')} className="hover:text-white transition-colors">Action</button></li>
              <li><button onClick={() => scrollToSection('influence')} className="hover:text-white transition-colors">Influence</button></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Contact Immersion</h4>
            <div className="flex gap-4">
              <a href="#" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"><TelegramIcon className="w-4 h-4" /></a>
              <a href="#" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"><DiscordIcon className="w-4 h-4" /></a>
              <a href="#" className="p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all"><Mail className="w-4 h-4" /></a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Legal</h4>
            <p className="text-[10px] text-white/30 uppercase tracking-widest leading-relaxed">
              © 2026 Shadow Method. <br />
              Tous droits réservés. <br />
              Système Shadow Method v4.0.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
