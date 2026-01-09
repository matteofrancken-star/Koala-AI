
import React from 'react';
import { useNavigate } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#1B4332]/10 backdrop-blur-md animate-in fade-in duration-300">
      <div className="absolute inset-0" onClick={() => navigate(-1)}></div>
      
      <div className="w-full max-w-3xl bg-white/95 backdrop-blur-md rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.15)] border border-white relative animate-in zoom-in-95 slide-in-from-bottom-10 duration-500 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Integrated Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-6 left-6 md:top-8 md:left-8 z-10 w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-gray-400 hover:text-[#1B4332] hover:bg-gray-100 transition-all active:scale-90 group"
          title="Sluiten"
        >
          <span className="text-xl group-hover:-translate-x-0.5 transition-transform">←</span>
        </button>

        <div className="p-8 md:p-12 pb-4 text-center border-b border-gray-100">
          <h1 className="text-2xl md:text-3xl font-black text-[#1B4332] uppercase tracking-tighter mt-12 md:mt-6">Privacy Policy – Koala</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Laatste update: 9 januari 2026</p>
        </div>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 prose prose-sm max-w-none text-gray-600 font-medium leading-relaxed space-y-8 scrollbar-hide">
          <section className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 italic text-xs">
            Deze Privacy Policy beschrijft hoe Koala (“de App”) persoonsgegevens verwerkt wanneer gebruikers de dienst gebruiken. Koala wordt beheerd door <strong>Matteo Francken</strong>, gevestigd te <strong>Bosbeslaan 11, 2920 Kalmthout</strong>, zonder ondernemingsnummer (“Verwerkingsverantwoordelijke”).
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">1. Verzamelde gegevens</h2>
            <p>Koala verwerkt uitsluitend gegevens die noodzakelijk zijn voor de werking van de App.</p>
            
            <h3 className="text-sm font-black text-[#2D6A4F] uppercase tracking-wider mt-4 mb-2">1.1 Door de gebruiker verstrekte gegevens</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>Tekstinvoer in de chatfunctie</li>
              <li>Eventuele bedrijfsinformatie die de gebruiker vrijwillig invoert</li>
              <li>Contactgegevens indien de gebruiker deze zelf invoert (bijvoorbeeld voor support)</li>
            </ul>

            <h3 className="text-sm font-black text-[#2D6A4F] uppercase tracking-wider mt-4 mb-2">1.2 Automatisch verzamelde gegevens</h3>
            <ul className="list-disc pl-5 space-y-1">
              <li>App-gebruik en interacties</li>
              <li>Technische gegevens zoals apparaatmodel, besturingssysteem en crashlogs</li>
              <li>Timestamps van gesprekken</li>
              <li>Niet-identificeerbare analytische gegevens</li>
            </ul>

            <h3 className="text-sm font-black text-[#2D6A4F] uppercase tracking-wider mt-4 mb-2">1.3 Gegevens die via AI-providers worden verwerkt</h3>
            <p>Koala maakt gebruik van externe AI-modellen (waaronder <strong>Google Gemini AI</strong>) voor het genereren van antwoorden. Tekstinvoer wordt doorgestuurd naar deze dienstverleners voor verwerking. Deze gegevens worden niet gebruikt om modellen te trainen, tenzij de gebruiker dit expliciet toestaat via de provider.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">2. Doeleinden van verwerking</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Het leveren van AI-gebaseerde communicatiefunctionaliteit</li>
              <li>Verbetering van de prestaties en stabiliteit van de App</li>
              <li>Klantenondersteuning</li>
              <li>Fraudepreventie en misbruikdetectie</li>
              <li>Naleving van wettelijke verplichtingen</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">3. Rechtsgrond</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Uitvoering van de overeenkomst (gebruik van de App)</li>
              <li>Gerechtvaardigd belang (veiligheid, misbruikpreventie)</li>
              <li>Toestemming (indien van toepassing)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">4. Bewaartermijnen</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li><strong>Chatgeschiedenis:</strong> de bewaartermijn hangt af van het gekozen abonnement. Gebruikers kunnen hun chatgeschiedenis op elk moment zelf verwijderen.</li>
              <li><strong>Technische logs:</strong> maximaal 12 maanden</li>
              <li><strong>Supportgegevens:</strong> zolang nodig voor opvolging</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">5. Delen van gegevens</h2>
            <p>Gegevens kunnen worden gedeeld met:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Supabase (hosting, database en technische logs)</li>
              <li>Google (Gemini AI) voor het genereren van antwoorden</li>
              <li>Hostingproviders</li>
              <li>Analytische dienstverleners</li>
              <li>Overheidsinstanties indien wettelijk verplicht</li>
            </ul>
            <p className="mt-4 font-black text-[#1B4332]">Er worden geen gegevens verkocht aan derden.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">6. Internationale doorgifte</h2>
            <p>Indien gegevens buiten de EU worden verwerkt (bijvoorbeeld door Supabase of Google Gemini AI), gebeurt dit uitsluitend onder geldige waarborgen zoals <strong>Standard Contractual Clauses</strong> of gelijkwaardige beschermingsmechanismen.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">7. Rechten van gebruikers</h2>
            <p>Gebruikers hebben recht op:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Inzage</li>
              <li>Rectificatie</li>
              <li>Verwijdering</li>
              <li>Beperking van verwerking</li>
              <li>Bezwaar</li>
              <li>Gegevensoverdraagbaarheid</li>
            </ul>
            <p className="mt-4">Verzoeken kunnen worden ingediend via: <strong>info@koala-ai.be</strong></p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">8. Minderjarigen</h2>
            <p>Koala is niet bedoeld voor gebruikers jonger dan 16 jaar.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">9. Beveiliging</h2>
            <p>Koala past technische en organisatorische maatregelen toe om gegevens te beschermen tegen verlies, misbruik en ongeoorloofde toegang.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">10. Contact</h2>
            <p>Voor vragen over deze Privacy Policy:</p>
            <p className="font-black text-[#1B4332] mt-2">Matteo Francken</p>
            <p>Bosbeslaan 11, 2920 Kalmthout</p>
            <p>info@koala-ai.be</p>
          </section>
        </div>

        <div className="p-8 bg-gray-50/50 border-t border-gray-100 flex justify-center">
          <button 
            onClick={() => navigate(-1)}
            className="bg-[#1B4332] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg active:scale-95 transition-all"
          >
            Alles duidelijk
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
