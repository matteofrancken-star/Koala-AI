
import React, { useState } from 'react';
import { GeneratedResponse, User, PlanType } from '../types';
import { Link } from 'react-router-dom';

interface HistoryProps {
  history: GeneratedResponse[];
  user: User | null;
  onDelete?: (id: string) => void;
}

const History: React.FC<HistoryProps> = ({ history, user, onDelete }) => {
  const [filter, setFilter] = useState('');
  const [selectedItem, setSelectedItem] = useState<GeneratedResponse | null>(null);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  const getFilteredByPlan = (items: GeneratedResponse[]) => {
    if (user?.plan === PlanType.STARTER) {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
      return items.filter(item => new Date(item.createdAt) >= thirtyDaysAgo);
    }
    return items;
  };

  const planFilteredHistory = getFilteredByPlan(history);
  const filteredHistory = planFilteredHistory.filter(h => 
    h.originalMessage.toLowerCase().includes(filter.toLowerCase()) ||
    h.aiResponseA.toLowerCase().includes(filter.toLowerCase()) ||
    h.intent.toLowerCase().includes(filter.toLowerCase())
  );

  const confirmDelete = () => {
    if (selectedItem && onDelete) {
      onDelete(selectedItem.id);
      setSelectedItem(null);
      setIsConfirmingDelete(false);
    }
  };

  const cancelDelete = () => {
    setIsConfirmingDelete(false);
  };

  if (user?.plan === PlanType.FREE) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6 text-center animate-in zoom-in-95 duration-700">
        <div className="w-20 h-20 bg-yellow-50 rounded-2xl flex items-center justify-center text-4xl mb-8 shadow-inner animate-bounce">🔒</div>
        <h2 className="text-2xl font-black mb-4 tracking-tight text-[#1C1C1C]">Premium Feature</h2>
        <p className="text-gray-500 mb-10 text-sm font-medium">Historiek is enkel voor betalende klanten.</p>
        <Link to="/pricing" className="w-full max-w-xs bg-[#1B4332] text-white py-5 rounded-xl font-black uppercase tracking-widest text-xs shadow-xl hover:bg-[#2D6A4F] active:scale-95 transition-all">Bekijk Plannen</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4 md:space-y-8 animate-in fade-in duration-500 fill-mode-both">
      {/* Search Header */}
      {(!selectedItem || window.innerWidth > 1024) && (
        <div className="bg-white p-4 md:p-8 rounded-[1.5rem] md:rounded-[2.5rem] border border-gray-100 shadow-sm space-y-4 animate-in slide-in-from-top-4 duration-500">
          <div className="relative group">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#2D6A4F] transition-colors">🔍</span>
            <input 
              type="text" 
              placeholder="Zoeken door je historiek..." 
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-gray-50 border-2 border-transparent focus:border-[#2D6A4F] focus:bg-white transition-all font-bold text-sm outline-none"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* List - Verberg op mobiel als een item geselecteerd is */}
        <div className={`lg:col-span-5 space-y-3 ${selectedItem ? 'hidden lg:block' : 'block'}`}>
          {filteredHistory.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-gray-100 font-bold text-gray-300 text-sm animate-in fade-in">Geen resultaten</div>
          ) : (
            filteredHistory.map((item, idx) => (
              <button 
                key={item.id}
                onClick={() => { setSelectedItem(item); setIsConfirmingDelete(false); }}
                className={`w-full text-left p-5 rounded-2xl border-2 transition-all duration-300 relative group animate-in fade-in slide-in-from-left-4 fill-mode-both ${
                  selectedItem?.id === item.id 
                  ? 'border-[#2D6A4F] bg-green-50 shadow-lg -translate-x-1' 
                  : 'border-white bg-white hover:border-gray-100 hover:shadow-md'
                }`}
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[8px] font-black uppercase bg-[#2D6A4F]/10 text-[#2D6A4F] px-2 py-0.5 rounded-md group-hover:bg-[#2D6A4F] group-hover:text-white transition-all">{item.intent}</span>
                  <span className="text-[8px] text-gray-400 font-black group-hover:text-gray-600">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-xs font-bold text-gray-800 line-clamp-1 italic transition-colors">"{item.originalMessage}"</p>
                {selectedItem?.id === item.id && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2D6A4F] rounded-l-2xl"></div>}
              </button>
            ))
          )}
        </div>

        {/* Detail Panel */}
        <div className={`lg:col-span-7 ${selectedItem ? 'block' : 'hidden lg:block'}`}>
          {selectedItem ? (
            <div className="bg-white p-5 md:p-10 rounded-[2rem] md:rounded-[2.5rem] shadow-2xl border border-gray-50 animate-in zoom-in-95 slide-in-from-right-10 duration-500 fill-mode-both">
              
              {/* Delete Confirmation Overlay */}
              {isConfirmingDelete && (
                <div className="mb-8 p-6 bg-red-50 rounded-3xl border-2 border-red-100 animate-in zoom-in-95 duration-300 shadow-inner">
                  <p className="text-[#1C1C1C] font-black text-sm mb-4 leading-tight">Bent u zeker om dit bericht definitief te verwijderen?</p>
                  <div className="flex gap-3">
                    <button 
                      onClick={confirmDelete}
                      className="flex-1 bg-red-600 text-white py-3 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg active:scale-95 transition-all"
                    >
                      Ja, verwijder
                    </button>
                    <button 
                      onClick={cancelDelete}
                      className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] active:scale-95 transition-all"
                    >
                      Nee
                    </button>
                  </div>
                </div>
              )}

              {/* Back button mobiel */}
              <button onClick={() => setSelectedItem(null)} className="lg:hidden mb-6 flex items-center gap-2 text-[10px] font-black uppercase text-[#2D6A4F] active:scale-90 transition-transform bg-green-50 px-4 py-2 rounded-full border border-green-100">
                <span>←</span><span>Lijst bekijken</span>
              </button>

              <div className="flex justify-between items-start mb-8 gap-4 animate-in fade-in duration-700 delay-200">
                <div>
                  <h3 className="text-xl md:text-2xl font-black mb-1">Bericht Detail</h3>
                  <p className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">{new Date(selectedItem.createdAt).toLocaleString()}</p>
                </div>
                {!isConfirmingDelete && (
                  <button 
                    onClick={() => setIsConfirmingDelete(true)} 
                    className="p-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 active:scale-95 transition-all shadow-sm group"
                    title="Verwijderen"
                  >
                    <span className="group-hover:scale-110 transition-transform inline-block">🗑️</span>
                  </button>
                )}
              </div>

              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                <section>
                  <h4 className="text-[9px] font-black text-gray-400 uppercase mb-3 tracking-[0.2em]">Origineel</h4>
                  <div className="p-4 bg-gray-50 rounded-xl text-xs md:text-sm italic font-medium leading-relaxed border-l-4 border-[#2D6A4F] shadow-inner">
                    "{selectedItem.originalMessage}"
                  </div>
                </section>

                <section className="space-y-6">
                  <div className="space-y-2 group">
                    <div className="flex justify-between items-center px-1">
                      <h4 className="text-[8px] font-black text-green-700 bg-green-50 px-2 py-1 rounded-md uppercase tracking-widest group-hover:bg-green-100 transition-colors">Variant A - Formeel</h4>
                      <button onClick={() => { navigator.clipboard.writeText(selectedItem.aiResponseA); alert('Gekopieerd!'); }} className="text-[8px] font-black uppercase text-[#2D6A4F] hover:underline">Kopieer</button>
                    </div>
                    <div className="p-4 md:p-6 rounded-2xl border border-gray-100 bg-white font-medium text-gray-800 leading-relaxed text-xs md:text-base whitespace-pre-wrap shadow-sm group-hover:shadow-md transition-shadow">
                      {selectedItem.aiResponseA}
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <div className="flex justify-between items-center px-1">
                      <h4 className="text-[8px] font-black text-yellow-700 bg-yellow-50 px-2 py-1 rounded-md uppercase tracking-widest group-hover:bg-yellow-100 transition-colors">Variant B - Persoonlijk</h4>
                      <button onClick={() => { navigator.clipboard.writeText(selectedItem.aiResponseB); alert('Gekopieerd!'); }} className="text-[8px] font-black uppercase text-[#2D6A4F] hover:underline">Kopieer</button>
                    </div>
                    <div className="p-4 md:p-6 rounded-2xl border border-gray-100 bg-white font-medium text-gray-800 leading-relaxed text-xs md:text-base whitespace-pre-wrap shadow-sm group-hover:shadow-md transition-shadow">
                      {selectedItem.aiResponseB}
                    </div>
                  </div>
                </section>

                <div className="grid grid-cols-2 gap-2 pt-4 animate-in fade-in duration-700 delay-500">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 shadow-inner group hover:bg-white transition-colors">
                    <p className="text-[7px] font-black text-gray-400 uppercase mb-1 tracking-widest">STIJL</p>
                    <p className="text-[9px] font-black text-[#2D6A4F] uppercase truncate">{selectedItem.tone}</p>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 shadow-inner group hover:bg-white transition-colors">
                    <p className="text-[7px] font-black text-gray-400 uppercase mb-1 tracking-widest">LENGTE</p>
                    <p className="text-[9px] font-black text-[#2D6A4F] uppercase truncate">{selectedItem.length}</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="hidden lg:flex h-full bg-white/40 rounded-[2.5rem] border-2 border-dashed border-gray-200 flex-col items-center justify-center p-20 text-center opacity-40 animate-pulse">
              <div className="text-8xl mb-8">🐨</div>
              <h3 className="text-xl font-black uppercase tracking-widest text-gray-400">Selecteer een item uit de lijst</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
