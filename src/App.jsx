import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, useEffect, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AnimatedBackground from "./components/Background";
import LiveTelemetryBar from "./components/LiveTelemetryBar";
import ArchitectureLab from "./components/ArchitectureLab";
import CommandTerminal from "./components/CommandTerminal";
import SaifullahCopilot from "./components/SaifullahCopilot";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";

import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

const Portofolio = lazy(() => import("./Pages/Portofolio"));
const ContactPage = lazy(() => import("./Pages/Contact"));
const ProjectDetails = lazy(() => import("./components/ProjectDetail"));
const WelcomeScreen = lazy(() => import("./Pages/WelcomeScreen"));
const NotFoundPage = lazy(() => import("./Pages/404"));

const LandingPage = ({ showWelcome, setShowWelcome, onOpenTerminal, matrixMode, onToggleMatrix }) => {
  return (
    <>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <Suspense fallback={null}>
            <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />
          </Suspense>
        )}
      </AnimatePresence>

      {!showWelcome && (
        <div className="relative z-10">
          <Navbar />
          <Home />
          <LiveTelemetryBar
            onOpenTerminal={onOpenTerminal}
            matrixMode={matrixMode}
            onToggleMatrix={onToggleMatrix}
          />
          <About />
          <ArchitectureLab />
          <Suspense fallback={<div className="h-20" />}>
            <Portofolio />
            <ContactPage />
          </Suspense>
          <Footer />
        </div>
      )}
    </>
  );
};

const ProjectPageLayout = () => (
  <div className="relative z-10">
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectDetails />
    </Suspense>
    <Footer />
  </div>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);

  // Global Ctrl+K or Cmd+K shortcut for SaifullahOS Terminal
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setTerminalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <HelmetProvider>
      <AnimatedBackground matrixMode={matrixMode} />
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                showWelcome={showWelcome}
                setShowWelcome={setShowWelcome}
                onOpenTerminal={() => setTerminalOpen(true)}
                matrixMode={matrixMode}
                onToggleMatrix={() => setMatrixMode((m) => !m)}
              />
            }
          />
          <Route path="/project/:slug" element={<ProjectPageLayout />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={
              <Suspense fallback={null}>
                <NotFoundPage />
              </Suspense>
            }
          />
        </Routes>

        {!showWelcome && (
          <>
            <CommandTerminal
              isOpen={terminalOpen}
              onClose={() => setTerminalOpen(false)}
              onToggleMatrix={() => setMatrixMode((m) => !m)}
            />
            <SaifullahCopilot />
          </>
        )}
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
