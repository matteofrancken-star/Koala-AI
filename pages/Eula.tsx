
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Eula: React.FC = () => {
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
          <h1 className="text-2xl md:text-3xl font-black text-[#1B4332] uppercase tracking-tighter mt-12 md:mt-6">EULA</h1>
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">End User License Agreement</p>
        </div>

        <div className="flex-1 overflow-y-auto p-8 md:p-12 prose prose-sm max-w-none text-gray-600 font-medium leading-relaxed space-y-8 scrollbar-hide">
          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-3">1. Licentie</h2>
            <p>Wij verlenen u een persoonlijke, niet-overdraagbare licentie om de Koala AI software te gebruiken voor professionele doeleinden.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-3">2. Beperkingen</h2>
            <p>Het is niet toegestaan om de software te reverse-engineeren of te gebruiken voor spam-doeleinden.</p>
          </section>

          <section>
            <h2 className="text-lg font-black text-[#1B4332] uppercase tracking-tight mb-3">3. Ondersteuning</h2>
            <p>Updates en ondersteuning worden geleverd via onze officiële kanalen. Apple is geen partij in de ondersteuning van deze App.</p>
          </section>
        </div>

        <div className="p-8 bg-gray-50/50 border-t border-gray-100 flex justify-center">
          <button 
            onClick={() => navigate(-1)}
            className="bg-[#1B4332] text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg active:scale-95 transition-all"
          >
            Akkoord
          </button>
        </div>
      </div>
    </div>
  );
};

export default Eula;
