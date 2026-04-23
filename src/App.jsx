import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Home, LayoutDashboard, MapPinned, FileBadge, Gift, 
  AlertOctagon, GraduationCap, Bell, Settings, User, Car, 
  TrendingUp, ShieldCheck, Map, Camera, CheckCircle, Clock, Smartphone, Lock, LogOut, ChevronRight, Mail, Search, Navigation2, Leaf, Plus, Fuel, Maximize, Minimize, ExternalLink, MessageSquare, Filter, MapPin, ThumbsUp, Activity, Users, Shield, Trophy, Star, Navigation, FileCheck, Moon, Sun
} from 'lucide-react';

// --- COMPONENTES UI REUTILIZABLES ---

const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 p-6 ${className}`}>
    {children}
  </div>
);

const ProgressBar = ({ progress, colorClass = 'bg-blue-600', trackClass = 'bg-slate-200' }) => (
  <div className={`w-full ${trackClass} rounded-full h-2.5 mt-2`}>
    <div className={`${colorClass} h-2.5 rounded-full`} style={{ width: `${progress}%` }}></div>
  </div>
);

// --- COMPONENTE SPLASH CURSOR (EFECTO FLUIDO) ---
const SplashCursor = ({ COLOR = "#7f0bee" }) => {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    let lastPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const hexToRgb = (hex) => {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
      return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
      } : { r: 127, g: 11, b: 238 }; 
    };
    const rgb = hexToRgb(COLOR);

    const handleMouseMove = (e) => {
      const dx = e.clientX - lastPos.x;
      const dy = e.clientY - lastPos.y;
      lastPos = { x: e.clientX, y: e.clientY };

      const speed = Math.sqrt(dx * dx + dy * dy);
      const count = Math.min(Math.floor(speed / 1.5), 15); 

      for (let i = 0; i < count; i++) {
        particles.push({
          x: e.clientX,
          y: e.clientY,
          vx: (dx * 0.15) + (Math.random() - 0.5) * 6,
          vy: (dy * 0.15) + (Math.random() - 0.5) * 6,
          life: 1,
          size: Math.random() * 25 + 10 
        });
      }
    };

    const handleTouchMove = (e) => {
      if(e.touches.length > 0) {
        handleMouseMove({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'screen'; 

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.025; 
        p.size *= 0.95;  
        
        p.vx += (Math.random() - 0.5) * 0.5;
        p.vy += (Math.random() - 0.5) * 0.5;

        if (p.life <= 0 || p.size < 0.5) {
          particles.splice(i, 1);
          i--;
          continue;
        }

        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        gradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${p.life * 0.8})`);
        gradient.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
        
        ctx.fillStyle = gradient;
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [COLOR]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[9999] pointer-events-none mix-blend-screen" />;
};

// --- COMPONENTE SILK BACKGROUND ---
const SilkBackground = ({ color = "#93c5fd", speed = 5 }) => {
  const canvasRef = React.useRef(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += speed * 0.0015;

      const waveCount = 5;
      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath();
        ctx.moveTo(0, canvas.height);
        
        for (let x = 0; x <= canvas.width; x += 30) {
          const y = (canvas.height * 0.3) 
            + Math.sin(x * 0.002 + time + i * 0.6) * 120 
            + Math.sin(x * 0.001 + time * 0.8 + i) * 80
            + i * (canvas.height * 0.15); 
          
          ctx.lineTo(x, y);
        }
        
        ctx.lineTo(canvas.width, canvas.height);
        ctx.lineTo(0, canvas.height);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, color);
        gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = gradient;
        ctx.globalAlpha = 0.12 + (i * 0.02); 
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(draw);
    };
    
    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [color, speed]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

// --- COMPONENTE HYPERSPEED ---
const HyperspeedBackground = () => {
  const streaks = React.useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => {
      const left = Math.random() * 100;
      const delay = Math.random() * 2; 
      const duration = 0.4 + Math.random() * 0.8; 
      const height = 40 + Math.random() * 120;
      const colors = ['bg-blue-500', 'bg-cyan-400', 'bg-blue-300', 'bg-indigo-400'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      return (
        <div
          key={i}
          className={`absolute w-[2px] rounded-full ${color} shadow-[0_0_15px_currentColor]`}
          style={{
            left: `${left}%`,
            top: '-20vh',
            height: `${height}px`,
            opacity: 0,
            animation: `streakDrop ${duration}s linear infinite`,
            animationDelay: `${delay}s`,
          }}
        />
      );
    });
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
       <div 
         className="absolute inset-0 flex justify-center items-start"
         style={{ perspective: '800px' }}
       >
         <div 
           className="w-[200vw] h-[200vh] absolute top-[-50vh]"
           style={{ transform: 'rotateX(60deg)', transformOrigin: 'top center' }}
         >
           {streaks}
         </div>
       </div>
    </div>
  );
};

