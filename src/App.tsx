import React, { useEffect, useState } from 'react';
import { resolveRoute, routePath, routeForService, pageMeta, type Route } from './routes';
import { Header } from './components/Header';
import { HeroCinematic } from './components/HeroCinematic';
import { SectionsShowcase } from './components/SectionsShowcase';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileDrawer } from './components/MobileDrawer';
import { MoroccoUniversePage } from './components/MoroccoUniversePage';
import { ServicePage } from './components/ServicePage';
import { MarbellaMijasSection } from './components/MarbellaMijasSection';

export function App() {
  const [route, setRoute] = useState<Route>(() => resolveRoute(window.location.pathname));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (next:Route) => {
    const pathname = routePath(next);
    if(window.location.pathname !== pathname || window.location.hash) {
      window.history.pushState(null,'',pathname);
    }
    setRoute(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
      setMobileMenuOpen(false);
    };
    window.addEventListener('popstate',onPopState);
    return () => window.removeEventListener('popstate',onPopState);
  }, []);

  useEffect(() => {
    const meta = pageMeta(route);
    document.title = meta.title + ' | Solveig’s Prestige Services';
    document.querySelector('meta[name="description"]')?.setAttribute('content',meta.description);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if(!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = new URL(meta.path,window.location.origin).href;
  },[route]);

  if (route.kind === 'service') {
    return <ServicePage serviceId={route.id} onBack={() => navigate({kind:'home'})} />;
  }
  if (route.kind === 'morocco') {
    return <MoroccoUniversePage onBackToCostaDelSol={() => navigate({kind:'home'})} />;
  }

  // Costa del Sol Universe (Marbella & Mijas)
  return (
    <div className="min-h-screen bg-[#15262c] text-white flex flex-col selection:bg-[#c29a52]/40 selection:text-white">
      {/* Top Header */}
      <Header
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
        onOpenMoroccoUniverse={() => navigate({kind:'morocco'})}
      />

      {/* Hero Cinematic Section */}
      <HeroCinematic
        onSelectService={(serviceId) => navigate(routeForService(serviceId))}
      />

      {/* Dedicated Marbella, Mijas & Costa del Sol Section */}
      <MarbellaMijasSection />

      {/* Showcase and Content Sections (Services, Chef, Contact) */}
      <SectionsShowcase
        onSelectService={(serviceId) => navigate(routeForService(serviceId))}
      />

      {/* About Us & Dominique Hybord Legacy Section */}
      <AboutSection />

      {/* Footer */}
      <Footer
        onOpenMorocco={() => navigate({kind:'morocco'})}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Mobile Drawer Menu */}
      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        onOpenMorocco={() => navigate({kind:'morocco'})}
      />

    </div>
  );
}

export default App;
