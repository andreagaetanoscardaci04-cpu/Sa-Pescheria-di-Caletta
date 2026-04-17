import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Anchor } from 'lucide-react';

export default function CookieSettings() {
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  return (
    <div className="min-h-screen bg-cream">
      <nav className="bg-cream border-b border-sand/30 px-6 py-4">
        <Link to="/" className="flex items-center space-x-2 w-fit">
          <div className="w-10 h-10 bg-sardo-blue rounded-full flex items-center justify-center text-cream">
            <Anchor size={20} />
          </div>
          <span className="text-xl font-serif font-bold text-sardo-blue">Sa Pescheria di Caletta</span>
        </Link>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-sardo-blue mb-2">Cookie Settings</h1>
        <p className="text-slate-dark/50 text-sm mb-10">Gestisci le tue preferenze sui cookie</p>

        <div className="space-y-6">
          {/* Necessary */}
          <div className="bg-white rounded-2xl p-6 border border-sand/30 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold text-sardo-blue">Cookie Tecnici</h2>
              <span className="text-xs font-bold uppercase tracking-widest text-ambra bg-ambra/10 px-3 py-1 rounded-full">Sempre attivi</span>
            </div>
            <p className="text-slate-dark/70 text-sm leading-relaxed">
              Necessari per il corretto funzionamento del sito. Non possono essere disattivati in quanto essenziali per la navigazione e l'utilizzo delle funzionalità di base.
            </p>
          </div>

          {/* Analytics */}
          <div className="bg-white rounded-2xl p-6 border border-sand/30 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold text-sardo-blue">Cookie Analitici</h2>
              <button
                onClick={() => setAnalytics(!analytics)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${analytics ? 'bg-sardo-blue' : 'bg-sand'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${analytics ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
            <p className="text-slate-dark/70 text-sm leading-relaxed">
              Ci aiutano a capire come i visitatori interagiscono con il sito, raccogliendo informazioni in forma anonima per migliorare l'esperienza di navigazione.
            </p>
          </div>

          {/* Marketing */}
          <div className="bg-white rounded-2xl p-6 border border-sand/30 shadow-sm">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-lg font-bold text-sardo-blue">Cookie di Marketing</h2>
              <button
                onClick={() => setMarketing(!marketing)}
                className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${marketing ? 'bg-sardo-blue' : 'bg-sand'}`}
              >
                <span className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-300 ${marketing ? 'translate-x-7' : 'translate-x-1'}`} />
              </button>
            </div>
            <p className="text-slate-dark/70 text-sm leading-relaxed">
              Utilizzati per mostrare annunci pertinenti in base agli interessi dell'utente. Possono essere condivisi con partner pubblicitari di terze parti.
            </p>
          </div>
        </div>

        <button className="mt-10 bg-sardo-blue text-cream px-10 py-4 rounded-full font-bold hover:bg-ambra transition-colors duration-300">
          Salva Preferenze
        </button>

        <Link to="/" className="inline-block mt-6 ml-6 text-sardo-blue font-bold hover:text-ambra transition-colors">
          ← Torna alla Home
        </Link>
      </div>
    </div>
  );
}
