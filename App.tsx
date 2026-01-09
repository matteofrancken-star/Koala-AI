
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Navigate, Link, useLocation, Outlet } from 'react-router-dom';
import { User, PlanType, AppState, GeneratedResponse, LengthType } from './types';
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import NewMessage from './pages/NewMessage';
import History from './pages/History';
import Pricing from './pages/Pricing';
import Settings from './pages/Settings';
import CheckoutSuccess from './pages/CheckoutSuccess';
import StripeMock from './pages/StripeMock';
import TermsOfService from './pages/TermsOfService';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Eula from './pages/Eula';
import AiTransparency from './pages/AiTransparency';
import { KoalaLogo } from './components/KoalaLogo';
import { backendService } from './services/backend';
import { supabase } from './services/supabase';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const overlays = ['terms', 'privacy', 'eula', 'ai-transparency', 'login', 'signup', 'onboarding'];
    const isOverlay = overlays.some(o => pathname.endsWith(o));
    const wasOverlay = overlays.some(o => prevPathRef.current.endsWith(o));

    const currentBase = pathname.split('/').filter(p => !overlays.includes(p)).join('/') || '/';
    const prevBase = prevPathRef.current.split('/').filter(p => !overlays.includes(p)).join('/') || '/';

    if (currentBase !== prevBase) {
      window.scrollTo(0, 0);
    } else if (!isOverlay && !wasOverlay) {
      window.scrollTo(0, 0);
    }
    
    prevPathRef.current = pathname;
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    user: null,
    history: [],
    loading: true,
  });

  const loadAppData = async () => {
    // Check eerst of er een Supabase sessie is
    const { data: { session } } = await supabase.auth.getSession();
    
    if (session?.user?.email) {
      // We controleren NIET meer op email_confirmed_at
      try {
        const user = await backendService.getUser(session.user.email);
        if (user) {
          const history = await backendService.getHistory(user.id);
          setState({ user, history, loading: false });
          return;
        }
      } catch (err) {
        console.warn("Session retrieval failed");
      }
    }
    
    setState(prev => ({ ...prev, loading: false }));
  };

  useEffect(() => {
    loadAppData();

    // Luister naar auth veranderingen
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' || event === 'USER_UPDATED') {
        loadAppData();
      }
      if (event === 'SIGNED_OUT') {
        setState({ user: null, history: [], loading: false });
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (user: User): Promise<void> => {
    localStorage.setItem('koala_session_email', user.email);
    await backendService.saveUser(user);
    const history = await backendService.getHistory(user.id);
    setState({ user, history, loading: false });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('koala_session_email');
    setState({ user: null, history: [], loading: false });
    window.location.hash = '#/';
  };

  const getTimeInMinutes = (len: LengthType): number => {
    switch (len) {
      case LengthType.ULTRA_SHORT: return 1;
      case LengthType.SHORT: return 2;
      case LengthType.NORMAL: return 5;
      case LengthType.EXTENDED: return 10;
      default: return 2;
    }
  };

  if (state.loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FA]">
        <KoalaIcon className="w-16 h-16 animate-bounce opacity-20" />
      </div>
    );
  }

  return (
    <HashRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing user={state.user} />}>
          <Route path="login" element={<Login mode="login" onLogin={handleLogin} />} />
          <Route path="signup" element={<Login mode="signup" onLogin={handleLogin} />} />
          <Route path="terms" element={<TermsOfService />} />
          <Route path="privacy" element={<PrivacyPolicy />} />
          <Route path="eula" element={<Eula />} />
          <Route path="ai-transparency" element={<AiTransparency />} />
          <Route path="stripe-checkout" element={<StripeMock />} />
          <Route path="onboarding" element={
            state.user ? <Onboarding user={state.user} onUpdateUser={(u) => handleLogin(u)} /> : <Navigate to="/signup" />
          } />
        </Route>

        <Route element={state.user ? <Layout user={state.user} onLogout={handleLogout} /> : <Navigate to="/" />}>
          <Route path="/dashboard" element={<Dashboard user={state.user} history={state.history} />} />
          <Route path="/new" element={
            <NewMessage 
              user={state.user} 
              onComplete={async (item) => {
                await backendService.addToHistory(item);
                await loadAppData();
              }} 
              onRecordUsage={async (len) => {
                if (state.user) {
                  const updatedUser = { 
                    ...state.user, 
                    responsesUsed: state.user.responsesUsed + 1,
                    timeSaved: (state.user.timeSaved || 0) + getTimeInMinutes(len)
                  };
                  await backendService.saveUser(updatedUser);
                  setState(prev => ({ ...prev, user: updatedUser }));
                }
              }} 
            />
          } />
          <Route path="/history" element={
            <History 
              user={state.user} 
              history={state.history} 
              onDelete={async (id) => {
                await backendService.deleteFromHistory(id);
                await loadAppData();
              }}
            />
          } />
          <Route path="/pricing" element={<Pricing user={state.user} onUpgrade={(u) => handleLogin(u)} />} />
          <Route path="/settings" element={<Settings user={state.user} onUpdate={(u) => handleLogin(u)} onLogout={handleLogout} />}>
            <Route path="terms" element={<TermsOfService />} />
            <Route path="privacy" element={<PrivacyPolicy />} />
            <Route path="eula" element={<Eula />} />
            <Route path="ai-transparency" element={<AiTransparency />} />
          </Route>
          <Route path="/checkout/success" element={<CheckoutSuccess user={state.user} onUpgrade={(u) => handleLogin(u)} />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </HashRouter>
  );
};

