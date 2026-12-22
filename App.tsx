import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Resume from './pages/Resume';
import Certificates from './pages/Certificates';
import Thanks from './pages/Thanks';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { ContactModal } from './components/ui/ContactModal';
import { PROFILE } from './data/portfolio';
import { safeHref } from './lib/utils';

const App: React.FC = () => {
  const [introComplete, setIntroComplete] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setMobileMenuOpen(false);
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileMenuOpen]);

  const handleExperienceNav = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const scrollToSection = () => {
      const el = document.getElementById('experience');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(scrollToSection, 80);
    } else {
      scrollToSection();
    }
  };

  return (
    <div className="min-h-screen bg-[#090b0e] text-[#9aa5b4] flex flex-col">
      <AnimatePresence>
        {!introComplete && (
          <LoadingScreen onComplete={() => setIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* Top Bar — 3-zone contract */}
      <header className="sticky top-0 z-40 h-16 bg-[#090b0e]/90 backdrop-blur-md border-b border-[#232933] no-print">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-display font-bold text-lg tracking-tight text-[#f1f5f9] whitespace-nowrap shrink-0 hover:text-white transition-colors"
          >
            {PROFILE.fullName}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            <Link
              to="/projects"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                location.pathname.startsWith('/projects')
                  ? 'text-[#f1f5f9] border-[#ef4444]'
                  : 'text-[#9aa5b4] border-transparent hover:text-[#f1f5f9]'
              }`}
            >
              Projects
            </Link>
            <a
              href="/#experience"
              onClick={handleExperienceNav}
              className="whitespace-nowrap shrink-0 py-1 text-[#9aa5b4] border-b border-transparent hover:text-[#f1f5f9] transition-colors"
            >
              Experience
            </a>
            <Link
              to="/certificates"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                location.pathname === '/certificates'
                  ? 'text-[#f1f5f9] border-[#ef4444]'
                  : 'text-[#9aa5b4] border-transparent hover:text-[#f1f5f9]'
              }`}
            >
              Credentials
            </Link>
            <Link
              to="/resume"
              className={`whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                location.pathname === '/resume'
                  ? 'text-[#f1f5f9] border-[#ef4444]'
                  : 'text-[#9aa5b4] border-transparent hover:text-[#f1f5f9]'
              }`}
            >
              Resume
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="hidden md:inline-flex items-center justify-center px-4 py-2 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#f1f5f9] hover:bg-[#171b22] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#090b0e] md:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-[#232933]">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-display font-bold text-lg tracking-tight text-[#f1f5f9]"
              >
                {PROFILE.fullName}
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#f1f5f9] hover:bg-[#171b22]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-6 gap-2">
              {[
                { label: 'Home', to: '/' },
                { label: 'Projects', to: '/projects' },
                { label: 'Credentials', to: '/certificates' },
                { label: 'Resume', to: '/resume' },
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`font-display text-3xl font-bold tracking-tight py-3 transition-colors ${
                    location.pathname === item.to
                      ? 'text-[#ef4444]'
                      : 'text-[#f1f5f9] hover:text-[#ef4444]'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <a
                href="/#experience"
                onClick={handleExperienceNav}
                className="font-display text-3xl font-bold tracking-tight py-3 text-[#f1f5f9] hover:text-[#ef4444] transition-colors"
              >
                Experience
              </a>

              <div className="pt-8">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setContactOpen(true);
                  }}
                  className="w-full py-3.5 px-6 bg-[#f1f5f9] text-[#090b0e] hover:bg-[#dc2626] hover:text-white font-semibold rounded-lg text-base transition-colors min-h-[48px]"
                >
                  Contact
                </button>
              </div>
            </nav>

            <div className="px-6 py-6 border-t border-[#232933] text-sm text-[#9aa5b4] flex flex-wrap gap-x-6 gap-y-2">
              <a href={safeHref(`mailto:${PROFILE.email}`)} className="hover:text-[#f1f5f9]">
                {PROFILE.email}
              </a>
              <span className="font-mono tabular-nums">{PROFILE.phone}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home onOpenContact={() => setContactOpen(true)} />} />
          <Route path="/projects" element={<Projects />} />
          <Route
            path="/projects/:slug"
            element={<ProjectDetail onOpenContact={() => setContactOpen(true)} />}
          />
          <Route path="/resume" element={<Resume />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/thanks" element={<Thanks />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="border-t border-[#232933] bg-[#090b0e] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="font-display font-bold text-[#f1f5f9] tracking-tight">
              {PROFILE.fullName}
            </p>
            <p className="text-xs text-[#6e7a8a] mt-1">{PROFILE.location}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#9aa5b4]">
            <a
              href={safeHref(PROFILE.githubUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f1f5f9] transition-colors"
            >
              GitHub
            </a>
            <a
              href={safeHref(PROFILE.linkedinUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#f1f5f9] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={safeHref(`mailto:${PROFILE.email}`)}
              className="hover:text-[#f1f5f9] transition-colors"
            >
              Email
            </a>
            <a
              href={safeHref(PROFILE.resumePdfPath)}
              download="Ranbeer_Raja_Engineering_Resume.pdf"
              className="hover:text-[#f1f5f9] transition-colors"
            >
              Resume PDF
            </a>
            <a
              href={safeHref(PROFILE.portfolioPdfPath)}
              download="Ranbeer_Raja_Engineering_Portfolio.pdf"
              className="hover:text-[#f1f5f9] transition-colors"
            >
              Portfolio PDF
            </a>
          </div>

          <p className="text-xs text-[#6e7a8a] tabular-nums">
            &copy; {new Date().getFullYear()} {PROFILE.fullName}
          </p>
        </div>
      </footer>

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
};

export default App;