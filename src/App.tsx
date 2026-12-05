import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AppShell } from './components/layout/AppShell';
import { WelcomeCurtain } from './components/layout/WelcomeCurtain';
import { EASE_OUT_EXPO } from './components/motion/Reveal';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { CustomBoardsPage } from './pages/CustomBoardsPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { AboutPage } from './pages/AboutPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence
      mode="wait"
      initial={false}
      onExitComplete={() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
      }}
    >
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{
          opacity: 1,
          y: 0,
          transition: { duration: 0.34, ease: EASE_OUT_EXPO },
        }}
        exit={{
          opacity: 0,
          y: -8,
          transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
        }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/custom-boards" element={<CustomBoardsPage />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <WelcomeCurtain />
      <HashRouter>
        <AppShell>
          <AnimatedRoutes />
        </AppShell>
      </HashRouter>
    </MotionConfig>
  );
}

export default App;
