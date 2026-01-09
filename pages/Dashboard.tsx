
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, GeneratedResponse } from '../types';
import { generateDailyQuote } from '../services/ai';
import { KoalaIcon } from '../constants';

interface DashboardProps {
  user: User | null;
  history: GeneratedResponse[];
}

const Dashboard: React.FC<DashboardProps> = ({ user, history }) => {
  const [quote, setQuote] = useState<string>('');
  const [quoteLoading, setQuoteLoading] = useState(false);

  useEffect(() => {
    const fetchQuote = async () => {
      const today = new Date().toISOString().split('T')[0];
      const savedQuote = localStorage.getItem('koala_daily_quote');
      const savedDate = localStorage.getItem('koala_quote_date');

      if (savedQuote && savedDate === today) {
        setQuote(savedQuote);
      } else {
        setQuoteLoading(true);
        const newQuote = await generateDailyQuote();
        setQuote(newQuote);
        localStorage.setItem('koala_daily_quote', newQuote);
        localStorage.setItem('koala_quote_date', today);
        setQuoteLoading(false);
      }
    };

    fetchQuote();
  }, []);

  if (!user) return null;

  const usageText = user.maxResponses === 999999 ? `${user.responsesUsed} / ∞` : `${user.responsesUsed} / ${user.maxResponses}`;
  const welcomeText = `Dag, ${user.fullName}! 👋`;

  return (
    <div className="space-y-6 md:space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 fill-mode-both pb-24 md:pb-0">
      
      {/* Welcome Hero */}
      <section className="bg-[#1B4332] text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-8 group hover:shadow-[0_20px_50px_rgba(27,67,50,0.3)] transition-all duration-500">
        <div className="relative z-10 flex-1">
          {user.businessName && (
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 mb-4 animate-in fade-in slide-in-from-left-4 duration-700 delay-150">
              <span className="text-[10px] font-black uppercase tracking-widest text-green-300">🏢 {user.businessName}</span>
            </div>
          )}
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-2 leading-tight animate-in fade-in slide-in-from-left-4 duration-700 delay-300">{welcomeText}</h2>
          <p className="text-green-300 font-medium text-base md:text-lg opacity-90 animate-in fade-in slide-in-from-left-4 duration-700 delay-450">Klaar om tijd te besparen?</p>
        </div>
        
        <Link 
          to="/new" 
          className="relative z-10 bg-[#FFC300] text-[#1B4332] w-full md:w-auto px-8 py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl active:scale-95 hover:scale-105 hover:rotate-1 transition-all duration-300 flex items-center justify-center gap-3"
        >
          <span className="text-xl">✍️</span>
          <span>Nieuw bericht</span>
        </Link>
        
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors duration-700"></div>
      </section>

      {/* Daily Quote Section */}
      <section className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 fill-mode-both">
        <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm relative overflow-hidden group">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-orange-400">⏱️</span>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-gray-400">Dagelijkse Inspiratie</span>
          </div>
          
          {quoteLoading ? (
            <div className="h-12 w-full bg-gray-50 animate-pulse rounded-xl"></div>
          ) : (
            <p className="text-lg md:text-xl font-medium italic text-gray-600 leading-relaxed">
              "{quote}"
            </p>
          )}
          
          {/* Subtle decoration */}
          <div className="absolute -right-4 -bottom-4 text-6xl opacity-[0.03] rotate-12 group-hover:rotate-0 transition-transform duration-700 select-none">🐨</div>
        </div>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        <StatCard label="Gebruik" value={usageText} subText="Gegenereerd" icon="📊" color="bg-green-50 text-green-700" delay="delay-200" />
        <StatCard label="Winst" value={`${user.timeSaved || 0}m`} subText="Tijd bespaard" icon="⏳" color="bg-blue-50 text-blue-700" delay="delay-300" />
        <StatCard label="Plan" value={user.plan} subText="Premium status" icon="💎" color="bg-yellow-50 text-yellow-700" delay="delay-400" />
      </div>

      {/* Recent Activity */}
      <section className="animate-in fade-in duration-1000 delay-500 fill-mode-both">
        <div className="flex justify-between items-center mb-6 px-2">
          <h3 className="text-xl md:text-2xl font-black text-[#1C1C1C] tracking-tight">Recente Historiek</h3>
          <Link to="/history" className="text-[#2D6A4F] text-xs font-black uppercase tracking-widest hover:translate-x-1 transition-transform inline-flex items-center gap-1">Alle <span>&rarr;</span></Link>
        </div>
        
        {history.length === 0 ? (
          <div className="bg-white p-12 md:p-20 rounded-[2.5rem] border-2 border-dashed border-gray-100 text-center shadow-sm">
            <div className="mb-6 opacity-20 flex justify-center">
               <KoalaIcon className="w-20 h-20 md:w-28 md:h-28" />
            </div>
            <p className="text-gray-400 font-bold mb-6 text-sm italic">Je hebt nog geen antwoorden gegenereerd.</p>
            <Link to="/new" className="inline-block bg-[#1B4332] text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:bg-[#2D6A4F] transition-all">
              Start nu &rarr;
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            {history.slice(0, 4).map((item, idx) => (
              <Link 
                key={item.id} 
                to="/history" 
                className={`bg-white p-6 md:p-8 rounded-[2rem] border border-gray-50 hover:border-green-100 active:scale-[0.98] hover:translate-y-[-4px] transition-all duration-300 group shadow-sm flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 fill-mode-both`}
                style={{ animationDelay: `${600 + (idx * 100)}ms` }}
              >
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-black text-green-700 bg-green-50 px-2 py-1 rounded-lg uppercase tracking-widest group-hover:bg-green-100 transition-colors">{item.intent}</span>
                  <span className="text-[9px] text-gray-400 font-black uppercase">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
                <p className="text-sm md:text-base text-gray-700 line-clamp-2 italic font-medium leading-relaxed">"{item.originalMessage}"</p>
                <div className="mt-auto pt-3 border-t border-gray-50 flex items-center gap-2 text-[#2D6A4F] font-black uppercase tracking-widest text-[9px] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                  <span>Bekijken &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

const StatCard = ({ label, value, subText, icon, color, delay }: { label: string; value: string; subText: string; icon: string; color: string; delay: string }) => (
  <div className={`bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-gray-50 hover:shadow-xl hover:translate-y-[-6px] transition-all duration-500 group animate-in fade-in slide-in-from-bottom-6 duration-700 ${delay} fill-mode-both`}>
    <div className="flex items-center gap-5">
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-2xl shadow-inner group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shrink-0`}>
        {icon}
      </div>
      <div className="overflow-hidden">
        <p className="text-[10px] font-black uppercase text-gray-400 mb-1 tracking-widest truncate">{label}</p>
        <p className="text-2xl md:text-3xl font-black text-[#1C1C1C] leading-none truncate">{value}</p>
      </div>
    </div>
  </div>
);

export default Dashboard;