const Layout: React.FC<{ user: User; onLogout: () => void }> = ({ user, onLogout }) => {
  const location = useLocation();
  const NavItem = ({ to, icon, label }: { to: string; icon: string; label: string }) => {
    const isActive = location.pathname.startsWith(to);
    return (
      <Link to={to} className={`flex items-center gap-4 px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all ${isActive ? 'bg-[#1B4332] text-white shadow-xl scale-[1.02]' : 'text-gray-400 hover:bg-gray-50 hover:text-[#2D6A4F]'}`}>
        <span className="text-lg">{icon}</span>
        <span>{label}</span>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row overflow-x-hidden">
      <aside className="hidden lg:flex w-80 bg-white border-r border-gray-100 flex-col p-10 fixed h-screen overflow-y-auto z-50 shadow-[10px_0_30px_rgba(0,0,0,0.02)]">
        <Link to="/dashboard" className="flex items-center gap-4 mb-20 px-2 hover:scale-105 transition-transform">
          <KoalaLogo className="w-12 h-12" />
          <span className="text-3xl font-black text-[#1B4332] tracking-tighter uppercase">Koala</span>
        </Link>
        <nav className="flex-1 space-y-3">
          <NavItem to="/dashboard" icon="🏠" label="Dashboard" />
          <NavItem to="/new" icon="✍️" label="Nieuw bericht" />
          <NavItem to="/history" icon="📜" label="Historiek" />
          <NavItem to="/pricing" icon="💎" label="Plannen" />
          <NavItem to="/settings" icon="⚙️" label="Instellingen" />
        </nav>
        <div className="mt-auto pt-10 border-t border-gray-50">
          <button onClick={onLogout} className="w-full text-center text-red-400 font-black uppercase tracking-widest text-[11px] hover:text-red-600 transition-colors py-4 rounded-xl hover:bg-red-50">Uitloggen</button>
        </div>
      </aside>
      <header className="lg:hidden bg-white border-b border-gray-100 p-4 sticky top-0 z-[60] flex justify-between items-center h-20 shadow-sm">
        <Link to="/dashboard" className="flex items-center gap-3">
          <KoalaLogo className="w-10 h-10" />
          <span className="text-xl font-black text-[#1B4332] tracking-tight uppercase">Koala</span>
        </Link>
        <Link to="/settings" className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-xl active:scale-90 transition-transform shadow-inner border border-gray-100 text-gray-400">⚙️</Link>
      </header>
      <main className="flex-1 lg:ml-80 p-4 md:p-12 lg:p-20 pb-32 lg:pb-20 max-w-full overflow-x-hidden">
        <div className="max-w-7xl mx-auto">
          <Outlet />
        </div>
      </main>
      <nav className="lg:hidden bg-white/95 backdrop-blur-2xl border-t border-gray-100 fixed bottom-0 left-0 right-0 z-[70] flex justify-around p-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-[0_-15px_40_rgba(0,0,0,0.08)]">
        <MobileNavItem to="/dashboard" icon="🏠" isActive={location.pathname === '/dashboard'} />
        <MobileNavItem to="/new" icon="✍️" isActive={location.pathname === '/new'} />
        <MobileNavItem to="/history" icon="📜" isActive={location.pathname === '/history'} />
        <MobileNavItem to="/pricing" icon="💎" isActive={location.pathname === '/pricing'} />
      </nav>
    </div>
  );
};

const MobileNavItem = ({ to, icon, isActive }: { to: string; icon: string; isActive: boolean }) => (
  <Link to={to} className={`flex items-center justify-center p-4 rounded-[1.5rem] transition-all duration-300 ${isActive ? 'bg-[#1B4332] text-white shadow-2xl scale-110 -translate-y-2' : 'text-gray-300 active:scale-95'}`}>
    <span className="text-2xl flex items-center justify-center w-8 h-8">{icon}</span>
  </Link>
);

export default App;
