
import React, { useState } from 'react';
import { useNavigate, Link, Outlet, useLocation } from 'react-router-dom';
import { User, PlanType } from '../types';
import { KoalaIcon } from '../constants';
import { backendService } from '../services/backend';

interface SettingsProps {
  user: User | null;
  onUpdate: (user: User) => void;
  onLogout?: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdate, onLogout }) => {
  if (!user) return null;

  const navigate = useNavigate();
  const location = useLocation();
  const [fullName, setFullName] = useState(user.fullName);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState('');
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Check of we ons in een juridische overlay bevinden of een lokale modal open hebben
  const isOverlayActive = location.pathname.split('/').length > 2 || isConfirmingDelete || showSupportModal;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ ...user, fullName, email });
    setMessage('Gegevens succesvol bijgewerkt!');
    setTimeout(() => setMessage(''), 3000);
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      await backendService.deleteAccount(user.id, user.email);
      onLogout?.();
    } catch (error) {
      alert("Er is een fout opgetreden bij het verwijderen van je account.");
      setIsDeleting(false);
      setIsConfirmingDelete(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto pb-28 px-2">
      {/* Wrapper voor de inhoud die geblurd moet worden */}
      <div className={`space-y-6 transition-all duration-700 ${isOverlayActive ? 'blur-md scale-[0.98] opacity-60 pointer-events-none' : 'animate-in fade-in duration-500'}`}>
        
        <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
          <h2 className="text-2xl font-black mb-8 tracking-tight text-[#1C1C1C]">Mijn Account</h2>
          <form onSubmit={handleSave} className="space-y-6">
            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-2 tracking-widest px-1">Voornaam en naam</label>
              <input 
                type="text" 
                value={fullName} 
                onChange={(e) => setFullName(e.target.value)} 
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-[#2D6A4F] outline-none font-bold text-gray-700 shadow-inner" 
              />
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase text-gray-400 mb-2 tracking-widest px-1">E-mailadres</label>
              <input 
                type="email" 
                value={email} 
                readOnly 
                className="w-full px-6 py-4 rounded-2xl border-2 border-gray-50 bg-gray-100 text-gray-400 font-bold shadow-inner cursor-not-allowed" 
              />
            </div>
            {message && <div className="p-4 bg-green-50 text-green-700 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-green-100 text-center">{message}</div>}
            <button type="submit" className="w-full bg-[#1B4332] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl transition-all">
              Gegevens bijwerken
            </button>
          </form>
        </section>

        <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
          <h2 className="text-2xl font-black mb-8 tracking-tight text-[#1C1C1C]">Abonnement</h2>
          <div className="p-6 bg-gray-50 rounded-3xl border border-gray-100 shadow-inner flex justify-between items-center">
            <div>
              <p className="text-[10px] font-black text-gray-400 uppercase mb-1">Actief Plan</p>
              <p className="text-xl font-black text-[#1C1C1C] uppercase tracking-tighter">{user.plan}</p>
            </div>
            <Link to="/pricing" className="bg-[#FFC300] text-[#1B4332] px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-widest shadow-md">
              Wijzigen
            </Link>
          </div>
        </section>

        <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
          <h2 className="text-2xl font-black mb-8 tracking-tight text-[#1C1C1C]">Support</h2>
          <button 
            onClick={() => setShowSupportModal(true)}
            className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-gray-100 transition-colors group"
          >
            <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Contacteer ons</span>
            <span className="text-xl group-hover:scale-110 transition-transform">📧</span>
          </button>
        </section>

        <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
          <h2 className="text-2xl font-black mb-8 tracking-tight text-[#1C1C1C]">Juridisch</h2>
          <div className="space-y-3">
            <Link to="terms" className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-gray-100 transition-colors group">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Gebruiksvoorwaarden</span>
              <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link to="privacy" className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-gray-100 transition-colors group">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">Privacybeleid</span>
              <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link to="eula" className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-gray-100 transition-colors group">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">EULA</span>
              <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link to="ai-transparency" className="w-full flex items-center justify-between p-5 bg-gray-50 rounded-2xl border border-gray-100 hover:bg-gray-100 transition-colors group">
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-600">AI-Transparantieverklaring</span>
              <span className="text-gray-400 group-hover:translate-x-1 transition-transform">→</span>
            </Link>
          </div>
        </section>

        <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
          <button onClick={() => onLogout?.()} className="w-full flex items-center justify-center gap-3 py-5 bg-red-50 text-red-800 rounded-2xl font-black uppercase tracking-widest text-xs border border-red-100 active:scale-95 shadow-sm">
            <span>🚪</span><span>Uitloggen</span>
          </button>
        </section>

        <div className="p-8 text-center">
          <button 
            onClick={() => setIsConfirmingDelete(true)}
            className="text-gray-300 text-[10px] font-black uppercase tracking-widest border-b border-gray-200 pb-0.5 hover:text-red-400 hover:border-red-200 transition-colors"
          >
            Account verwijderen
          </button>
        </div>
      </div>

      {/* Account Verwijderen Overlay */}
      {isConfirmingDelete && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-[#1B4332]/20 backdrop-blur-xl animate-in fade-in duration-300 pointer-events-auto">
          <div className="w-full max-w-md bg-white p-10 rounded-[3rem] shadow-2xl border border-red-50 animate-in zoom-in-95 duration-500 text-center">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center text-3xl mx-auto mb-8 shadow-inner animate-pulse">⚠️</div>
            <h2 className="text-2xl font-black mb-4 tracking-tight text-red-600 uppercase">Ben je zeker?</h2>
            <p className="text-gray-500 mb-10 font-medium text-sm leading-relaxed">
              Als je je account verwijdert, ben je al je gegevens, instellingen en historiek <strong>definitief kwijt</strong>. Dit wordt ook direct uit onze database verwijderd en kan niet ongedaan worden gemaakt.
            </p>
            
            <div className="space-y-4">
              <button 
                onClick={handleDeleteAccount}
                disabled={isDeleting}
                className="w-full bg-red-600 text-white py-6 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl active:scale-95 hover:bg-red-700 transition-all disabled:opacity-50"
              >
                {isDeleting ? 'Account verwijderen...' : 'Ja, verwijder mijn account'}
              </button>
              <button 
                onClick={() => setIsConfirmingDelete(false)}
                disabled={isDeleting}
                className="w-full py-4 text-[10px] font-black uppercase text-gray-400 tracking-widest hover:text-gray-600 transition-colors"
              >
                Annuleren
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Support Modal Overlay */}
      {showSupportModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 bg-[#1B4332]/20 backdrop-blur-xl animate-in fade-in duration-300 pointer-events-auto">
          <div className="w-full max-w-md bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-50 animate-in zoom-in-95 duration-500 text-center">
            <div className="w-20 h-20 bg-green-50 text-[#1B4332] rounded-full flex items-center justify-center text-3xl mx-auto mb-8 shadow-inner">✉️</div>
            <h2 className="text-2xl font-black mb-4 tracking-tight text-[#1B4332] uppercase">Support</h2>
            <p className="text-gray-500 mb-10 font-medium text-sm leading-relaxed">
              Heb je hulp nodig of heb je een vraag? Je kunt ons bereiken via e-mail op:
              <br />
              <strong className="text-[#1B4332] text-lg mt-2 block select-all">info@koala-ai.be</strong>
            </p>
            <button 
              onClick={() => setShowSupportModal(false)}
              className="w-full bg-[#1B4332] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-xl active:scale-95 transition-all"
            >
              Sluiten
            </button>
          </div>
        </div>
      )}

      {/* De Outlet (Overlay) wordt hier buiten de geblurde div gerenderd */}
      <Outlet />
    </div>
  );
};

export default Settings;
