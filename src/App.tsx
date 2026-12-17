import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header, type PageView } from './components/Header';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';

function getInitialPage(): PageView {
  if (typeof window !== 'undefined' && window.location.hash === '#contact-page') {
    return 'contact';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(getInitialPage);

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#contact-page') {
        setCurrentPage('contact');
      } else if (window.location.hash === '' || window.location.hash === '#top') {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = useCallback((page: PageView, sectionId?: string) => {
    setCurrentPage(page);

    if (page === 'contact') {
      document.title = 'ช่าง A กุญแจ — ติดต่อเรา (Contact Us)';
      window.history.replaceState(null, '', '#contact-page');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    document.title = 'ช่าง A กุญแจ — ร้านทำกุญแจและบริการนอกสถานที่ 24 ชม. เพชรบุรี–ประจวบฯ';
    if (sectionId && sectionId !== 'top') {
      window.history.replaceState(null, '', `#${sectionId}`);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.history.replaceState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col pb-24 md:pb-0">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      {currentPage === 'home' ? (
        <HomePage onNavigate={handleNavigate} />
      ) : (
        <ContactPage />
      )}
      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
