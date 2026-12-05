import React, { useEffect, useState } from 'react';
import { AlmarisHome } from './components/AlmarisHome';
import { SeoLandingPage, getSeoPage } from './components/SeoPages';
import { MoroccoUniversePage } from './components/MoroccoUniversePage';
import { ServicePage } from './components/ServicePage';
import { SolveigCrm } from './components/SolveigCrm';
import { ServiceId, isServiceId } from './lib/site';

export function App() {
  const [currentUniverse, setCurrentUniverse] = useState<'marbella' | 'maroc'>('marbella');
  const [activeServiceId, setActiveServiceId] = useState<ServiceId | null>(null);
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    const updatePath = () => setPath(window.location.pathname);
    window.addEventListener('popstate', updatePath);
    return () => window.removeEventListener('popstate', updatePath);
  }, []);

  if (path.replace(/\/$/, '').toLowerCase() === '/crm') {
    return <SolveigCrm />;
  }

  const seoPage = getSeoPage(path);
  if (seoPage) return <SeoLandingPage page={seoPage} />;

  if (activeServiceId && isServiceId(activeServiceId)) {
    return <ServicePage serviceId={activeServiceId} onBack={() => { setActiveServiceId(null); window.history.replaceState(null, '', window.location.pathname + window.location.search); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />;
  }

  if (currentUniverse === 'maroc') {
    return <MoroccoUniversePage onBackToCostaDelSol={() => { setCurrentUniverse('marbella'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />;
  }

  return <AlmarisHome onSelectService={(serviceId) => setActiveServiceId(serviceId as ServiceId)} onOpenMorocco={() => { setCurrentUniverse('maroc'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />;
}

export default App;
