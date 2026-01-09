
import React from 'react';
import { useNavigate } from 'react-router-dom';

const TermsOfService: React.FC = () => {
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
          <h1 className="text-2xl md:text-3xl font-black text-[#1B4332] uppercase tracking-tighter mt-12 md:mt-6">Terms of Service – Koala</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Laatste update: 9 januari 2026</p>
        </div>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 prose prose-sm max-w-none text-gray-600 font-medium leading-relaxed space-y-8 scrollbar-hide">
          <section className="bg-gray-50/50 p-6 rounded-2xl border border-gray-100 italic text-xs">
            Deze voorwaarden regelen het gebruik van Koala (“de App”). Door de App te gebruiken, gaat de gebruiker akkoord met deze voorwaarden.
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">1. Definities</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>“Gebruiker”:</strong> iedere persoon die de App gebruikt</li>
              <li><strong>“Dienst”:</strong> alle functionaliteiten van Koala</li>
              <li><strong>“Verwerkingsverantwoordelijke”:</strong> Matteo Francken</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">2. Toegang en gebruik</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>De gebruiker mag de App uitsluitend gebruiken volgens deze voorwaarden.</li>
              <li>De gebruiker is verantwoordelijk voor alle inhoud die via de App wordt ingevoerd.</li>
              <li>Misbruik, waaronder spam, illegale inhoud of het proberen om systemen te manipuleren, is verboden.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">3. AI-functionaliteit</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Antwoorden worden automatisch gegenereerd door AI-modellen.</li>
              <li>De gebruiker erkent dat AI-uitvoer fouten kan bevatten.</li>
              <li>De App biedt geen juridisch, medisch, financieel of professioneel advies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">4. Intellectuele eigendom</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Alle rechten op de App behoren toe aan de Verwerkingsverantwoordelijke.</li>
              <li>De gebruiker behoudt de rechten op eigen ingevoerde inhoud.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">5. Aansprakelijkheid</h2>
            <p>De App wordt geleverd <strong>“zoals hij is”</strong>.</p>
            <p className="mt-4">De Verwerkingsverantwoordelijke is niet aansprakelijk voor schade die voortvloeit uit:</p>
            <ul className="list-disc pl-8 space-y-1">
              <li>Onjuiste AI-uitvoer</li>
              <li>Onderbrekingen</li>
              <li>Dienstverlening van derden</li>
            </ul>
            <p className="mt-4">De totale aansprakelijkheid is beperkt tot het bedrag dat de gebruiker heeft betaald in de laatste 12 maanden.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">6. Beëindiging</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>De gebruiker kan op elk moment stoppen met het gebruik van de App.</li>
              <li>De Verwerkingsverantwoordelijke kan toegang opschorten bij misbruik.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">7. Wijzigingen</h2>
            <p>Voorwaarden kunnen worden bijgewerkt. De wijzigingen treden pas in werking zodra ze gepubliceerd zijn in de App en wanneer de gebruiker op de hoogte is.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">8. Toepasselijk recht</h2>
            <p>Belgisch recht is van toepassing. Geschillen worden voorgelegd aan de rechtbanken van <strong>Antwerpen</strong>.</p>
          </section>
        </div>

        <div className="p-8 bg-gray-50/50 border-t border-gray-100 flex justify-center">
          <button 
            onClick={() => navigate(-1)}
            className="bg-[#1B4332] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg active:scale-95 transition-all"
          >
            Ik begrijp het
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
