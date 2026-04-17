import { useState, useEffect } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TerminiDiServizio from './pages/TerminiDiServizio';
import CookieSettings from './pages/CookieSettings';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  X, 
  Phone, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  ChevronRight, 
  Utensils, 
  Award,
  ArrowRight,
  Anchor,
  Droplets
} from 'lucide-react';

// Menu Data
const MENU_DATA = {
  antipasti: [
    { name: "Antipasto di mare misto", desc: "Gamberi, cozze, vongole, polpo, acciughe marinate", price: "€18" },
    { name: "Bottarga di muggine", desc: "Su crostini sardi con burro di qualità", price: "€16" },
    { name: "Carpaccio di tonno", desc: "Con capperi locali e limone fresco", price: "€15" },
    { name: "Alici marinate", desc: "In aceto di vino e erbe aromatiche sarde", price: "€12" },
    { name: "Cozze gratinate", desc: "Al forno con pane profumato", price: "€13" },
    { name: "Polpo alla brace", desc: "Con rucola e pomodorini freschi", price: "€16" },
    { name: "Frittura di paranza", desc: "Pescato piccolo in olio extravergine d'oliva superiore", price: "€13" },
    { name: "Totani fritti", desc: "In olio extravergine d'oliva", price: "€13" },
    { name: "Frittura mista di pesce", desc: "Olio EVO di alta qualità", price: "€15" },
    { name: "Calamari fritti", desc: "Tenerezza e croccantezza", price: "€13" },
    { name: "Gamberi fritti", desc: "Il meglio del nostro mare", price: "€15" },
    { name: "Polpette di baccalà", desc: "Ricetta della casa", price: "€11" }
  ],
  primi: [
    { name: "Spaghetti alle vongole veraci", desc: "Classico intramontabile del mare", price: "€16" },
    { name: "Linguine ai ricci di mare", desc: "Il sapore intenso del mare sardo", price: "€22" },
    { name: "Malloreddus allo scorfano", desc: "Gnocchetti sardi con sugo di scorfano fresco", price: "€17" },
    { name: "Culurgiones di mare", desc: "Pasta ripiena con burro di acciughe", price: "€17" },
    { name: "Risotto allo zafferano e gamberi", desc: "Con gamberi rossi di Alghero e zafferano locale", price: "€19" },
    { name: "Zuppa di pesce alla sarda", desc: "Tradizione e freschezza in ogni cucchiaio", price: "€18" }
  ],
  secondi: [
    { name: "Grigliata mista di pesce", desc: "Su ordinazione, per 2 persone (prezzo secondo pescato)", price: "€28" },
    { name: "Dentice al forno", desc: "Con patate dorate e pomodorini", price: "€22" },
    { name: "Orata in crosta di sale", desc: "Cottura lenta per preservare i sapori", price: "€17" },
    { name: "Triglie alla vernaccia", desc: "Sfumate con il celebre vino locale", price: "€19" },
    { name: "Spiedini di mare alla brace", desc: "Cottura a fuoco vivo", price: "€16" },
    { name: "Aragosta alla catalana", desc: "Su disponibilità e prenotazione - specialità regionale", price: "€34" }
  ],
  contorni: [
    { name: "Insalata mista", desc: "Verdure di stagione", price: "€5" },
    { name: "Verdure grigliate", desc: "Sapori dell'orto", price: "€7" },
    { name: "Patate al forno", desc: "Con rosmarino selvatico", price: "€6" }
  ],
  dolci: [
    { name: "Seadas con miele sardo", desc: "Il dolce simbolo della Sardegna" },
    { name: "Panna cotta al limone", desc: "Fresca e delicata" },
    { name: "Dolce del giorno", desc: "Le creazioni della nostra cucina" }
  ]
};

