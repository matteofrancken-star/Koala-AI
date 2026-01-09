
import React from 'react';
import { useNavigate } from 'react-router-dom';

const AiTransparency: React.FC = () => {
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
          <h1 className="text-2xl md:text-3xl font-black text-[#1B4332] uppercase tracking-tighter mt-12 md:mt-6">AI-Transparantieverklaring</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">Koala (EU AI Act 2025)</p>
        </div>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 prose prose-sm max-w-none text-gray-600 font-medium leading-relaxed space-y-8 scrollbar-hide">
          
          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">1. Gebruik van AI</h2>
            <p>Koala maakt gebruik van generatieve AI-modellen om antwoorden te genereren op basis van door de gebruiker ingevoerde tekst.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">2. Transparantieverplichting</h2>
            <ul className="list-disc pl-5 space-y-3">
              <li>De gebruiker wordt geïnformeerd dat antwoorden automatisch worden gegenereerd.</li>
              <li>De gebruiker mag geen gevoelige persoonsgegevens invoeren (zoals gezondheidsgegevens, politieke voorkeuren, strafrechtelijke gegevens).</li>
              <li>AI-uitvoer kan onnauwkeurig, onvolledig of misleidend zijn.</li>
              <li>De gebruiker blijft verantwoordelijk voor beslissingen die worden genomen op basis van AI-uitvoer.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">3. Verboden gebruik</h2>
            <ul className="list-disc pl-5 space-y-3">
              <li>Gebruik voor hoog-risico beslissingen zonder menselijke controle</li>
              <li>Gebruik voor juridische, medische of financiële advisering</li>
              <li>Gebruik voor misleiding of manipulatie</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-4">4. Menselijke controle</h2>
            <p>De gebruiker moet AI-uitvoer steeds kritisch beoordelen en mag deze niet blindelings vertrouwen.</p>
          </section>

        </div>

        <div className="p-8 bg-gray-50/50 border-t border-gray-100 flex justify-center">
          <button 
            onClick={() => navigate(-1)}
            className="bg-[#1B4332] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg active:scale-95 transition-all"
          >
            Gelezen en begrepen
          </button>
        </div>
      </div>
    </div>
  );
};

export default AiTransparency;
