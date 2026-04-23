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
      return result ? { r: parseInt(result[1], 16), g: parseInt(result[2], 16), b: parseInt(result[3], 16) } : { r: 127, g: 11, b: 238 }; 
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
          x: e.clientX, y: e.clientY,
          vx: (dx * 0.15) + (Math.random() - 0.5) * 6, vy: (dy * 0.15) + (Math.random() - 0.5) * 6,
          life: 1, size: Math.random() * 25 + 10 
        });
      }
    };

    const handleTouchMove = (e) => { if(e.touches.length > 0) handleMouseMove({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY }); };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = 'screen'; 

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx; p.y += p.vy; p.life -= 0.025; p.size *= 0.95;  
        p.vx += (Math.random() - 0.5) * 0.5; p.vy += (Math.random() - 0.5) * 0.5;

        if (p.life <= 0 || p.size < 0.5) { particles.splice(i, 1); i--; continue; }

        ctx.beginPath();
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
        gradient.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${p.life * 0.8})`);
        gradient.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);
        
        ctx.fillStyle = gradient; ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
      animationFrameId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      window.removeEventListener('resize', resize); window.removeEventListener('mousemove', handleMouseMove); window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [COLOR]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-[9999] pointer-events-none mix-blend-screen" />;
};

// --- COMPONENTE SILK BACKGROUND ---
const SilkBackground = ({ color = "#93c5fd", speed = 5 }) => {
  const canvasRef = React.useRef(null);
  React.useEffect(() => {
    const canvas = canvasRef.current; const ctx = canvas.getContext('2d');
    let animationFrameId; let time = 0;
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize); resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height); time += speed * 0.0015;
      const waveCount = 5;
      for (let i = 0; i < waveCount; i++) {
        ctx.beginPath(); ctx.moveTo(0, canvas.height);
        for (let x = 0; x <= canvas.width; x += 30) {
          const y = (canvas.height * 0.3) + Math.sin(x * 0.002 + time + i * 0.6) * 120 + Math.sin(x * 0.001 + time * 0.8 + i) * 80 + i * (canvas.height * 0.15); 
          ctx.lineTo(x, y);
        }
        ctx.lineTo(canvas.width, canvas.height); ctx.lineTo(0, canvas.height); ctx.closePath();
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, color); gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gradient; ctx.globalAlpha = 0.12 + (i * 0.02); ctx.fill();
      }
      animationFrameId = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener('resize', resize); cancelAnimationFrame(animationFrameId); };
  }, [color, speed]);
  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

// --- COMPONENTE HYPERSPEED ---
const HyperspeedBackground = () => {
  const streaks = React.useMemo(() => {
    return Array.from({ length: 80 }).map((_, i) => {
      const left = Math.random() * 100; const delay = Math.random() * 2; const duration = 0.4 + Math.random() * 0.8; const height = 40 + Math.random() * 120;
      const colors = ['bg-blue-500', 'bg-cyan-400', 'bg-blue-300', 'bg-indigo-400'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      return (
        <div key={i} className={`absolute w-[2px] rounded-full ${color} shadow-[0_0_15px_currentColor]`}
          style={{ left: `${left}%`, top: '-20vh', height: `${height}px`, opacity: 0, animation: `streakDrop ${duration}s linear infinite`, animationDelay: `${delay}s` }}
        />
      );
    });
  }, []);
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
       <div className="absolute inset-0 flex justify-center items-start" style={{ perspective: '800px' }}>
         <div className="w-[200vw] h-[200vh] absolute top-[-50vh]" style={{ transform: 'rotateX(60deg)', transformOrigin: 'top center' }}>{streaks}</div>
       </div>
    </div>
  );
};

// --- LANDING PAGE INSTITUCIONAL ---
const LandingPageView = ({ onOpenLogin }) => (
  <div className="min-h-screen bg-white flex flex-col font-sans overflow-x-hidden animate-fade-in">
    <header className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-slate-800 z-40 px-6 py-4 flex items-center justify-between transition-all text-white">
      <div className="flex items-center gap-2 font-black text-2xl tracking-tight"><MapPinned size={32} className="text-blue-500" /> Vía360 <span className="text-slate-400 font-light text-lg hidden sm:inline">| MTC Perú</span></div>
      <nav className="hidden md:flex items-center gap-8 font-medium text-slate-300 text-sm">
        <a href="#sobre-nosotros" className="hover:text-blue-400 transition-colors">Sobre el Sistema</a>
        <a href="#servicios" className="hover:text-blue-400 transition-colors">Servicios Digitales</a>
        <a href="#seguridad-vial" className="hover:text-blue-400 transition-colors">Seguridad Vial</a>
      </nav>
      <button onClick={onOpenLogin} className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-bold text-sm hover:bg-blue-500 transition-colors shadow-lg flex items-center gap-2"><User size={16} /> Iniciar Sesión</button>
    </header>
    <main className="flex-1 mt-16">
      <section className="relative pt-32 pb-40 px-6 lg:px-20 overflow-hidden bg-slate-950 min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0"><img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80" alt="Autopista" className="w-full h-full object-cover opacity-10"/></div>
        <HyperspeedBackground />
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/80"></div>
        <div className="absolute inset-0 z-0 bg-slate-950/40"></div>
        <div className="relative z-10 max-w-4xl mx-auto text-center mt-8">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-sm"><ShieldCheck size={14} /> Plataforma Oficial del Estado</div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight drop-shadow-lg"><span className="block">La evolución del</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">tránsito inteligente</span> <span className="block">en el Perú</span></h1>
          <p className="text-xl text-slate-300 font-light mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">Vía360 centraliza tus trámites, clasifica tu experiencia al volante y te guía por rutas seguras usando IA.</p>
          <div className="flex justify-center gap-4">
            <button onClick={onOpenLogin} className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-500 shadow-[0_0_40px_rgba(37,99,235,0.6)] flex items-center gap-2">Ingresar a mi Perfil <ChevronRight size={20} /></button>
          </div>
        </div>
      </section>
      <section id="servicios" className="py-24 px-6 lg:px-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16"><h2 className="text-3xl font-bold text-slate-800">Todo lo que necesitas, en un solo lugar</h2></div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <User size={36} className="text-blue-600"/>, title: 'Perfil Vial', desc: 'Conoce tu nivel de experiencia, calificación y desbloquea permisos.', bg: 'bg-blue-50' },
              { icon: <Map size={36} className="text-emerald-600"/>, title: 'Mapa Inteligente', desc: 'Evita el tráfico con predicciones de IA y encuentra rutas rápidas.', bg: 'bg-emerald-50' },
              { icon: <FileBadge size={36} className="text-amber-600"/>, title: 'Trámites MTC', desc: 'Gestiona tu licencia electrónica, SOAT e infracciones.', bg: 'bg-amber-50' },
              { icon: <Users size={36} className="text-purple-600"/>, title: 'Comunidad Vial', desc: 'Reporta accidentes o tráfico pesado en tiempo real.', bg: 'bg-purple-50' }
            ].map((srv, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all"><div className={`w-16 h-16 rounded-2xl ${srv.bg} flex items-center justify-center mb-6`}>{srv.icon}</div><h3 className="text-xl font-bold text-slate-800 mb-3">{srv.title}</h3><p className="text-slate-600 text-sm">{srv.desc}</p></div>
            ))}
          </div>
        </div>
      </section>
    </main>
    <footer className="bg-slate-950 text-slate-400 py-12 px-6 border-t border-slate-900 text-center">© 2026 Ministerio de Transportes y Comunicaciones del Perú.</footer>
  </div>
);

// --- DATA NIVELES ---
const nivelesRecompensas = [
  { nombre: 'Inicial', reqViajes: '0 - 50', reqCalificacion: '4.0+', licenciaRef: 'A-I', color: 'text-slate-500', bg: 'bg-slate-100', border: 'border-slate-400', icon: Shield, beneficios: ['Acceso básico a la plataforma', 'Reporte ciudadano', 'Navegación estándar'] },
  { nombre: 'Operador Básico', reqViajes: '51 - 200', reqCalificacion: '4.2+', licenciaRef: 'A-IIa', color: 'text-emerald-600', bg: 'bg-emerald-100/50', border: 'border-emerald-500', icon: Activity, beneficios: ['Prioridad baja', '10% Dscto. Trámites', 'Navegación predictiva'] },
  { nombre: 'Operador Intermedio', reqViajes: '201 - 500', reqCalificacion: '4.5+', licenciaRef: 'A-IIb', color: 'text-blue-600', bg: 'bg-blue-100/50', border: 'border-blue-500', icon: CheckCircle, beneficios: ['Prioridad media', '20% Dscto. Trámites', 'Alerta temprana de tráfico'] },
  { nombre: 'Profesional', reqViajes: '501 - 1000', reqCalificacion: '4.7+', licenciaRef: 'A-IIIa / A-IIIb', color: 'text-indigo-600', bg: 'bg-indigo-100', border: 'border-indigo-500', icon: Star, beneficios: ['Prioridad ALTA', '30% Dscto. Trámites', '1 Curso gratis al año'] },
  { nombre: 'Experto Certificado', reqViajes: '1000+', reqCalificacion: '4.9+', licenciaRef: 'A-IIIc', color: 'text-amber-500', bg: 'bg-amber-100', border: 'border-amber-500', icon: Trophy, beneficios: ['Atención VIP 24/7', 'Trámites 100% gratuitos', 'Seguro básico incluido'] }
];

// --- VISTAS INTERNAS ---
const DashboardView = ({ userName }) => (
  <div className="space-y-6 animate-fade-in">
    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
      <div><h2 className="text-2xl font-bold text-slate-800">Hola, {userName || 'Conductor'}</h2><p className="text-slate-500">Estado de tu perfil.</p></div>
      <div className="flex gap-2"><span className="bg-indigo-100 text-indigo-800 text-xs px-3 py-1.5 rounded-full flex items-center"><Car size={14} className="mr-1.5"/> Placa: 7935-9K</span><span className="bg-slate-800 text-white text-xs px-3 py-1.5 rounded-full flex items-center"><FileCheck size={14} className="mr-1.5 text-emerald-400"/> Licencia Valida</span></div>
    </div>
    <Card className="bg-gradient-to-br from-indigo-700 to-blue-900 text-white border-none relative overflow-hidden shadow-xl p-0">
      <div className="relative z-10 p-6 md:p-8 flex flex-col lg:flex-row gap-8 lg:gap-12">
        <div className="lg:w-1/2 space-y-6">
          <div><div className="inline-flex gap-2 bg-white/20 text-blue-100 px-3 py-1 rounded-full text-xs font-bold mb-3"><Shield size={14}/> Nivel Actual</div><h3 className="text-4xl font-black">Profesional</h3></div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded-xl p-4"><p className="text-indigo-200 text-xs mb-1">Calificación</p><div className="flex items-center gap-2 text-2xl font-black">4.8 <Star size={20} className="text-amber-400 fill-amber-400"/></div></div>
            <div className="bg-white/10 rounded-xl p-4"><p className="text-indigo-200 text-xs mb-1">Viajes</p><div className="flex items-center gap-2 text-2xl font-black">642 <Navigation size={20} className="text-blue-300"/></div></div>
          </div>
        </div>
        <div className="lg:w-1/2 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-12">
          <div className="mb-4"><div className="flex justify-between text-sm font-bold text-indigo-100 mb-2"><span>Siguiente: <span className="text-amber-400">Experto Certificado</span></span><span>64%</span></div><ProgressBar progress={64} colorClass="bg-amber-400" trackClass="bg-white/20" /></div>
        </div>
      </div>
    </Card>
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      <Card className="col-span-1 lg:col-span-2">
        <h3 className="text-lg font-bold text-slate-800 mb-4">Evaluación de Comportamiento</h3>
        <table className="w-full text-sm text-left"><thead className="text-xs text-slate-500 uppercase bg-slate-50"><tr><th className="px-4 py-3">Fecha</th><th className="px-4 py-3">Evento</th><th className="px-4 py-3">Impacto</th></tr></thead><tbody>
          <tr className="border-b"><td className="px-4 py-3">12/04/2026</td><td className="px-4 py-3">Reporte Útil</td><td className="px-4 py-3 text-emerald-600 font-bold">Positivo</td></tr>
          <tr className="border-b"><td className="px-4 py-3">10/11/2025</td><td className="px-4 py-3">Exceso de velocidad leve</td><td className="px-4 py-3 text-rose-600 font-bold">Advertencia</td></tr>
        </tbody></table>
      </Card>
      <Card className="border-t-4 border-t-rose-500"><h3 className="text-lg font-bold text-slate-800 mb-4 flex"><Bell className="mr-2 text-rose-500" size={20}/> Tareas Pendientes</h3>
        <ul className="space-y-4"><li className="bg-rose-50 p-3 rounded-lg"><p className="text-sm font-bold text-rose-900">Vencimiento de SOAT</p><p className="text-xs text-rose-700">Tu SOAT vence en 15 días.</p></li></ul>
      </Card>
    </div>
  </div>
);

const IncentivesView = () => (
  <div className="space-y-6 animate-fade-in pb-12">
    <div><h2 className="text-2xl font-bold text-slate-800">Permisos y Privilegios</h2></div>
    <div className="space-y-4 mt-6">
      {nivelesRecompensas.map((nivel, idx) => {
        const Icon = nivel.icon;
        return (
          <div key={idx} className={`bg-white/80 backdrop-blur-sm rounded-2xl p-5 border-l-4 ${nivel.border} shadow-sm flex flex-col md:flex-row gap-6 hover:scale-[1.01]`}>
            <div className="md:w-56 flex items-center gap-4"><div className={`p-3 rounded-xl ${nivel.bg} ${nivel.color}`}><Icon size={28}/></div><div><h4 className={`font-black text-lg ${nivel.color}`}>{nivel.nombre}</h4></div></div>
            <div className="flex-1 flex flex-col gap-2">{nivel.beneficios.map((ben, i) => (<div key={i} className="text-sm font-medium flex items-center gap-2"><CheckCircle size={16} className={nivel.color}/> {ben}</div>))}</div>
          </div>
        );
      })}
    </div>
  </div>
);

const TrámitesView = () => (
  <div className="space-y-6 animate-fade-in"><h2 className="text-2xl font-bold text-slate-800 mb-8">Trámites Integrados (MTC)</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="hover:shadow-md"><h3 className="font-bold flex items-center mb-4"><FileBadge className="mr-2 text-blue-600"/> Licencias</h3><ul className="space-y-2 text-sm text-slate-600"><li>Revalidación</li><li>Récord del conductor</li></ul></Card>
      <Card className="hover:shadow-md"><h3 className="font-bold flex items-center mb-4"><Car className="mr-2 text-emerald-600"/> Vehículos</h3><ul className="space-y-2 text-sm text-slate-600"><li>Consulta SOAT</li><li>Infracciones SAT</li></ul></Card>
    </div>
  </div>
);

const EducacionVialView = () => (
  <div className="space-y-8 animate-fade-in pb-12"><h2 className="text-2xl font-bold text-slate-800">Cursos de Educación Vial</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col"><img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop" className="h-48 object-cover"/><div className="p-6"><h3 className="text-xl font-bold text-slate-800">Curso de Seguridad Vial</h3><button className="w-full mt-4 bg-blue-50 text-blue-700 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-colors">Inscríbete aquí</button></div></div>
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col"><img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop" className="h-48 object-cover"/><div className="p-6"><h3 className="text-xl font-bold text-slate-800">Manejo Defensivo</h3><button className="w-full mt-4 bg-blue-50 text-blue-700 py-3 rounded-xl font-bold hover:bg-blue-600 hover:text-white transition-colors">Inscríbete aquí</button></div></div>
    </div>
  </div>
);

const ReportesView = ({ reportes }) => (
  <div className="space-y-6 animate-fade-in pb-12"><h2 className="text-2xl font-bold text-slate-800 mb-6">Comunidad de Reportes</h2>
    {reportes.map((reporte) => (
      <Card key={reporte.id}>
        <div className="flex justify-between items-start"><h4 className="font-bold text-slate-800">{reporte.user}</h4><span className="text-xs bg-slate-100 px-2 py-1 rounded">{reporte.type}</span></div>
        <p className="text-sm text-slate-600 mt-2">{reporte.description}</p>
        <div className="text-xs text-slate-400 mt-2 flex gap-3"><span className="flex items-center gap-1"><Clock size={12}/> {reporte.time}</span><span className="flex items-center gap-1"><MapPin size={12}/> {reporte.sector}</span></div>
      </Card>
    ))}
  </div>
);

const MapView = ({ currentUser, onAddReport, onNavigate, isFullscreen, setIsFullscreen }) => {
  const [showReportModal, setShowReportModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isRouting, setIsRouting] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const [mapCenter, setMapCenter] = useState('-6.2281861,-77.876798'); 
  const [locationError, setLocationError] = useState('');

  const requestLocation = () => {
    setLocationError('Buscando...');
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => { setMapCenter(`${pos.coords.latitude},${pos.coords.longitude}`); setLocationError(''); },
        () => { setLocationError('GPS bloqueado. Simulando...'); setTimeout(() => { setMapCenter('-6.230,-77.873'); setLocationError(''); }, 1500); },
        { enableHighAccuracy: true }
      );
    }
  };

  return (
    <div className={`animate-fade-in flex flex-col bg-white overflow-hidden transition-all ${isFullscreen ? 'h-full w-full rounded-none border-none' : 'h-[calc(100vh-100px)] rounded-2xl shadow-sm border border-slate-200 relative'}`}>
      {!isNavigating && (
        <div className="absolute top-4 left-4 right-4 z-30 pointer-events-none">
          <form onSubmit={(e)=>{e.preventDefault(); setIsRouting(true);}} className="max-w-xl mx-auto flex items-center bg-white/95 rounded-full shadow-lg border px-4 py-3 pointer-events-auto">
            <Search className="text-slate-400 mr-3" size={20} /><input type="text" placeholder="¿A dónde vas?" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="flex-1 outline-none bg-transparent"/>
          </form>
        </div>
      )}
      <div className="flex-1 bg-[#e5e3df] relative overflow-hidden">
        <iframe title="Mapa" src={`https://www.google.com/maps?q=${mapCenter}&hl=es-419&z=15&output=embed`} width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" className="absolute inset-0 z-0"></iframe>
        {!isRouting && !isNavigating && !showReportModal && (
          <div className="absolute right-4 bottom-24 z-20 flex flex-col items-end"><button onClick={requestLocation} className="bg-white p-3.5 rounded-full shadow-lg text-slate-600 hover:text-blue-600"><Navigation size={22} /></button></div>
        )}
        {isNavigating && <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 z-20"><div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shadow-lg"><Navigation2 size={20} className="text-white transform -rotate-45" /></div></div>}
      </div>
      {!isRouting && !isNavigating && !showReportModal && (
        <div className="absolute bottom-4 w-full flex justify-center z-20"><button onClick={() => setShowReportModal(true)} className="bg-rose-500 text-white px-8 py-3.5 rounded-2xl shadow-lg font-bold flex gap-3"><AlertOctagon size={24} /> Reportar Incidencia</button></div>
      )}
      {isRouting && (
        <div className="absolute bottom-0 w-full bg-white rounded-t-3xl shadow-2xl z-30 p-5 md:p-8">
          <div className="max-w-3xl mx-auto flex justify-between items-center mb-5"><h3 className="font-bold text-xl text-slate-800">Ruta seleccionada</h3><button onClick={() => setIsRouting(false)}><X/></button></div>
          <button onClick={() => { setIsRouting(false); setIsNavigating(true); }} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold flex justify-center gap-2 text-lg"><Navigation2 size={24} /> Iniciar Ruta</button>
        </div>
      )}
      {isNavigating && (
        <div className={`bg-white p-5 z-30 w-full flex justify-between items-center shadow-2xl ${isFullscreen ? 'absolute bottom-8 left-1/2 transform -translate-x-1/2 rounded-full w-auto gap-8 px-8' : 'border-t'}`}>
          <div className="flex gap-4 items-center"><h3 className="font-bold text-3xl text-emerald-600">5 min</h3><span className="text-sm text-slate-500">1.2 km</span></div>
          <div className="flex gap-3">
            {!isFullscreen && <button onClick={() => setIsFullscreen(true)} className="bg-slate-100 px-5 py-3 rounded-xl font-bold flex gap-2"><Maximize size={20}/> Pantalla Completa</button>}
            {isFullscreen && <button onClick={() => setIsFullscreen(false)} className="bg-slate-100 p-3 rounded-full"><Minimize size={20}/></button>}
            <button onClick={() => { setIsNavigating(false); setIsFullscreen(false); }} className="bg-rose-100 text-rose-600 px-5 py-3 rounded-xl font-bold flex gap-2"><X size={20}/> Salir</button>
          </div>
        </div>
      )}
    </div>
  );
};

