import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/ui/Navbar';
import { LandingPage } from './pages/LandingPage';
import { BuildPage } from './pages/BuildPage';
import { ResultsPage } from './pages/ResultsPage';
import { SavedBuildsPage } from './pages/SavedBuildsPage';
import { DemoPage } from './pages/DemoPage';

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

const pageTransition = {
  duration: 0.3,
  ease: 'easeInOut',
};

function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={pageTransition}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-dark-950 text-white">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route
            path="/"
            element={
              <AnimatedPage>
                <LandingPage />
              </AnimatedPage>
            }
          />
          <Route
            path="/build"
            element={
              <AnimatedPage>
                <BuildPage />
              </AnimatedPage>
            }
          />
          <Route
            path="/results"
            element={
              <AnimatedPage>
                <ResultsPage />
              </AnimatedPage>
            }
          />
          <Route
            path="/saved"
            element={
              <AnimatedPage>
                <SavedBuildsPage />
              </AnimatedPage>
            }
          />
          <Route path="/demo" element={<DemoPage />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
