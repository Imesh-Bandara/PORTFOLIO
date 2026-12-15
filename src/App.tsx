import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { CvModal } from './components/ui/CvModal';
import { LuxuryCursor } from './components/ui/LuxuryCursor';
import { Preloader } from './components/ui/Preloader';
import { PROFILE } from './data/profile';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CreativeWorkPage } from './pages/CreativeWorkPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';

export function App() {
  const location = useLocation();
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);
  const [hasCustomPdf, setHasCustomPdf] = useState<boolean>(false);

  // Scroll to top cleanly whenever navigating to a separate page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Check if user placed an actual PDF in public/assets/cv/Imesh-Harshana-CV.pdf
  useEffect(() => {
    let mounted = true;
    fetch(PROFILE.cvAsset, { method: 'HEAD' })
      .then((res) => {
        const type = res.headers.get('content-type') || '';
        if (mounted && res.ok && type.includes('pdf')) {
          setHasCustomPdf(true);
        }
      })
      .catch(() => {
        if (mounted) setHasCustomPdf(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleDownloadCv = useCallback(() => {
    if (hasCustomPdf) {
      const link = document.createElement('a');
      link.href = PROFILE.cvAsset;
      link.download = 'Imesh-Harshana-CV.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    setCvModalOpen(true);
  }, [hasCustomPdf]);

  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-white">
      <Preloader />
      <LuxuryCursor />
      <Navbar onDownloadCv={handleDownloadCv} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage onDownloadCv={handleDownloadCv} />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/expertise" element={<ExpertisePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/creative-work" element={<CreativeWorkPage />} />
            <Route path="/contact" element={<ContactPage onDownloadCv={handleDownloadCv} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />

      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
        hasCustomPdf={hasCustomPdf}
      />
    </div>
  );
}

export default App;
