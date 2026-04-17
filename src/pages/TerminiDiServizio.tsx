import { Link } from 'react-router-dom';
import { Anchor } from 'lucide-react';

export default function TerminiDiServizio() {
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
        <h1 className="text-4xl font-bold text-sardo-blue mb-2">Termini di Servizio</h1>
        <p className="text-slate-dark/50 text-sm mb-10">Ultimo aggiornamento: Aprile 2024</p>

        <div className="space-y-10 text-slate-dark/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">1. Accettazione dei Termini</h2>
            <p>Utilizzando il sito web di Sa Pescheria di Caletta, l'utente accetta integralmente i presenti Termini di Servizio. In caso di disaccordo, si prega di non utilizzare il sito.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">2. Prenotazioni</h2>
            <p>Le richieste di prenotazione inviate tramite il modulo online sono da considerarsi come richieste e non come conferme definitive. La prenotazione si intende confermata solo a seguito di comunicazione esplicita da parte del personale del ristorante. In caso di impossibilità a presentarsi, si richiede la cortesia di disdire almeno 24 ore prima.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">3. Limitazione di Responsabilità</h2>
            <p>Sa Pescheria di Caletta non è responsabile per eventuali disservizi tecnici del sito, interruzioni del servizio o informazioni non aggiornate relative al menù e ai prezzi. Il menù e i prezzi indicati sul sito sono puramente indicativi e possono variare in base alla disponibilità del pescato giornaliero.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">4. Proprietà Intellettuale</h2>
            <p>Tutti i contenuti presenti sul sito (testi, immagini, loghi) sono di proprietà di Sa Pescheria di Caletta e sono protetti dalle vigenti normative sul diritto d'autore. È vietata la riproduzione senza autorizzazione scritta.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">5. Legge Applicabile</h2>
            <p>I presenti Termini di Servizio sono regolati dalla legge italiana. Per qualsiasi controversia è competente il Foro di Oristano.</p>
          </section>
        </div>

        <Link to="/" className="inline-block mt-12 text-sardo-blue font-bold hover:text-ambra transition-colors">
          ← Torna alla Home
        </Link>
      </div>
    </div>
  );
}