const LoginModal = ({ isOpen, onClose, onLogin }) => {
  const [isReg, setIsReg] = useState(false); const [user, setUser] = useState(''); const [pass, setPass] = useState(''); const [licencia, setLicencia] = useState('');
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-2xl w-full max-w-md p-8 relative"><button onClick={onClose} className="absolute top-4 right-4"><X/></button>
        <div className="text-center mb-6"><h2 className="text-2xl font-bold">{isReg ? 'Registrarse' : 'Iniciar Sesión'}</h2></div>
        <div className="space-y-4">
          {isReg && <div><label className="text-sm font-medium">N° Licencia</label><input type="text" onChange={e=>setLicencia(e.target.value)} className="w-full border p-2 rounded-xl mt-1" placeholder="Ej: U73876756"/></div>}
          <div><label className="text-sm font-medium">Usuario</label><input type="text" onChange={e=>setUser(e.target.value)} className="w-full border p-2 rounded-xl mt-1"/></div>
          <div><label className="text-sm font-medium">Contraseña</label><input type="password" onChange={e=>setPass(e.target.value)} className="w-full border p-2 rounded-xl mt-1"/></div>
          <button onClick={() => onLogin(user || 'Manuel Alexis')} className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl">Ingresar</button>
        </div>
        <p className="text-center mt-4 text-sm"><button onClick={() => setIsReg(!isReg)} className="text-blue-600 font-bold">{isReg ? 'Ya tengo cuenta' : 'Regístrate aquí'}</button></p>
      </div>
    </div>
  );
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState('');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [currentView, setCurrentView] = useState('home'); 
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMapFullscreen, setIsMapFullscreen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => { if (currentView !== 'map') setIsMapFullscreen(false); }, [currentView]);

  const reportes = [{ id: 1, user: 'Carlos Ruiz', time: '09:15 AM', type: '🚧 Obras en vía', description: 'Carril derecho cerrado.', sector: 'Jirón Amazonas' }];
  const menuItems = [
    { id: 'dashboard', label: 'Mi Perfil Vial', icon: LayoutDashboard }, { id: 'map', label: 'Mapa & Reportes', icon: MapPinned },
    { id: 'reportes', label: 'Comunidad', icon: MessageSquare }, { id: 'tramites', label: 'Trámites MTC', icon: FileBadge },
    { id: 'education', label: 'Educación Vial', icon: GraduationCap }
  ];

  if (!isAuthenticated && currentView === 'home') {
    return (
      <div className={isDarkMode ? 'dark-theme' : ''}>
        <SplashCursor COLOR="#7f0bee" />
        <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} onLogin={(u) => { setIsAuthenticated(true); setCurrentUser(u); setIsLoginModalOpen(false); setCurrentView('dashboard'); }} />
        <LandingPageView onOpenLogin={() => setIsLoginModalOpen(true)} />
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-slate-50/40 font-sans flex flex-col md:flex-row relative overflow-hidden ${isDarkMode ? 'dark-theme bg-slate-900/90' : ''}`}>
      <SilkBackground color={isDarkMode ? "#1e3a8a" : "#3b82f6"} speed={5} />
      <SplashCursor COLOR={isDarkMode ? "#a855f7" : "#7f0bee"} />
      
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white/85 backdrop-blur-xl border-r border-slate-200/50 transform transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} ${isMapFullscreen ? 'hidden' : 'md:relative md:translate-x-0 flex flex-col'} shadow-sm`}>
        <div className="p-6 flex justify-between items-center border-b border-slate-200/50"><div className="flex items-center gap-2 text-blue-700 font-bold text-xl"><MapPinned size={28} /> Vía360</div><button className="md:hidden" onClick={() => setIsMobileMenuOpen(false)}><X/></button></div>
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon; const isActive = currentView === item.id;
            return <button key={item.id} onClick={() => { setCurrentView(item.id); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${isActive ? 'bg-blue-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100'}`}><Icon size={20} className={isActive ? 'text-white' : 'text-slate-400'} /> {item.label}</button>;
          })}
          <div className="pt-4 mt-4 border-t border-slate-200/50">
            <a href="https://whatsapp.com/channel/0029VbAz7TT1XquVrBIIhx3n" target="_blank" rel="noreferrer" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-md">Canal WhatsApp <ExternalLink size={14} className="ml-auto opacity-80" /></a>
          </div>
        </nav>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className={`bg-white/85 backdrop-blur-xl border-b border-slate-200/50 px-4 md:px-8 py-4 items-center justify-between z-10 shrink-0 shadow-sm ${isMapFullscreen ? 'hidden' : 'flex'}`}>
          <div className="flex items-center"><button className="md:hidden mr-4" onClick={() => setIsMobileMenuOpen(true)}><Menu/></button><h1 className="text-lg font-bold text-slate-800">{menuItems.find(i => i.id === currentView)?.label || 'Vía360'}</h1></div>
          <div className="flex items-center gap-4">
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 text-slate-400 hover:text-blue-500 bg-white/50 rounded-full" title="Modo Oscuro">{isDarkMode ? <Sun size={20} className="text-amber-400"/> : <Moon size={20}/>}</button>
            <div className="flex items-center pl-4 border-l border-slate-200"><div className="w-8 h-8 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-sm uppercase mr-2">{currentUser.substring(0,2)}</div><span className="text-sm font-medium mr-2">{currentUser}</span><button onClick={() => { setIsAuthenticated(false); setCurrentView('home'); }} className="text-slate-400 hover:text-rose-500"><LogOut size={20}/></button></div>
          </div>
        </header>
        <div className={`flex-1 overflow-y-auto flex flex-col ${isMapFullscreen ? 'p-0' : 'p-4 md:p-8'}`}>
          <div className={`flex-1 w-full ${isMapFullscreen ? '' : 'max-w-6xl mx-auto'}`}>
            {currentView === 'dashboard' && <DashboardView userName={currentUser} />}
            {currentView === 'tramites' && <TrámitesView />}
            {currentView === 'map' && <MapView currentUser={currentUser} onNavigate={setCurrentView} isFullscreen={isMapFullscreen} setIsFullscreen={setIsMapFullscreen} />}
            {currentView === 'reportes' && <ReportesView reportes={reportes} />}
            {currentView === 'education' && <EducacionVialView />}
          </div>
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Montserrat', sans-serif !important; }
        .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        
        .dark-theme .bg-white { background-color: #1e293b !important; }
        .dark-theme .bg-slate-50 { background-color: #0f172a !important; }
        .dark-theme .bg-slate-100 { background-color: #334155 !important; }
        .dark-theme .bg-white\\/85 { background-color: rgba(30, 41, 59, 0.85) !important; }
        .dark-theme .text-slate-800 { color: #f8fafc !important; }
        .dark-theme .text-slate-600 { color: #cbd5e1 !important; }
        .dark-theme .border-slate-100, .dark-theme .border-slate-200 { border-color: #334155 !important; }
        .dark-theme iframe { filter: invert(90%) hue-rotate(180deg) brightness(110%) contrast(90%); }
      `}} />
    </div>
  );
}