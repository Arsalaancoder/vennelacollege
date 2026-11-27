import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import AdmissionsMarquee from './AdmissionsMarquee';
import Footer from './Footer';

export default function Layout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-[#C1C8D0]/45 text-slate-900">
      <Navbar />
      <AdmissionsMarquee />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
