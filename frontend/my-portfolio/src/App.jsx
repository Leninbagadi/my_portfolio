import { useEffect, useState } from 'react';
import Navbar from './components/ui/Navbar';
import HeroBackground from './components/3d/HeroBackground';
import Hero from './components/sections/Hero';
import BentoGrid from './components/sections/BentoGrid';
import ProcessFlow from './components/sections/ProcessFlow';
import Services from './components/sections/Services';
import Contact from './components/sections/Contact';
import Footer from './components/ui/Footer';
import AdminPanel from './components/sections/AdminPanel';
import { VISITOR_MODES } from './data/portfolioData';
import { fetchSiteSettings } from './services/api';

export default function App() {
  const [activeMode, setActiveMode] = useState(VISITOR_MODES.RECRUITER);
  const [showWhiteLabel, setShowWhiteLabel] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState(() => {
    const onAdmin =
      window.location.hash === '#admin' || window.location.pathname === '/admin';
    if (!onAdmin) {
      sessionStorage.removeItem('lb_admin_token');
    }
    return onAdmin;
  });

  const refreshSettings = () => {
    fetchSiteSettings().then((data) => {
      setShowWhiteLabel(Boolean(data?.showWhiteLabel));
    });
  };

  useEffect(() => {
    refreshSettings();
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      const onAdmin =
        window.location.hash === '#admin' || window.location.pathname === '/admin';

      if (!onAdmin) {
        sessionStorage.removeItem('lb_admin_token');
        refreshSettings();
      }

      setIsAdminRoute(onAdmin);
    };

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const exitAdmin = () => {
    sessionStorage.removeItem('lb_admin_token');
    refreshSettings();
    window.history.pushState({}, '', '/');
    setIsAdminRoute(false);
  };

  return (
    <div className="relative min-h-screen bg-[#06080f] text-slate-100">
      <HeroBackground />

      <div className="relative z-10">
        {isAdminRoute ? (
          <AdminPanel key="admin-view" onExitAdmin={exitAdmin} />
        ) : (
          <>
            <Navbar />
            <main>
              <Hero
                activeMode={activeMode}
                onSelectMode={setActiveMode}
                showWhiteLabel={showWhiteLabel}
              />
              <BentoGrid />
              <ProcessFlow />
              <Services showWhiteLabel={showWhiteLabel} />
              <Contact showWhiteLabel={showWhiteLabel} />
            </main>
            <Footer />
          </>
        )}
      </div>
    </div>
  );
}