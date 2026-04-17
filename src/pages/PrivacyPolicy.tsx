import { Link } from 'react-router-dom';
import { Anchor } from 'lucide-react';

export default function PrivacyPolicy() {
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
        <h1 className="text-4xl font-bold text-sardo-blue mb-2">Privacy Policy</h1>
        <p className="text-slate-dark/50 text-sm mb-10">Ultimo aggiornamento: Aprile 2024</p>

        <div className="space-y-10 text-slate-dark/80 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">1. Titolare del Trattamento</h2>
            <p>Sa Pescheria di Caletta, con sede in Via del Lungomare 12, 08013 Bosa Marina (OR), Sardegna, è il titolare del trattamento dei dati personali raccolti tramite questo sito web.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">2. Dati Raccolti</h2>
            <p>Raccogliamo esclusivamente i dati che l'utente fornisce volontariamente tramite il modulo di prenotazione: nome, cognome, numero di telefono, data e ora della prenotazione, numero di persone e note speciali. Nessun dato viene raccolto in modo automatico, ad eccezione dei cookie tecnici necessari al funzionamento del sito.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">3. Finalità del Trattamento</h2>
            <p>I dati raccolti vengono utilizzati esclusivamente per la gestione delle prenotazioni e per rispondere alle richieste degli utenti. Non vengono condivisi con terze parti né utilizzati per finalità di marketing senza esplicito consenso.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">4. Conservazione dei Dati</h2>
            <p>I dati relativi alle prenotazioni vengono conservati per il tempo strettamente necessario all'erogazione del servizio e, successivamente, per un periodo non superiore a 12 mesi.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-sardo-blue mb-3">5. Diritti dell'Utente</h2>
            <p>In conformità al Regolamento (UE) 2016/679 (GDPR), l'utente ha diritto di accedere, rettificare, cancellare i propri dati, nonché di opporsi al trattamento. Per esercitare tali diritti è possibile contattarci al numero +39 0785 123 4567.</p>
          </section>
        </div>

        <Link to="/" className="inline-block mt-12 text-sardo-blue font-bold hover:text-ambra transition-colors">
          ← Torna alla Home
        </Link>
      </div>
    </div>
  );
}