const DAILY_CATCH = [
  { name: "Triglie alla Vernaccia", img: "/triglie-alla-vernaccia.webp" },
  { name: "Zuppa di Arselle", img: "/zuppa-di-arselle.webp" },
  { name: "Dentice al Forno", img: "/dentice-al-forno.webp" },
  { name: "Polpo alla Brace", img: "/polpo-alla-brace.jpg" },
  { name: "Linguine ai Ricci", img: "/linguine-ai-ricci.jpg" },
  { name: "Frittura di Paranza", img: "/frittura-di-paranza.jpg" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('antipasti');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <Routes>
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/termini-di-servizio" element={<TerminiDiServizio />} />
      <Route path="/cookie-settings" element={<CookieSettings />} />
      <Route path="/" element={<HomePage scrollToSection={scrollToSection} isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} activeTab={activeTab} setActiveTab={setActiveTab} />} />
    </Routes>
  );
}

function HomePage({ scrollToSection, isMenuOpen, setIsMenuOpen, activeTab, setActiveTab }: {
  scrollToSection: (id: string) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (v: boolean) => void;
  activeTab: string;
  setActiveTab: (v: string) => void;
}) {
  return (
    <div className="min-h-screen selection:bg-ambra/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/90 backdrop-blur-md border-b border-sand/30">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center text-slate-dark">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-10 h-10 bg-sardo-blue rounded-full flex items-center justify-center text-cream">
              <Anchor size={20} />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-sardo-blue">
              Sa Pescheria di Caletta
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 text-sm font-medium uppercase tracking-widest">
            {['Home', 'Storia', 'Pescato', 'Menù', 'Contatti'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="hover:text-ambra transition-colors duration-300"
              >
                {item}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('prenota')}
              className="bg-sardo-blue text-cream px-6 py-2 rounded-full hover:bg-ambra transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Prenota
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-sardo-blue" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-cream border-b border-sand md:hidden p-6 space-y-4 shadow-xl"
            >
              {['Home', 'Storia', 'Pescato', 'Menù', 'Contatti', 'Prenota'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left text-lg font-serif border-b border-sand/20 pb-2"
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Fictional Notice */}
      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden pt-16">
        <div 
          className="absolute inset-0 z-0 parallax-hero"
          style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('/banner-hero.jpg')`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        />
        <div className="relative z-10 text-center text-cream px-6 max-w-4xl">
          <span className="inline-block text-[10px] text-cream/50 border border-cream/20 rounded-full px-3 py-0.5 mb-4 tracking-wide">
            Sito dimostrativo — il ristorante è fittizio
          </span>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-ambra font-serif italic text-xl mb-4 italic"
          >
            Benènnidu a Bosa Marina
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-8xl font-bold mb-8 leading-tight"
          >
            Sa Pescheria di Caletta
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-lg md:text-2xl mb-12 font-light tracking-wide max-w-2xl mx-auto"
          >
            Dove il mare incontra la tavola ogni mattina. Autenticità, freschezza e amore per la nostra terra.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center"
          >
            <button 
              onClick={() => scrollToSection('menù')}
              className="bg-cream text-sardo-blue px-10 py-4 rounded-full font-bold text-lg hover:bg-ambra hover:text-cream transition-all duration-300"
            >
              Scopri il Menù
            </button>
            <button 
              onClick={() => scrollToSection('prenota')}
              className="bg-transparent border-2 border-cream text-cream px-10 py-4 rounded-full font-bold text-lg hover:bg-cream hover:text-sardo-blue transition-all duration-300"
            >
              Prenota un Tavolo
            </button>
          </motion.div>
        </div>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cream opacity-70"
        >
          <Droplets className="animate-bounce" />
        </motion.div>
      </section>

      {/* Story Section */}
      <section id="storia" className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid md:grid-rows-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-ambra opacity-50" />
            <img 
              src="/banner-hero.png" 
              alt="Barca di pescatori sardi" 
              className="rounded-2xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-1/2 p-6 bg-sardo-blue text-cream rounded-xl z-20 shadow-xl hidden md:block">
              <p className="font-serif italic text-lg">"Nessun intermediario tra il mare e il tuo piatto."</p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ambra font-bold tracking-[0.2em] uppercase text-sm mb-4 block">La Nostra Filosofia</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-sardo-blue">La Freschezza Prima di Tutto</h2>
            <div className="space-y-6 text-lg text-slate-dark/80 leading-relaxed font-light">
              <p>
                A Bosa Marina, dove il fiume Temo incontra l'abbraccio salato del mare, nasce <span className="font-semibold text-sardo-blue">Sa Pescheria di Caletta</span>. Non siamo solo un ristorante, siamo il punto d'approdo di una tradizione millenaria.
              </p>
              <p>
                Ogni mattina, quando le prime luci dell'alba colorano le case pastello di Bosa, i nostri pescatori rientrano in porto. È in quel momento che inizia la nostra giornata: selezioniamo a mano il meglio del pescato, seguendo i ritmi lenti e sapienti della natura.
              </p>
              <p>
                La nostra cucina è un omaggio alla semplicità sarda. Non cerchiamo di mascherare i sapori, ma di esaltarli. Usiamo solo olio extravergine d'oliva delle nostre colline, sale di Sardegna e erbe aromatiche raccolte selvatiche. Qui, il pesce mangiato a mezzogiorno nuotava ancora in mare all'alba.
              </p>
            </div>
            <div className="mt-12 flex space-x-12">
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-ambra">0km</p>
                <p className="text-xs uppercase tracking-widest mt-1 opacity-60">Filiera Corta</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-ambra">100%</p>
                <p className="text-xs uppercase tracking-widest mt-1 opacity-60">Olio EVO Sardo</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-serif font-bold text-ambra">24h</p>
                <p className="text-xs uppercase tracking-widest mt-1 opacity-60">Massima Freschezza</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Daily Catch Section */}
      <section id="pescado" className="bg-sand/20 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-sardo-blue mb-4">I Pescati del Giorno</h2>
            <p className="text-lg text-slate-dark/70 max-w-2xl mx-auto font-light leading-relaxed">
              Il nostro menù è scritto dalle onde. Ecco alcune delle specialità che potresti trovare oggi, preparate con ciò che il mare ha voluto donarci.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DAILY_CATCH.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-2xl bg-cream shadow-md hover:shadow-xl transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-ambra text-cream text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    Disponibilità variabile
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-sardo-blue group-hover:text-ambra transition-colors">{item.name}</h3>
                  <div className="mt-4 flex items-center text-sm font-medium text-slate-dark/60">
                    <span className="flex items-center"><Droplets size={14} className="mr-1 text-sardo-blue" /> Pesce Locale</span>
                    <span className="mx-2">•</span>
                    <span className="flex items-center"><Utensils size={14} className="mr-1 text-sardo-blue" /> Fresco</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 bg-sardo-blue text-cream rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between shadow-2xl overflow-hidden relative">
            <div className="absolute -right-20 -bottom-20 w-64 h-64 border-8 border-cream/5 rounded-full" />
            <div className="relative z-10 mb-8 md:mb-0 max-w-xl text-center md:text-left">
              <h3 className="text-2xl font-bold mb-4 italic">Ti stai chiedendo cosa abbiamo pescato stamattina?</h3>
              <p className="opacity-80 text-lg">Chiamaci ora per conoscere le disponibilità aggiornate in tempo reale direttamente dalla cucina.</p>
            </div>
            <a 
              href="tel:+39012345678" 
              className="relative z-10 bg-ambra text-cream px-10 py-5 rounded-full font-bold flex items-center space-x-3 hover:scale-105 transition-transform shadow-xl"
            >
              <Phone size={20} />
              <span>Chiedi al nostro Staff</span>
            </a>
          </div>
        </div>
      </section>

      {/* Full Menu Section */}
      <section id="menù" className="py-24 px-6 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-ambra font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Carta Gastronomica</span>
          <h2 className="text-4xl md:text-5xl font-bold text-sardo-blue mb-4">Il Nostro Menù</h2>
          <div className="w-24 h-1 bg-sand mx-auto rounded-full" />
        </div>

        {/* Menu Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.keys(MENU_DATA).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 border-2 ${
                activeTab === cat 
                ? 'bg-sardo-blue border-sardo-blue text-cream shadow-lg scale-105' 
                : 'border-sand/40 text-slate-dark/60 hover:border-ambra hover:text-ambra'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
        >
          {MENU_DATA[activeTab as keyof typeof MENU_DATA].map((item, idx) => (
            <div key={idx} className="group relative">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-slate-dark group-hover:text-ambra transition-colors flex items-center">
                  {item.name}
                  {item.highlight && (
                    <span className="ml-3 text-[10px] bg-sand text-sardo-blue px-2 py-0.5 rounded-sm uppercase tracking-tighter">In Olio EVO</span>
                  )}
                </h4>
                <div className="h-[1px] flex-grow mx-4 bg-sand/30 self-center hidden sm:block" />
                <span className="font-serif italic text-ambra font-bold whitespace-nowrap">
                  {item.price ?? (activeTab === 'dolci' ? '€8' : activeTab === 'primi' ? '€16' : '€14')}
                </span>
              </div>
              <p className="text-slate-dark/60 text-sm font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Special Menu Notice */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-cream border-2 border-sand/30 p-10 rounded-3xl shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Award size={100} />
            </div>
            <h4 className="text-2xl font-bold text-sardo-blue mb-4 font-serif italic">Menù Degustazione Mare</h4>
            <p className="text-slate-dark/70 mb-6 text-sm">
              Antipasto misto della casa + Primo a scelta + Secondo del giorno pescato all'alba + Dolce + Acqua + Vino della casa.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-ambra font-bold">Chiedici il prezzo oggi</span>
              <button className="text-sardo-blue font-bold text-xs uppercase tracking-widest flex items-center hover:translate-x-1 transition-transform">
                Scopri <ArrowRight size={14} className="ml-2" />
              </button>
            </div>
          </div>
          <div className="bg-cream border-2 border-sand/30 p-10 rounded-3xl shadow-sm relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <Clock size={100} />
            </div>
            <h4 className="text-2xl font-bold text-sardo-blue mb-4 font-serif italic">Pranzo Veloce</h4>
            <p className="text-slate-dark/70 mb-6 text-sm">
              La soluzione ideale per una pausa di qualità. Primo del giorno a scelta tra le proposte della cucina + Acqua minerale.
            </p>
            <div className="flex justify-between items-center">
              <span className="text-ambra font-bold">€18,00</span>
              <button className="text-sardo-blue font-bold text-xs uppercase tracking-widest flex items-center hover:translate-x-1 transition-transform">
                Vedi opzioni <ArrowRight size={14} className="ml-2" />
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center text-xs text-slate-dark/40 uppercase tracking-[0.2em]">
          <p>Tutti i nostri piatti possono contenere allergeni. Chiedete informazioni al personale.</p>
        </div>
      </section>

      {/* Reservation Form */}
      <section id="prenota" className="py-24 bg-sardo-blue text-cream overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 w-64 h-64 border-2 border-cream rounded-full" />
          <div className="absolute bottom-40 right-20 w-80 h-80 border-2 border-cream rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-5 gap-16 relative z-10">
          <div className="md:col-span-2 space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">Prenota un Tavolo</h2>
            <p className="text-lg opacity-80 font-light leading-relaxed">
              Il nostro ristorante è piccolo e curato, come la barca di un pescatore. La prenotazione è caldamente consigliata, specialmente nei weekend e durante la stagione estiva.
            </p>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cream/10 rounded-xl flex items-center justify-center border border-cream/20">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-widest opacity-60 mb-1">Telefono</p>
                  <p className="text-xl">+39 0785 123 4567</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-cream/10 rounded-xl flex items-center justify-center border border-cream/20">
                  <Clock size={24} />
                </div>
                <div>
                  <p className="text-sm uppercase tracking-widest opacity-60 mb-1">Orari di Apertura</p>
                  <p className="text-xl">Mar–Dom: 12:30–15:00 / 19:30–23:00</p>
                  <p className="text-sm text-ambra">Lunedì Chiuso</p>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <form className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-cream p-8 md:p-12 rounded-3xl shadow-2xl text-slate-dark">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-70">Nome e Cognome</label>
                <input type="text" placeholder="Mario Rossi" className="w-full bg-sand/20 border-sand/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-ambra/50 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-70">Telefono</label>
                <input type="tel" placeholder="+39 340 123 4567" className="w-full bg-sand/20 border-sand/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-ambra/50 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-70">Data</label>
                <input type="date" className="w-full bg-sand/20 border-sand/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-ambra/50 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-70">Ora</label>
                <select className="w-full bg-sand/20 border-sand/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-ambra/50 transition-all appearance-none">
                  <option>12:30</option>
                  <option>13:00</option>
                  <option>13:30</option>
                  <option>19:30</option>
                  <option>20:00</option>
                  <option>20:30</option>
                  <option>21:00</option>
                </select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-70">Numero di Persone</label>
                <input type="number" min="1" max="10" placeholder="2" className="w-full bg-sand/20 border-sand/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-ambra/50 transition-all" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label className="text-xs uppercase tracking-widest font-bold opacity-70">Note Speciali</label>
                <textarea rows={3} placeholder="Allergie, compleanni, preferenze tavolo..." className="w-full bg-sand/20 border-sand/40 p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-ambra/50 transition-all resize-none"></textarea>
              </div>
              <button 
                type="button" 
                className="sm:col-span-2 bg-sardo-blue text-cream py-5 rounded-full font-bold text-lg hover:bg-ambra transition-all shadow-xl active:scale-95"
              >
                Invia Richiesta Prenotazione
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Where We Are Section */}
      <section id="contatti" className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-ambra font-bold tracking-[0.2em] uppercase text-sm mb-4 block">Dove Siamo</span>
          <h2 className="text-4xl md:text-5xl font-bold text-sardo-blue mb-8 leading-tight">Vieni a trovarci a Bosa Marina</h2>
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="w-14 h-14 bg-sardo-blue/5 rounded-2xl flex items-center justify-center text-sardo-blue border border-sardo-blue/10 shrink-0">
                <MapPin size={28} />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-dark mb-1">Via del Lungomare 12</p>
                <p className="text-slate-dark/60">08013 Bosa Marina (OR), Sardegna</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="w-14 h-14 bg-sardo-blue/5 rounded-2xl flex items-center justify-center text-sardo-blue border border-sardo-blue/10 shrink-0">
                <Droplets size={28} />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-dark mb-1">Affacciati sul mare</p>
                <p className="text-slate-dark/60">A pochi passi dalla spiaggia e dai moli dei pescatori.</p>
              </div>
            </div>
            <div className="pt-8 flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-sand flex items-center justify-center text-sardo-blue hover:bg-sardo-blue hover:text-cream transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-sand flex items-center justify-center text-sardo-blue hover:bg-sardo-blue hover:text-cream transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="h-[500px] w-full rounded-3xl overflow-hidden shadow-inner relative">
          <iframe
            title="Mappa Sa Pescheria di Caletta"
            src="https://maps.google.com/maps?q=Bosa+Marina,+Sardinia,+Italy&z=15&output=embed&hl=it"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            href="https://www.google.com/maps/search/Via+del+Lungomare+12+Bosa+Marina"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-[1000] bg-cream px-8 py-4 rounded-full shadow-2xl flex items-center space-x-3 hover:-translate-y-1 transition-transform"
          >
            <MapPin className="text-ambra" />
            <span className="font-bold">Apri in Google Maps</span>
            <ChevronRight size={18} className="text-sand" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cream border-t border-sand/30 py-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0 text-center md:text-left">
          <div>
            <div className="flex items-center space-x-2 justify-center md:justify-start mb-4">
              <Anchor size={24} className="text-sardo-blue" />
              <span className="text-2xl font-serif font-bold text-sardo-blue">Sa Pescheria di Caletta</span>
            </div>
            <p className="text-slate-dark/50 text-sm max-w-sm">
              Qualità, freschezza e amore per il mare. Il ristorante di pesce che cercavi nella splendida cornice di Bosa Marina.
            </p>
          </div>
          <div className="flex flex-col md:items-end space-y-4">
            <div className="flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-dark/60">
              <Link to="/privacy-policy" className="hover:text-ambra">Privacy Policy</Link>
              <Link to="/termini-di-servizio" className="hover:text-ambra">Termini di Servizio</Link>
              <Link to="/cookie-settings" className="hover:text-ambra">Cookie Settings</Link>
            </div>
            <p className="text-xs text-slate-dark/40 font-light italic">
              Fatto con amore a Bosa Marina, Sardegna © 2024
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