// --- LANDING PAGE INSTITUCIONAL ---
const LandingPageView = ({ onOpenLogin }) => {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans overflow-x-hidden animate-fade-in">
      <header className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-40 px-6 py-4 flex items-center justify-between transition-all text-white">
        <div className="flex items-center gap-2 text-white font-black text-2xl tracking-tight">
          <MapPinned size={32} className="text-blue-500" />
          Vía360 <span className="text-slate-400 font-light text-lg hidden sm:inline">| MTC Perú</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-medium text-slate-300 text-sm">
          <a href="#sobre-nosotros" className="hover:text-blue-400 transition-colors">Sobre el Sistema</a>
          <a href="#servicios" className="hover:text-blue-400 transition-colors">Servicios Digitales</a>
          <a href="#seguridad-vial" className="hover:text-blue-400 transition-colors">Seguridad Vial</a>
        </nav>
        <button 
          onClick={onOpenLogin}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-blue-500 transition-colors shadow-lg shadow-blue-600/30 flex items-center gap-2"
        >
          <User size={16} /> Iniciar Sesión
        </button>
      </header>

      <main className="flex-1 mt-16">
        <section className="relative pt-32 pb-40 px-6 lg:px-20 overflow-hidden bg-slate-950 min-h-[90vh] flex items-center">
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80" 
              alt="Autopista moderna" 
              className="w-full h-full object-cover opacity-10"
            />
          </div>
          <HyperspeedBackground />
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/80"></div>
          <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950"></div>
          <div className="absolute inset-0 z-0 bg-slate-950/40"></div>

          <div className="relative z-10 max-w-4xl mx-auto text-center mt-8">
            <div 
              className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm animate-blur-reveal"
              style={{ animationDelay: '0.2s' }}
            >
              <ShieldCheck size={14} /> Plataforma Oficial del Estado
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-lg flex flex-wrap justify-center gap-x-4 gap-y-2">
              <span className="inline-block animate-blur-reveal" style={{ animationDelay: '0.4s' }}>La evolución del</span>
              <span className="inline-block animate-blur-reveal text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300" style={{ animationDelay: '0.6s' }}>tránsito inteligente</span>
              <span className="inline-block animate-blur-reveal" style={{ animationDelay: '0.8s' }}>en el Perú</span>
            </h1>
            
            <p 
              className="text-xl md:text-2xl text-slate-300 font-light mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md animate-blur-reveal" 
              style={{ animationDelay: '1s' }}
            >
              Vía360 centraliza tus trámites, clasifica tu experiencia al volante y te guía por rutas seguras usando Inteligencia Artificial.
            </p>
            
            <div 
              className="flex flex-col sm:flex-row justify-center gap-4 animate-blur-reveal" 
              style={{ animationDelay: '1.2s' }}
            >
              <button 
                onClick={onOpenLogin}
                className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-500 transition-all shadow-[0_0_40px_rgba(37,99,235,0.6)] flex items-center justify-center gap-2"
              >
                Ingresar a mi Perfil <ChevronRight size={20} />
              </button>
              <a href="#servicios" className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all text-center">
                Conoce más
              </a>
            </div>
          </div>
        </section>

        <section id="sobre-nosotros" className="py-24 px-6 lg:px-20 bg-white relative z-20">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-6 leading-tight">
                Modernizando la movilidad urbana desde el <span className="text-blue-600">MTC</span>
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                El Ministerio de Transportes y Comunicaciones ha desarrollado Vía360 como un ecosistema digital para transformar la cultura vial. Evaluamos continuamente el desempeño de los conductores para otorgar beneficios según su confiabilidad y experiencia.
              </p>
              <ul className="space-y-4">
                {[
                  'Niveles institucionales basados en tu comportamiento.',
                  'Asistencia de navegación en tiempo real impulsada por IA.',
                  'Comunidad colaborativa para reporte de incidencias.'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle className="text-emerald-500 mt-1 flex-shrink-0" size={20} />
                    <span className="text-slate-700 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-8 md:gap-12 items-center">
              <img 
                src="https://i.ibb.co/CpXq4xxD/Chat-GPT-Image-21-abr-2026-11-18-52-a-m.png" 
                alt="Sistema MTC 2" 
                className="rounded-3xl shadow-2xl w-full h-80 md:h-96 object-cover transform md:-translate-y-8 hover:scale-105 transition-transform duration-500" 
              />
              <img 
                src="https://i.ibb.co/VYG7MVNn/Chat-GPT-Image-21-abr-2026-11-38-57-a-m.png" 
                alt="Sistema MTC 1" 
                className="rounded-3xl shadow-2xl w-full h-80 md:h-96 object-cover mt-12 md:mt-20 hover:scale-105 transition-transform duration-500" 
              />
            </div>
          </div>
        </section>

        <section id="servicios" className="py-24 px-6 lg:px-20 bg-slate-50 border-t border-slate-200">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">Todo lo que necesitas, en un solo lugar</h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-lg">Una suite completa de herramientas diseñadas para facilitarte la vida frente al volante.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  customIcon: (
                    <div className="relative">
                      <User size={36} className="text-blue-600" />
                      <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm border border-blue-100">
                        <Car size={16} className="text-blue-700" />
                      </div>
                    </div>
                  ),
                  title: 'Perfil Vial', 
                  desc: 'Conoce tu nivel de experiencia, tu calificación promedio y desbloquea permisos institucionales.', 
                  bg: 'bg-gradient-to-br from-blue-50 to-blue-100', border: 'border-blue-200' 
                },
                { 
                  customIcon: (
                    <div className="relative">
                      <Map size={36} className="text-emerald-600" />
                      <div className="absolute -top-3 -right-2 animate-bounce">
                        <MapPin size={24} className="text-rose-500 fill-rose-500/20" />
                      </div>
                    </div>
                  ),
                  title: 'Mapa Inteligente', 
                  desc: 'Evita el tráfico con predicciones de IA y encuentra las rutas más rápidas o ecológicas.', 
                  bg: 'bg-gradient-to-br from-emerald-50 to-emerald-100', border: 'border-emerald-200' 
                },
                { 
                  customIcon: (
                    <div className="relative">
                      <FileBadge size={36} className="text-amber-600" />
                      <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm border border-amber-100">
                        <CheckCircle size={16} className="text-amber-700" />
                      </div>
                    </div>
                  ),
                  title: 'Trámites MTC', 
                  desc: 'Gestiona tu licencia electrónica, revisa tu SOAT e infracciones sin hacer filas.', 
                  bg: 'bg-gradient-to-br from-amber-50 to-amber-100', border: 'border-amber-200' 
                },
                { 
                  customIcon: (
                    <div className="relative">
                      <Users size={36} className="text-purple-600" />
                      <div className="absolute -top-2 -right-3 bg-white rounded-full p-1 shadow-sm border border-purple-100 animate-pulse">
                        <MessageSquare size={16} className="text-purple-700 fill-purple-700/20" />
                      </div>
                    </div>
                  ),
                  title: 'Comunidad Vial', 
                  desc: 'Reporta accidentes o tráfico pesado y ayuda a otros conductores en tiempo real.', 
                  bg: 'bg-gradient-to-br from-purple-50 to-purple-100', border: 'border-purple-200' 
                },
              ].map((srv, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                  <div className={`w-16 h-16 rounded-2xl ${srv.bg} border ${srv.border} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    {srv.customIcon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3">{srv.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm">{srv.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="seguridad-vial" className="py-24 px-6 lg:px-20 bg-blue-900 text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)', backgroundSize: '30px 30px' }}></div>
          <div className="max-w-6xl mx-auto relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2">
              <div className="inline-flex items-center gap-2 bg-blue-800 text-blue-200 px-3 py-1 rounded-full text-sm font-bold mb-4">
                <Activity size={16} /> Resultados en Tiempo Real
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Construyendo calles más seguras para todos</h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Nuestra plataforma de educación vial y nuestro sistema de reportes ciudadanos están logrando un impacto medible en la disminución de accidentes a nivel nacional.
              </p>
              <button 
                onClick={onOpenLogin}
                className="bg-white text-blue-900 px-6 py-3 rounded-full font-bold hover:bg-blue-50 transition-colors"
              >
                Únete a la estadística positiva
              </button>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-6 w-full">
              <div className="bg-blue-800/50 backdrop-blur-md p-6 rounded-2xl border border-blue-700/50 text-center">
                <Shield className="text-emerald-400 mx-auto mb-3" size={32} />
                <h4 className="text-4xl font-black text-white mb-1">-24%</h4>
                <p className="text-blue-200 text-sm">Accidentes en Zonas Urbanas</p>
              </div>
              <div className="bg-blue-800/50 backdrop-blur-md p-6 rounded-2xl border border-blue-700/50 text-center">
                <TrendingUp className="text-amber-400 mx-auto mb-3" size={32} />
                <h4 className="text-4xl font-black text-white mb-1">+15%</h4>
                <p className="text-blue-200 text-sm">Fluidez de Tráfico</p>
              </div>
              <div className="bg-blue-800/50 backdrop-blur-md p-6 rounded-2xl border border-blue-700/50 text-center col-span-2">
                <Users className="text-blue-400 mx-auto mb-3" size={32} />
                <h4 className="text-4xl font-black text-white mb-1">1.2 Millones</h4>
                <p className="text-blue-200 text-sm">Conductores Registrados y Evaluados</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-slate-400 py-12 px-6 lg:px-20 border-t border-slate-900">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-white font-bold text-xl">
            <MapPinned size={24} className="text-blue-500" />
            Vía360
          </div>
          <div className="text-sm text-center md:text-left">
            &copy; 2026 Ministerio de Transportes y Comunicaciones del Perú. Todos los derechos reservados.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Soporte</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- DATA PARA NIVELES INSTITUCIONALES ---
const nivelesRecompensas = [
  {
    nombre: 'Inicial',
    reqViajes: '0 - 50',
    reqCalificacion: '4.0+',
    licenciaRef: 'A-I',
    color: 'text-slate-500',
    bg: 'bg-slate-100',
    border: 'border-slate-400',
    icon: Shield,
    beneficios: ['Acceso básico a la plataforma', 'Reporte de incidencias ciudadano', 'Navegación estándar']
  },
  {
    nombre: 'Operador Básico',
    reqViajes: '51 - 200',
    reqCalificacion: '4.2+',
    licenciaRef: 'A-IIa',
    color: 'text-emerald-600',
    bg: 'bg-emerald-100/50',
    border: 'border-emerald-500',
    icon: Activity,
    beneficios: ['Prioridad baja en atención virtual', '10% Dscto. en Trámites MTC', 'Navegación predictiva básica']
  },
  {
    nombre: 'Operador Intermedio',
    reqViajes: '201 - 500',
    reqCalificacion: '4.5+',
    licenciaRef: 'A-IIb',
    color: 'text-blue-600',
    bg: 'bg-blue-100/50',
    border: 'border-blue-500',
    icon: CheckCircle,
    beneficios: ['Prioridad media en atención', '20% Dscto. en Trámites MTC', 'Alerta temprana de tráfico']
  },
  {
    nombre: 'Profesional',
    reqViajes: '501 - 1000',
    reqCalificacion: '4.7+',
    licenciaRef: 'A-IIIa / A-IIIb',
    color: 'text-indigo-600',
    bg: 'bg-indigo-100',
    border: 'border-indigo-500',
    icon: Star,
    beneficios: ['Prioridad ALTA en asignaciones y trámites', '30% Dscto. en Trámites', '1 Curso MTC gratuito al año']
  },
  {
    nombre: 'Experto Certificado',
    reqViajes: '1000+',
    reqCalificacion: '4.9+',
    licenciaRef: 'A-IIIc',
    color: 'text-amber-500',
    bg: 'bg-amber-100',
    border: 'border-amber-500',
    icon: Trophy,
    beneficios: ['Atención VIP 24/7 inmediata', 'Trámites MTC 100% gratuitos', 'Seguro contra accidentes básico incluido']
  }
];

// --- VISTAS INTERNAS ---

const DashboardView = ({ userName }) => (
  <div className="space-y-6 animate-fade-in">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Hola, {userName || 'Conductor'}</h2>
        <p className="text-slate-500">Estado general de tu perfil y clasificación operativa.</p>
      </div>
      <div className="flex gap-2">
        <span className="bg-indigo-100 text-indigo-800 text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-sm">
          <Car size={14} className="mr-1.5" /> Placa: 7935-9K
        </span>
        <span className="bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center shadow-sm">
          <FileCheck size={14} className="mr-1.5 text-emerald-400" /> Licencia Valida
        </span>
      </div>
    </div>

    <Card className="bg-gradient-to-br from-indigo-700 to-blue-900 text-white border-none relative overflow-hidden shadow-xl shadow-blue-900/20 p-0">
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
        <Award size={300} className="-mt-16 -mr-16 text-white" />
      </div>
      
      <div className="relative z-10 p-6 md:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12">
        <div className="lg:w-1/2 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 bg-white/20 text-blue-100 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 backdrop-blur-sm border border-white/10">
              <Shield size={14} /> Nivel de Desempeño Actual
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-white leading-none">Profesional</h3>
            <p className="text-indigo-200 text-sm mt-2 font-medium">Asociado a Licencia Tipo: <strong className="text-white bg-white/10 px-2 py-0.5 rounded">A-IIb</strong></p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">Calificación Promedio</p>
              <div className="flex items-center gap-2 text-2xl font-black">
                4.8 <Star size={20} className="text-amber-400 fill-amber-400" />
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10">
              <p className="text-indigo-200 text-xs font-bold uppercase tracking-wider mb-1">Viajes Realizados</p>
              <div className="flex items-center gap-2 text-2xl font-black">
                642 <Navigation size={20} className="text-blue-300" />
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-12">
          <div className="mb-4">
            <div className="flex justify-between items-end mb-2">
              <span className="text-sm font-bold text-indigo-100">Próximo Nivel: <strong className="text-amber-400 text-lg ml-1">Experto Certificado</strong></span>
              <span className="text-xs text-indigo-200 font-bold">64%</span>
            </div>
            <ProgressBar progress={64} colorClass="bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.8)]" trackClass="bg-white/20" />
          </div>
          
          <div className="bg-slate-900/40 rounded-xl p-4 mt-2">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <FileCheck size={14} /> Requisitos para avanzar
            </h4>
            <ul className="space-y-2 text-sm text-indigo-100">
              <li className="flex items-center justify-between">
                <span className="flex items-center gap-2"><CheckCircle size={14} className="text-emerald-400" /> Docs. Validados (100%)</span>
                <span className="text-emerald-400 font-bold">Completado</span>
              </li>
              <li className="flex items-center justify-between opacity-80">
                <span className="flex items-center gap-2"><Clock size={14} className="text-amber-400" /> Viajes (Meta: 1000)</span>
                <span className="font-bold">Faltan 358</span>
              </li>
              <li className="flex items-center justify-between opacity-80">
                <span className="flex items-center gap-2"><Star size={14} className="text-amber-400" /> Calificación (Meta: 4.9)</span>
                <span className="font-bold">Falta 0.1</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Card>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      <Card className="col-span-1 lg:col-span-2">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Evaluación de Comportamiento</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50">
              <tr>
                <th className="px-4 py-3 rounded-tl-lg">Fecha</th>
                <th className="px-4 py-3">Evento Registrado</th>
                <th className="px-4 py-3">Impacto en Perfil</th>
                <th className="px-4 py-3 rounded-tr-lg">Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <td className="px-4 py-3">12/04/2026</td>
                <td className="px-4 py-3">Reporte Ciudadano Útil</td>
                <td className="px-4 py-3 text-emerald-600 font-bold">Positivo</td>
                <td className="px-4 py-3"><span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs">Evaluado</span></td>
              </tr>
              <tr className="border-b border-slate-100">
                <td className="px-4 py-3">05/03/2026</td>
                <td className="px-4 py-3">Renovación de licencia A-IIb</td>
                <td className="px-4 py-3 text-emerald-600 font-bold">Documentos al día</td>
                <td className="px-4 py-3"><span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs">Validado</span></td>
              </tr>
              <tr>
                <td className="px-4 py-3">10/11/2025</td>
                <td className="px-4 py-3">Exceso de velocidad leve (Ruta 4)</td>
                <td className="px-4 py-3 text-rose-600 font-bold">Advertencia</td>
                <td className="px-4 py-3"><span className="bg-slate-100 text-slate-600 px-2 py-1 rounded-full text-xs">Subsanado</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="col-span-1 border-t-4 border-t-rose-500">
        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
          <Bell className="mr-2 text-rose-500" size={20} /> Tareas Pendientes
        </h3>
        <ul className="space-y-4">
          <li className="flex gap-3 bg-rose-50 p-3 rounded-lg border border-rose-100">
            <div className="w-2 h-2 rounded-full bg-rose-500 mt-2 shrink-0"></div>
            <div>
              <p className="text-sm font-bold text-rose-900">Vencimiento de SOAT</p>
              <p className="text-xs text-rose-700 mt-0.5">Tu SOAT (Placa 7935-9K) vence en 15 días. Es requisito para subir de nivel.</p>
            </div>
          </li>
          <li className="flex gap-3 bg-amber-50 p-3 rounded-lg border border-amber-100">
            <div className="w-2 h-2 rounded-full bg-amber-500 mt-2 shrink-0"></div>
            <div>
              <p className="text-sm font-bold text-amber-900">Revisión Técnica</p>
              <p className="text-xs text-amber-700 mt-0.5">Programada para el próximo mes.</p>
            </div>
          </li>
        </ul>
      </Card>
    </div>
  </div>
);

const Award = ({ size, className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="8" r="7"></circle>
    <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
  </svg>
);

const IncentivesView = () => (
  <div className="space-y-6 animate-fade-in pb-12">
    <div>
      <h2 className="text-2xl font-bold text-slate-800">Permisos y Privilegios</h2>
      <p className="text-slate-500">Beneficios institucionales desbloqueados de acuerdo a tu nivel de experiencia.</p>
    </div>

    <Card className="border-t-4 border-t-indigo-600 bg-indigo-50/30">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-indigo-100 p-2 rounded-lg text-indigo-600"><Star size={24} /></div>
        <h3 className="text-xl font-bold text-slate-800">Tus Beneficios Activos (Nivel Profesional)</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-indigo-100 shadow-sm">
          <CheckCircle className="text-indigo-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Prioridad ALTA</h4>
            <p className="text-xs text-slate-500 mt-1">Asignación rápida en trámites y atenciones del MTC.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-indigo-100 shadow-sm">
          <CheckCircle className="text-indigo-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-bold text-slate-800 text-sm">30% Dscto. MTC</h4>
            <p className="text-xs text-slate-500 mt-1">Aplica para revalidación y duplicados de cualquier licencia.</p>
          </div>
        </div>
        <div className="flex items-start gap-3 p-4 bg-white rounded-xl border border-indigo-100 shadow-sm">
          <CheckCircle className="text-indigo-600 flex-shrink-0 mt-0.5" size={20} />
          <div>
            <h4 className="font-bold text-slate-800 text-sm">Cursos Gratuitos</h4>
            <p className="text-xs text-slate-500 mt-1">1 curso de actualización normativa gratis al año.</p>
          </div>
        </div>
      </div>
    </Card>

    <div className="mt-12 pt-8 border-t border-slate-200/60">
      <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <TrendingUp className="text-blue-600" /> Clasificación Institucional de Conductores
          </h3>
          <p className="text-slate-500 mt-2 max-w-4xl text-sm leading-relaxed">
            El MTC clasifica automáticamente a los conductores analizando sus viajes verificados, calificación promedio y ausencia de reportes. El sistema asocia tu desempeño a tu tipo de licencia validada, garantizando transparencia y promoviendo la excelencia operativa.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {nivelesRecompensas.map((nivel, idx) => {
          const Icon = nivel.icon;
          return (
            <div key={idx} className={`bg-white/80 backdrop-blur-sm rounded-2xl p-5 border-l-4 ${nivel.border} shadow-sm flex flex-col md:flex-row md:items-center gap-6 transition-transform hover:scale-[1.01] hover:shadow-md`}>
              <div className="md:w-56 shrink-0 flex items-center gap-4">
                <div className={`p-3 rounded-xl ${nivel.bg} ${nivel.color}`}>
                  <Icon size={28} />
                </div>
                <div>
                  <h4 className={`font-black text-lg ${nivel.color} leading-tight`}>{nivel.nombre}</h4>
                  <div className="text-xs font-bold text-slate-400 mt-1 bg-slate-100 px-2 py-0.5 rounded inline-block">Licencia: {nivel.licenciaRef}</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-2 w-full md:w-auto md:border-l border-slate-200/60 pt-4 md:pt-0 md:pl-6 gap-x-4 gap-y-2 shrink-0">
                <div className="text-xs">
                  <span className="block text-slate-400 uppercase tracking-wider font-bold mb-0.5">Viajes Requeridos</span>
                  <span className="font-bold text-slate-700">{nivel.reqViajes}</span>
                </div>
                <div className="text-xs">
                  <span className="block text-slate-400 uppercase tracking-wider font-bold mb-0.5">Calificación Mínima</span>
                  <span className="font-bold text-slate-700">{nivel.reqCalificacion}</span>
                </div>
              </div>

              <div className="flex-1 flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-200/60 pt-4 md:pt-0 md:pl-6 gap-2">
                {nivel.beneficios.map((ben, i) => (
                  <div key={i} className="flex items-start gap-2 text-sm text-slate-700 font-medium">
                    <CheckCircle size={16} className={`${nivel.color} shrink-0 mt-0.5`} />
                    <span className="leading-snug">{ben}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
);

const TrámitesView = () => {
  const tramitesData = [
    {
      title: 'Licencias de Conducir',
      icon: FileBadge,
      items: [
        { name: 'Revalidación', url: 'https://www.gob.pe/673-renovar-o-revalidar-la-licencia-de-conducir-brevete-revalidar-licencia-de-conducir-en-provincias' },
        { name: 'Duplicado', url: '#' },
        { name: 'Récord del conductor', url: 'https://recordconductor.mtc.gob.pe/' },
        { name: 'Licencia electrónica', url: 'https://licencias-tramite.mtc.gob.pe/Bienvenida.aspx' }
      ]
    },
    {
      title: 'Trámites Vehiculares',
      icon: Car,
      items: [
        { name: 'Consulta por placa', url: 'https://consultavehicular.sunarp.gob.pe/consulta-vehicular/inicio' },
        { name: 'Estado del SOAT', url: 'https://www.apeseg.org.pe/consultas-soat/' },
        { name: 'Revisiones Técnicas', url: 'https://rec.mtc.gob.pe/Citv/ArConsultaCitv' },
        { name: 'Infracciones', url: 'https://www.sat.gob.pe/VirtualSAT/principal.aspx?mysession=gd0GnrEZr1lp15954H3Ogj2q2qE%2b4LRI%2f0FvV59Vet0%3d' }
      ]
    },
    {
      title: 'Telecomunicaciones',
      icon: Smartphone,
      items: [
        { name: 'Consulta de IMEI', url: 'https://checatuimei.renteseg.osiptel.gob.pe/consultaIMEI.xhtml' },
        { name: 'Registro de equipos', url: '#' },
        { name: 'Homologación', url: '#' }
      ]
    },
    {
      title: 'Trámites Administrativos',
      icon: Settings,
      items: [
        { name: 'Mesa de partes virtual', url: 'https://mpv.mtc.gob.pe/' },
        { name: 'Seguimiento de expedientes', url: 'https://sdt.mtc.gob.pe/' },
        { name: 'Pago de tasas', url: 'https://www.gob.pe/institucion/mtc/informes-publicaciones/395615-codigos-de-pago-sobre-las-tasas-del-mtc-en-la-pagina-web-pagalo-pe' }
      ]
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Trámites Integrados (MTC)</h2>
        <p className="text-slate-500">Gestiona todos tus documentos y pagos de forma centralizada.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tramitesData.map((category, idx) => (
          <Card key={idx} className="hover:shadow-md transition-shadow group">
            <div className="flex items-center mb-4">
              <div className="bg-blue-50 p-3 rounded-lg text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                <category.icon size={24} />
              </div>
              <h3 className="ml-3 font-bold text-slate-800">{category.title}</h3>
            </div>
            <ul className="space-y-3">
              {category.items.map((item, i) => (
                <li key={i} className="text-sm">
                  {item.url !== '#' ? (
                    <a 
                      href={item.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center text-slate-600 hover:text-blue-700 font-medium group/link transition-colors p-1 -ml-1 rounded-md hover:bg-blue-50"
                    >
                      <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mr-2.5 group-hover/link:bg-blue-500 transition-colors"></div>
                      {item.name}
                      <ExternalLink size={14} className="ml-auto opacity-0 group-hover/link:opacity-100 transition-opacity text-blue-500" />
                    </a>
                  ) : (
                    <span className="flex items-center text-slate-600 hover:text-blue-700 font-medium group/link transition-colors p-1 -ml-1 rounded-md hover:bg-blue-50 cursor-pointer">
                      <div className="w-1.5 h-1.5 bg-slate-300 rounded-full mr-2.5 group-hover/link:bg-blue-500 transition-colors"></div>
                      {item.name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </div>
  );
};

const MapView = ({ currentUser, onAddReport, onNavigate, isFullscreen, setIsFullscreen }) => {
  const [showReportModal, setShowReportModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRouting, setIsRouting] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [selectedRoute, setSelectedRoute] = useState('fastest');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const [reportType, setReportType] = useState('🚗 Accidente de Tránsito');
  const [reportSector, setReportSector] = useState('Plaza de Burgos');
  const [reportDesc, setReportDesc] = useState('');

  const [mapCenter, setMapCenter] = useState('-6.2281861,-77.876798'); 
  const [locationError, setLocationError] = useState('');

  const requestLocation = () => {
    setLocationError('Buscando tu ubicación...');
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setMapCenter(`${position.coords.latitude},${position.coords.longitude}`);
          setLocationError('');
        },
        (error) => {
          console.warn("Error de GPS:", error);
          setLocationError('El entorno bloqueó el GPS real. Mostrando ubicación simulada.');
          setTimeout(() => {
            setMapCenter('-6.230000,-77.873000'); 
            setTimeout(() => setLocationError(''), 4000);
          }, 1500);
        },
        { enableHighAccuracy: true, timeout: 5000 }
      );
    } else {
      setLocationError('Tu navegador no soporta GPS.');
      setTimeout(() => setLocationError(''), 3000);
    }
  };

  const chachapoyasLocations = [
    'Jirón Amazonas', 'Jirón Ortiz Arrieta', 'Plaza de Armas (Centro Histórico)', 'Mercado Modelo de Chachapoyas', 'Terminal Terrestre', 'Hospital Regional Virgen de Fátima'
  ];

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) { setIsRouting(true); setShowSuggestions(false); }
  };

  const handleSelectLocation = (loc) => {
    setSearchQuery(loc); setIsRouting(true); setShowSuggestions(false);
  };

  const routeOptions = [
    { id: 'fastest', icon: Clock, title: 'Más Rápido', time: '5 min', detail: 'Ruta principal', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-500' },
    { id: 'eco', icon: Leaf, title: 'Ahorro (Eco)', time: '7 min', detail: 'Menos semáforos', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-500' },
    { id: 'traffic', icon: TrendingUp, title: 'Menos Tráfico', time: '8 min', detail: 'Vías alternas', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-500' },
    { id: 'services', icon: Fuel, title: 'Más Servicios', time: '10 min', detail: 'Grifos/Bodegas', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-500' },
  ];

  const handleSubmitReport = () => {
    const newReport = {
      id: Date.now(), user: currentUser || 'Usuario Anónimo', date: new Date().toLocaleDateString('es-PE'),
      time: new Date().toLocaleTimeString('es-PE', {hour: '2-digit', minute:'2-digit'}),
      type: reportType, description: reportDesc || 'Incidencia reportada.', sector: reportSector, image: null, likes: 0,
      comments: []
    };
    onAddReport(newReport);
    setShowReportModal(false); setReportDesc(''); onNavigate('reportes');
  };

  return (
    <div className={`animate-fade-in flex flex-col overflow-hidden bg-white transition-all ${
      isFullscreen ? 'h-full w-full rounded-none border-none' : 'h-[calc(100vh-100px)] rounded-2xl shadow-sm border border-slate-200 relative'
    }`}>
      {!isNavigating && (
        <div className="absolute top-4 left-4 right-4 z-30 animate-fade-in pointer-events-none">
          <div className="max-w-2xl mx-auto relative pointer-events-auto">
            <form onSubmit={handleSearch} className="flex items-center bg-white/95 backdrop-blur-sm rounded-full shadow-lg border border-slate-200 px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500 transition-all">
              <Search className="text-slate-400 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="¿A dónde vas hoy en Chachapoyas?" 
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSuggestions(true);
                }}
                onFocus={() => setShowSuggestions(true)}
                className="flex-1 outline-none text-slate-800 font-medium bg-transparent"
              />
              {searchQuery && (
                <button type="button" onClick={() => {setSearchQuery(''); setIsRouting(false); setShowSuggestions(false);}} className="text-slate-400 hover:text-slate-600 p-1">
                  <X size={18} />
                </button>
              )}
            </form>

            {showSuggestions && !isRouting && (
              <div className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden animate-fade-in">
                {chachapoyasLocations.filter(loc => loc.toLowerCase().includes(searchQuery.toLowerCase())).map((loc, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    className="w-full text-left px-5 py-3 hover:bg-slate-50 border-b border-slate-50 last:border-0 flex items-center gap-3 transition-colors"
                  >
                    <MapPinned size={18} className="text-slate-400" />
                    <span className="text-slate-700 font-medium">{loc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {isNavigating && (
        <div className={`absolute left-4 right-4 z-30 animate-slide-up pointer-events-none ${isFullscreen ? 'top-6 md:top-8' : 'top-4'}`}>
          <div className="max-w-xl mx-auto bg-emerald-600 rounded-2xl shadow-xl p-4 flex items-center justify-between text-white border-b-4 border-emerald-800 pointer-events-auto">
            <div className="flex items-center gap-4">
              <Navigation2 size={36} className="transform -rotate-45" />
              <div>
                <h2 className="font-bold text-xl leading-tight">Sigue derecho</h2>
                <p className="text-emerald-100 text-sm font-medium">hacia Jirón Ortiz Arrieta</p>
              </div>
            </div>
            <div className="bg-emerald-800/50 px-3 py-1.5 rounded-xl font-bold text-lg border border-emerald-500/50">
              50 m
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 bg-[#e5e3df] relative overflow-hidden">
        <iframe 
          title="Mapa de Tu Ubicación"
          src={`https://www.google.com/maps?q=${mapCenter}&hl=es-419&z=15&output=embed`}
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 z-0"
        ></iframe>

        {!isRouting && !isNavigating && !showReportModal && (
          <div className="absolute right-4 bottom-24 z-20 flex flex-col items-end pointer-events-none">
            {locationError && (
              <div className="mb-2 bg-slate-800/90 backdrop-blur-sm text-white text-xs p-2.5 rounded-lg shadow-lg max-w-[200px] text-right animate-fade-in border border-slate-700 pointer-events-auto">
                {locationError}
              </div>
            )}
            <button 
              onClick={requestLocation}
              className="bg-white p-3.5 rounded-full shadow-[0_4px_15px_rgba(0,0,0,0.15)] border border-slate-100 text-slate-600 hover:text-blue-600 hover:bg-blue-50 transition-all hover:scale-105 active:scale-95 pointer-events-auto"
              title="Centrar en mi ubicación"
            >
              <Navigation size={22} />
            </button>
          </div>
        )}

        {(isRouting || isNavigating) && (
           <div className="absolute inset-0 bg-slate-900/10 z-10 pointer-events-none transition-opacity duration-300"></div>
        )}

        {isNavigating && (
          <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center pointer-events-none">
            <div className="w-24 h-24 bg-blue-500/20 rounded-full absolute animate-ping"></div>
            <div className="relative z-10 bg-white rounded-full p-2 shadow-2xl transform rotate-12 border-2 border-blue-100">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-inner">
                <Navigation2 size={20} className="text-white transform -rotate-45" />
              </div>
            </div>
            <div className="absolute top-14 bg-white/90 backdrop-blur-sm text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg whitespace-nowrap animate-fade-in border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block mr-1.5 animate-pulse"></span>
              Navegando...
            </div>
          </div>
        )}
      </div>

      {!isRouting && !isNavigating && !showReportModal && (
        <div className="absolute bottom-4 w-full flex justify-center z-20 pointer-events-none">
          <button 
            onClick={() => setShowReportModal(true)} 
            className="bg-rose-500 text-white px-8 py-3.5 rounded-2xl shadow-[0_10px_25px_rgba(244,63,94,0.4)] font-bold flex items-center justify-center gap-3 hover:bg-rose-600 transition-all hover:scale-105 active:scale-95 w-11/12 max-w-sm pointer-events-auto border border-rose-400"
          >
            <AlertOctagon size={24} /> Reportar Incidencia Vial
          </button>
        </div>
      )}

      {isRouting && (
        <div className="absolute bottom-0 w-full bg-white rounded-t-3xl shadow-[0_-15px_40px_rgba(0,0,0,0.15)] z-30 animate-slide-up p-5 md:p-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h3 className="font-bold text-xl text-slate-800">Rutas hacia: <span className="text-blue-600">{searchQuery}</span></h3>
                <p className="text-sm text-slate-500">Selecciona la mejor opción para tu viaje</p>
              </div>
              <button onClick={() => setIsRouting(false)} className="bg-slate-100 p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"><X size={20} /></button>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
              {routeOptions.map((opt) => (
                <button key={opt.id} onClick={() => setSelectedRoute(opt.id)} className={"p-4 rounded-2xl border-2 text-left transition-all " + (selectedRoute === opt.id ? opt.border + " " + opt.bg : 'border-slate-100 hover:border-slate-300 bg-white')}>
                  <opt.icon className={"mb-3 " + (selectedRoute === opt.id ? opt.color : 'text-slate-400')} size={28} />
                  <h4 className={"font-bold text-sm " + (selectedRoute === opt.id ? 'text-slate-800' : 'text-slate-600')}>{opt.title}</h4>
                  <p className={"text-xl font-black mt-1 " + (selectedRoute === opt.id ? opt.color : 'text-slate-800')}>{opt.time}</p>
                  <p className="text-xs text-slate-500 mt-1">{opt.detail}</p>
                </button>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"><Plus size={20} /> Añadir Paradas</button>
              <button onClick={() => { setIsRouting(false); setIsNavigating(true); }} className="flex-[2] bg-blue-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 shadow-lg shadow-blue-600/30 transition-colors text-lg"><Navigation2 size={24} /> Iniciar Ruta</button>
            </div>
          </div>
        </div>
      )}

      {isNavigating && (
        isFullscreen ? (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-30 flex items-center gap-4 bg-white/95 backdrop-blur-md px-6 py-3 rounded-full shadow-2xl border border-slate-200 animate-slide-up">
            <div className="flex items-center gap-3 border-r border-slate-200 pr-5">
              <span className="font-bold text-emerald-600 text-xl">5 min</span><span className="text-sm font-medium text-slate-500">1.2 km</span>
            </div>
            <div className="flex items-center gap-2 pl-1">
              <button onClick={() => setIsFullscreen(false)} className="p-2.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-full transition-colors"><Minimize size={22} /></button>
              <button onClick={() => { setIsNavigating(false); setSearchQuery(''); setIsFullscreen(false); }} className="p-2.5 bg-rose-100 text-rose-600 hover:bg-rose-200 rounded-full transition-colors"><X size={22} /></button>
            </div>
          </div>
        ) : (
          <div className="bg-white p-5 border-t border-slate-200 z-30 w-full shrink-0 flex items-center justify-between shadow-[0_-10px_20px_rgba(0,0,0,0.05)] animate-slide-up">
            <div>
              <div className="flex items-end gap-2"><h3 className="font-bold text-3xl text-emerald-600">5 min</h3><span className="text-sm font-medium text-slate-500 mb-1">1.2 km</span></div>
              <p className="text-sm text-slate-500">Llegada estimada: 12:12 PM</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setIsFullscreen(true)} className="bg-slate-100 text-slate-600 p-3 md:px-5 md:py-3 rounded-full md:rounded-xl font-bold hover:bg-slate-200 transition-colors flex items-center gap-2"><Maximize size={20} /><span className="hidden sm:inline">Pantalla Completa</span></button>
              <button onClick={() => { setIsNavigating(false); setSearchQuery(''); setIsFullscreen(false); }} className="bg-rose-100 text-rose-600 px-6 py-3 rounded-full md:rounded-xl font-bold hover:bg-rose-200 transition-colors flex items-center gap-2"><X size={20} /> <span className="hidden sm:inline">Salir</span></button>
            </div>
          </div>
        )
      )}

      {showReportModal && (
        <div className="absolute bottom-0 w-full bg-white rounded-t-3xl shadow-[0_-15px_40px_rgba(0,0,0,0.15)] z-40 animate-slide-up p-5 md:p-8 max-h-[85%] overflow-y-auto border-t border-slate-100">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-5 border-b border-slate-100 pb-4">
              <h3 className="font-bold text-xl text-slate-800 flex items-center gap-2"><AlertOctagon className="text-rose-500" /> Reportar Incidencia Vial</h3>
              <button onClick={() => setShowReportModal(false)} className="bg-slate-100 p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"><X size={20} /></button>
            </div>
            <div className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Tipo de Incidencia</label>
                  <select value={reportType} onChange={(e) => setReportType(e.target.value)} className="w-full border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-700 bg-slate-50">
                    <option>🚗 Accidente de Tránsito</option><option>🔴 Tráfico Pesado</option><option>🚧 Obras en vía</option><option>🚫 Vehículo mal estacionado</option><option>🚥 Semáforo inoperativo</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Ubicación / Sector</label>
                  <select value={reportSector} onChange={(e) => setReportSector(e.target.value)} className="w-full border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-700 bg-slate-50">
                    <option>Plaza de Burgos</option><option>Jirón Amazonas</option><option>Jirón Ortiz Arrieta</option><option>Mercado Modelo</option><option>Terminal Terrestre</option><option>Hospital Regional</option><option>Otros / Fuera del centro</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Foto (Opcional)</label>
                <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center text-slate-500 hover:bg-slate-50 hover:border-blue-400 cursor-pointer transition-colors bg-slate-50">
                  <Camera size={28} className="mx-auto mb-2 text-slate-400" />
                  <span className="text-sm font-medium">Toca para subir o tomar una foto</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Descripción (Opcional)</label>
                <textarea value={reportDesc} onChange={(e) => setReportDesc(e.target.value)} rows="3" className="w-full border border-slate-300 rounded-xl p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-slate-700 bg-slate-50 resize-none" placeholder="Añade detalles o comentarios sobre la incidencia..."></textarea>
              </div>
              <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 flex items-start gap-3">
                <MapPinned size={20} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-amber-800 leading-relaxed">Tu ubicación actual se adjuntará automáticamente para validar el reporte con otros usuarios y alimentar nuestra IA predictiva.</p>
              </div>
              <button onClick={handleSubmitReport} className="w-full bg-rose-500 text-white font-bold py-4 rounded-xl hover:bg-rose-600 transition-colors shadow-lg shadow-rose-500/30 text-lg mt-2">Enviar Reporte</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const LoginModal = ({ isOpen, onClose, onLogin }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [dni, setDni] = useState('');
  const [telefono, setTelefono] = useState('');
  const [placa, setPlaca] = useState('');
  const [licencia, setLicencia] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegistering) {
      if (!email.trim() || !username.trim() || !password.trim() || !dni.trim() || !telefono.trim() || !placa.trim() || !licencia.trim()) {
        setError('Por favor completa todos los campos para registrarte.');
        return;
      }
      onLogin(username);
      resetForm();
    } else {
      if (username.trim().toLowerCase() === 'manuel alexis' && password === 'admin123') {
        onLogin('Manuel Alexis');
        resetForm();
      } else {
        setError('Credenciales incorrectas. Usa "Manuel Alexis" y "admin123".');
      }
    }
  };

  const resetForm = () => {
    setUsername(''); setPassword(''); setEmail(''); setDni(''); setTelefono(''); setPlaca(''); setLicencia(''); setError(''); setIsRegistering(false);
  };

  const toggleMode = () => {
    setIsRegistering(!isRegistering);
    setError('');
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden relative max-h-[95vh] flex flex-col">
        <button onClick={() => { onClose(); resetForm(); }} className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 bg-slate-100 rounded-full p-1 transition-colors z-10"><X size={20} /></button>
        <div className="p-8 overflow-y-auto">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 text-blue-700 font-bold text-2xl mb-2"><MapPinned size={32} /> Vía360</div>
            <h2 className="text-2xl font-bold text-slate-800">{isRegistering ? 'Crear una Cuenta' : 'Iniciar Sesión'}</h2>
            <p className="text-slate-500 text-sm mt-1">{isRegistering ? 'Únete y empieza a mejorar tu perfil vial.' : 'Accede a tus trámites y beneficios.'}</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (<div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm border border-rose-100 flex items-start gap-2 animate-fade-in"><AlertOctagon size={18} className="mt-0.5 flex-shrink-0" /><p>{error}</p></div>)}
            {isRegistering && (
              <div className="animate-fade-in space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Correo Electrónico</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Mail size={18} /></div>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-sm" placeholder="tu@correo.com" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">DNI</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><FileBadge size={18} /></div>
                      <input type="text" value={dni} onChange={(e) => setDni(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-sm" placeholder="Ej: 73876756" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Teléfono</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Smartphone size={18} /></div>
                      <input type="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-sm" placeholder="Ej: 918819932" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Placa de Vehículo</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Car size={18} /></div>
                      <input type="text" value={placa} onChange={(e) => setPlaca(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-sm uppercase" placeholder="Ej: 7935-9K" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">N° de Licencia</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><FileCheck size={18} /></div>
                      <input type="text" value={licencia} onChange={(e) => setLicencia(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-sm uppercase" placeholder="Ej: U73876756" />
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">{isRegistering ? 'Nombre de Usuario' : 'Usuario'}</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><User size={18} /></div>
                <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-sm" placeholder="Ej: Manuel Alexis" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Contraseña</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400"><Lock size={18} /></div>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow text-sm" placeholder="••••••••" />
              </div>
            </div>
            <button type="submit" className="w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 mt-4">
              {isRegistering ? 'Registrarse ahora' : 'Ingresar al Sistema'} <ChevronRight size={18} />
            </button>
          </form>
          <div className="mt-6 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-600">{isRegistering ? '¿Ya tienes una cuenta?' : '¿Aún no tienes cuenta?'}
              <button type="button" onClick={toggleMode} className="ml-1 text-blue-600 font-bold hover:text-blue-800 transition-colors">{isRegistering ? 'Inicia sesión aquí' : 'Regístrate aquí'}</button>
            </p>
            {!isRegistering && (
              <div className="text-xs text-slate-500 mt-4">
                <p>Credenciales de prueba:</p>
                <p>Usuario: <strong>Manuel Alexis</strong> | Contraseña: <strong>admin123</strong></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const EducacionVialView = () => {
  const cursos = [
    {
      id: 1,
      titulo: 'Curso de Seguridad Vial y Sensibilización',
      descripcion: 'Aprende los fundamentos de la conducción responsable y las normativas vigentes para prevenir accidentes.',
      beneficios: ['Reduce puntos en contra', 'Mejora tu historial', 'Obligatorio para infractores'],
      imagen: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 2,
      titulo: 'Manejo Defensivo en Carreteras',
      descripcion: 'Técnicas avanzadas para anticipar peligros, manejar en condiciones climáticas adversas y evitar colisiones.',
      beneficios: ['Certificación MTC', 'Descuento en seguros', 'Mayor seguridad familiar'],
      imagen: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 3,
      titulo: 'Actualización del Reglamento Nacional de Tránsito',
      descripcion: 'Conoce las últimas modificaciones a la ley, nuevas señales de tránsito y sanciones actualizadas.',
      beneficios: ['Evita multas por desconocimiento', 'Preparación para revalidación', 'Material digital gratis'],
      imagen: 'https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 4,
      titulo: 'Primeros Auxilios en Accidentes de Tránsito',
      descripcion: 'Capacitación vital para actuar correctamente durante los primeros minutos de una emergencia vial.',
      beneficios: ['Salva vidas', 'Kit de emergencia incluido', 'Requisito para licencias profesionales'],
      imagen: 'https://images.unsplash.com/photo-1583324113626-70df0f4deaab?q=80&w=800&auto=format&fit=crop',
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      <div className="mb-2">
        <h2 className="text-2xl font-bold text-slate-800">Cursos de Educación Vial</h2>
        <p className="text-slate-500">Mejora tus habilidades, reduce puntos en contra y sé un conductor ejemplar.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {cursos.map((curso) => (
          <div key={curso.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
            <div className="h-48 overflow-hidden">
              <img src={curso.imagen} alt={curso.titulo} className="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="text-xl font-bold text-slate-800 mb-2">{curso.titulo}</h3>
              <p className="text-sm text-slate-600 mb-4 flex-1">{curso.descripcion}</p>
              
              <div className="mb-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Beneficios del curso:</h4>
                <ul className="space-y-1">
                  {curso.beneficios.map((beneficio, idx) => (
                    <li key={idx} className="text-sm text-slate-700 flex items-start gap-2">
                      <CheckCircle size={16} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                      {beneficio}
                    </li>
                  ))}
                </ul>
              </div>

              <button className="w-full bg-blue-50 text-blue-700 font-bold py-3 rounded-xl hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-center gap-2">
                <GraduationCap size={18} /> Inscríbete aquí
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-gradient-to-r from-blue-800 to-indigo-900 rounded-3xl p-8 text-center text-white shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <GraduationCap size={48} className="mx-auto mb-4 text-blue-200" />
          <h3 className="text-2xl md:text-3xl font-bold mb-3">Encuentra el curso ideal para ti</h3>
          <p className="text-blue-100 mb-8">
            Accede al portal oficial del MTC para ver todos los cursos disponibles, verificar tus horas teóricas y gestionar tus inscripciones a nivel nacional.
          </p>
          <a 
            href="https://icjc.mtc.gob.pe/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-transform hover:scale-105 shadow-lg"
          >
            Ir al Portal del MTC <ExternalLink size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};

const ReportesView = ({ reportes, onLike, onComment }) => {
  const [filtroSector, setFiltroSector] = useState('Todos');
  const [comentarioActivo, setComentarioActivo] = useState(null);
  const [textoComentario, setTextoComentario] = useState('');
  
  const sectoresUnicos = ['Todos', ...new Set(reportes.map(r => r.sector))];

  const reportesFiltrados = filtroSector === 'Todos' ? reportes : reportes.filter(r => r.sector === filtroSector);

  const enviarComentario = (id) => {
    if (textoComentario.trim()) {
      onComment(id, textoComentario);
      setTextoComentario('');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Comunidad de Reportes</h2>
          <p className="text-slate-500">Alertas e incidencias reportadas por los conductores en tiempo real.</p>
        </div>
        <div className="flex items-center gap-2 bg-white p-2 rounded-xl shadow-sm border border-slate-200">
          <Filter size={18} className="text-slate-400 ml-2" />
          <select 
            value={filtroSector}
            onChange={(e) => setFiltroSector(e.target.value)}
            className="bg-transparent border-none outline-none text-sm font-medium text-slate-700 pr-4 py-1 cursor-pointer"
          >
            {sectoresUnicos.map((sector, idx) => (
              <option key={idx} value={sector}>{sector}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-4">
        {reportesFiltrados.length > 0 ? reportesFiltrados.map((reporte) => (
          <Card key={reporte.id} className="hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-lg shrink-0 uppercase">
                {reporte.user.substring(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 mb-2">
                  <div>
                    <h4 className="font-bold text-slate-800">{reporte.user}</h4>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
                      <span className="flex items-center gap-1"><Clock size={12} /> {reporte.date} • {reporte.time}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {reporte.sector}</span>
                    </div>
                  </div>
                  <span className="bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full w-fit mt-2 sm:mt-0">
                    {reporte.type}
                  </span>
                </div>
                
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {reporte.description}
                </p>

                {reporte.image && (
                  <div className="mt-3 h-48 w-full max-w-md rounded-xl overflow-hidden border border-slate-200">
                    <img src={reporte.image} alt="Reporte vial" className="w-full h-full object-cover" />
                  </div>
                )}

                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
                  <button 
                    onClick={() => onLike(reporte.id)}
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    <ThumbsUp size={16} /> Útil ({reporte.likes})
                  </button>
                  <button 
                    onClick={() => setComentarioActivo(comentarioActivo === reporte.id ? null : reporte.id)}
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors"
                  >
                    <MessageSquare size={16} /> Comentar {reporte.comments?.length > 0 && `(${reporte.comments.length})`}
                  </button>
                </div>

                {/* Sección de Comentarios Expandible */}
                {comentarioActivo === reporte.id && (
                  <div className="mt-4 pt-4 border-t border-slate-100 animate-fade-in bg-slate-50 p-4 rounded-xl">
                    <div className="space-y-3 mb-3 max-h-40 overflow-y-auto">
                      {reporte.comments && reporte.comments.length > 0 ? (
                        reporte.comments.map((comentario, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-bold text-xs text-slate-800">{comentario.user}</span>
                              <span className="text-[10px] text-slate-400">{comentario.time}</span>
                            </div>
                            <p className="text-xs text-slate-600">{comentario.text}</p>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-slate-500 italic text-center py-2">Sé el primero en comentar.</p>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input 
                        type="text" 
                        value={textoComentario}
                        onChange={(e) => setTextoComentario(e.target.value)}
                        placeholder="Escribe un comentario..." 
                        className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 outline-none focus:border-blue-500 transition-colors bg-white"
                        onKeyPress={(e) => e.key === 'Enter' && enviarComentario(reporte.id)}
                      />
                      <button onClick={() => enviarComentario(reporte.id)} className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center">
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </Card>
        )) : (
          <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
            <AlertOctagon size={48} className="mx-auto text-slate-300 mb-4" />
            <h3 className="text-lg font-bold text-slate-700">No hay reportes en esta zona</h3>
            <p className="text-slate-500 text-sm mt-1">Sé el primero en reportar una incidencia en {filtroSector}.</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- MAIN APP ---

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState('home'); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const [isMapFullscreen, setIsMapFullscreen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (currentView !== 'map') {
      setIsMapFullscreen(false);
    }
  }, [currentView]);

  const [reportesActivos, setReportesActivos] = useState([
    { 
      id: 3, user: 'Eduardo', date: new Date().toLocaleDateString('es-PE'), time: '12:45 PM', 
      type: '🚧 Obras en vía', description: 'Aumento de caudal del río Utcubamba destruye carretera cerca de Pedro ruiz.', 
      sector: 'Otros / Fuera del centro', image: 'https://i.ibb.co/Hpkh37nR/696a57413a1a7e4b4e0f5dfb.webp', likes: 24,
      comments: [{ user: 'Ana María Gómez', time: '01:10 PM', text: '¡Qué terrible! Gracias por avisar, evitaré esa ruta hoy.' }]
    },
    { 
      id: 2, user: 'Ana María Gómez', date: new Date().toLocaleDateString('es-PE'), time: '11:30 AM', 
      type: '🚥 Semáforo inoperativo', description: 'El semáforo principal está parpadeando en rojo desde hace horas, genera confusión y peligro de choque cruzado.', 
      sector: 'Plaza de Burgos', image: null, likes: 5, comments: [] 
    },
    { 
      id: 1, user: 'Carlos Ruiz', date: new Date().toLocaleDateString('es-PE'), time: '09:15 AM', 
      type: '🚧 Obras en vía', description: 'Carril derecho cerrado por mantenimiento de tuberías y maquinaria. Tomen la vía alterna por favor.', 
      sector: 'Jirón Amazonas', image: 'https://i.ibb.co/kV75spdc/68ae126bbb965f8a7809b7ac.jpg', likes: 12,
      comments: [{ user: 'Juan Pérez', time: '09:45 AM', text: 'Confirmo, el tráfico está pesadísimo por ahí.' }]
    }
  ]);

  const handleAddNewReport = (nuevo) => setReportesActivos([nuevo, ...reportesActivos]);

  const menuItems = [
    { id: 'dashboard', label: 'Mi Perfil Vial', icon: LayoutDashboard },
    { id: 'map', label: 'Mapa & Reportes', icon: MapPinned },
    { id: 'reportes', label: 'Comunidad', icon: MessageSquare },
    { id: 'tramites', label: 'Trámites MTC', icon: FileBadge },
    { id: 'incentives', label: 'Incentivos', icon: Gift },
    { id: 'education', label: 'Educación Vial', icon: GraduationCap },
  ];

  const renderInternalView = () => {
    switch (currentView) {
      case 'dashboard': return <DashboardView userName={currentUser} />;
      case 'tramites': return <TrámitesView />;
      case 'map': return <MapView currentUser={currentUser} onAddReport={handleAddNewReport} onNavigate={setCurrentView} isFullscreen={isMapFullscreen} setIsFullscreen={setIsMapFullscreen} />;
      case 'reportes': return <ReportesView reportes={reportesActivos} onLike={(id) => setReportesActivos(reportesActivos.map(r => r.id === id ? { ...r, likes: r.likes + 1 } : r))} onComment={(id, text) => setReportesActivos(reportesActivos.map(r => r.id === id ? { ...r, comments: [...r.comments, { user: currentUser || 'Usuario', time: 'Ahora', text }] } : r))} />;
      case 'incentives': return <IncentivesView />;
      case 'education': return <EducacionVialView />;
      default: return <div className="text-center mt-10">Módulo no encontrado</div>;
    }
  };

  if (currentView === 'home' || (!isAuthenticated && currentView === 'home')) {
    return (
      <div className={isDarkMode ? 'dark-theme' : ''}>
        <SplashCursor COLOR="#7f0bee" />
        <LoginModal 
          isOpen={isLoginModalOpen} 
          onClose={() => setIsLoginModalOpen(false)} 
          onLogin={(username) => {
            setIsAuthenticated(true); setCurrentUser(username); setIsLoginModalOpen(false); setCurrentView('dashboard');
          }} 
        />
        <LandingPageView onOpenLogin={() => setIsLoginModalOpen(true)} />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-slate-50/40 font-sans flex flex-col md:flex-row relative overflow-hidden ${isDarkMode ? 'dark-theme bg-slate-900/90' : ''}`}>
      <SilkBackground color={isDarkMode ? "#1e3a8a" : "#3b82f6"} speed={5} />
      <SplashCursor COLOR={isDarkMode ? "#a855f7" : "#7f0bee"} />
      
      {/* Ocultar barra lateral en Pantalla Completa */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white/85 backdrop-blur-xl border-r border-slate-200/50 transform transition-transform duration-300 ease-in-out 
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
        ${isMapFullscreen ? 'hidden' : 'md:relative md:translate-x-0 flex flex-col'} 
        shadow-[4px_0_24px_rgba(0,0,0,0.02)]
      `}>
        <div className="p-6 flex justify-between items-center border-b border-slate-200/50">
          <div className="flex items-center gap-2 text-blue-700 font-bold text-xl"><MapPinned size={28} /> Vía360</div>
          <button className="md:hidden text-slate-500" onClick={() => setIsMobileMenuOpen(false)}><X size={24} /></button>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button key={item.id} onClick={() => { setCurrentView(item.id); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'}`}>
                <Icon size={20} className={isActive ? 'text-white' : 'text-slate-400'} /> {item.label}
              </button>
            );
          })}
          
          <div className="pt-4 mt-4 border-t border-slate-200/50">
            <a 
              href="https://whatsapp.com/channel/0029VbAz7TT1XquVrBIIhx3n" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-200 bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-md shadow-green-500/20 hover:scale-[1.02]"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.305-.885-.653-1.48-1.459-1.653-1.756-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg>
              Canal WhatsApp
              <ExternalLink size={14} className="ml-auto opacity-80" />
            </a>
          </div>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className={`bg-white/85 backdrop-blur-xl border-b border-slate-200/50 px-4 md:px-8 py-4 items-center justify-between z-10 shrink-0 shadow-sm ${isMapFullscreen ? 'hidden' : 'flex'}`}>
          <div className="flex items-center">
            <button className="md:hidden mr-4 text-slate-600 p-2" onClick={() => setIsMobileMenuOpen(true)}><Menu size={24} /></button>
            <h1 className="text-lg font-bold text-slate-800 hidden md:block">{menuItems.find(i => i.id === currentView)?.label || 'Vía360'}</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 text-slate-400 hover:text-blue-500 bg-white/50 rounded-full transition-colors shadow-sm"
              title={isDarkMode ? "Cambiar a Modo Claro" : "Cambiar a Modo Oscuro"}
            >
              {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} />}
            </button>

            <div className="relative">
              <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 text-slate-400 hover:text-slate-600 bg-white/50 rounded-full">
                <Bell size={20} /><span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50">
                    <p className="text-sm font-bold border-b pb-2 mb-2 text-slate-800">Notificaciones</p>
                    <p className="text-xs text-rose-600 font-bold mb-1">¡Nuevo Nivel Alcanzado!</p>
                    <p className="text-xs text-slate-600">Felicidades, tu desempeño te ha promovido a nivel Profesional.</p>
                </div>
              )}
            </div>
            <div className="flex items-center pl-4 border-l border-slate-200">
              <div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm uppercase mr-2">{currentUser ? currentUser.substring(0, 2) : 'U'}</div>
              <span className="text-sm font-medium text-slate-700 hidden md:block mr-2">{currentUser}</span>
              <button onClick={() => { setIsAuthenticated(false); setCurrentView('home'); }} className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-full"><LogOut size={20} /></button>
            </div>
          </div>
        </header>

        <div className={`flex-1 overflow-y-auto flex flex-col ${isMapFullscreen ? 'p-0' : 'p-4 md:p-8'}`}>
          <div className={`flex-1 w-full ${isMapFullscreen ? '' : 'max-w-6xl mx-auto'}`}>
            {renderInternalView()}
          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Montserrat', sans-serif !important; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .animate-blur-reveal { animation: blurReveal 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards; opacity: 0; }
        @keyframes blurReveal { 0% { opacity: 0; filter: blur(12px); transform: translateY(20px) scale(0.95); } 100% { opacity: 1; filter: blur(0); transform: translateY(0) scale(1); } }
        
        /* REGLAS DEL MODO OSCURO GLOBALES */
        .dark-theme .bg-white { background-color: #1e293b !important; }
        .dark-theme .bg-slate-50 { background-color: #0f172a !important; }
        .dark-theme .bg-slate-100 { background-color: #334155 !important; }
        .dark-theme .bg-slate-200 { background-color: #475569 !important; }
        .dark-theme .bg-white\\/85 { background-color: rgba(30, 41, 59, 0.85) !important; }
        .dark-theme .bg-white\\/90 { background-color: rgba(30, 41, 59, 0.9) !important; }
        .dark-theme .bg-white\\/95 { background-color: rgba(30, 41, 59, 0.95) !important; }
        
        .dark-theme .text-slate-800 { color: #f8fafc !important; }
        .dark-theme .text-slate-700 { color: #f1f5f9 !important; }
        .dark-theme .text-slate-600 { color: #cbd5e1 !important; }
        .dark-theme .text-slate-500 { color: #94a3b8 !important; }
        .dark-theme .text-slate-400 { color: #64748b !important; }
        
        .dark-theme .border-slate-100 { border-color: #334155 !important; }
        .dark-theme .border-slate-200 { border-color: #475569 !important; }
        .dark-theme .border-slate-300 { border-color: #64748b !important; }
        .dark-theme .border-slate-200\\/50 { border-color: rgba(51, 65, 85, 0.5) !important; }
        
        .dark-theme iframe { filter: invert(90%) hue-rotate(180deg) brightness(110%) contrast(90%); }
      `}} />
    </div>
  );
}