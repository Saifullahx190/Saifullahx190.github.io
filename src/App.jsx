import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, useEffect, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import Navbar from "./components/Navbar";
import ScrollProgressRail from "./components/ScrollProgressRail";
import PrintResume from "./components/PrintResume";
import Home from "./Pages/Home";
import About from "./Pages/About";
import AnimatedBackground from "./components/Background";
import LiveTelemetryBar from "./components/LiveTelemetryBar";
import ArchitectureLab from "./components/ArchitectureLab";
import AndroidLiveStage from "./components/AndroidLiveStage";
import CommandTerminal from "./components/CommandTerminal";
import SaifullahCopilot from "./components/SaifullahCopilot";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import WelcomeScreen from "./Pages/WelcomeScreen";

import Login from "./Pages/Login";
import Dashboard from "./Pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";

const Portofolio = lazy(() => import("./Pages/Portofolio"));
const ContactPage = lazy(() => import("./Pages/Contact"));
const ProjectDetails = lazy(() => import("./components/ProjectDetail"));
const NotFoundPage = lazy(() => import("./Pages/404"));

const LandingPage = ({
  viewMode,
  onToggleViewMode,
  onOpenTerminal,
  matrixMode,
  onToggleMatrix,
  clusterState,
  setClusterState,
}) => (
  <div className="no-print relative z-10">
    <Navbar
      viewMode={viewMode}
      onToggleViewMode={onToggleViewMode}
      onOpenTerminal={onOpenTerminal}
    />
    <Home />
    {viewMode === "engineer" && (
      <LiveTelemetryBar
        onOpenTerminal={onOpenTerminal}
        matrixMode={matrixMode}
        onToggleMatrix={onToggleMatrix}
      />
    )}
    <About />
    {viewMode === "engineer" && (
      <>
        <ArchitectureLab clusterState={clusterState} setClusterState={setClusterState} />
        <AndroidLiveStage />
      </>
    )}
    <Suspense fallback={<div className="h-24" />}>
      <Portofolio />
      <ContactPage />
    </Suspense>
    <Footer />
  </div>
);

const ProjectPageLayout = () => (
  <div className="no-print relative z-10">
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectDetails />
    </Suspense>
    <Footer />
  </div>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(() => {
    try {
      return !sessionStorage.getItem("saifullah_seen_welcome_v3");
    } catch {
      return false;
    }
  });
  const [viewMode, setViewMode] = useState("engineer");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const [clusterState, setClusterState] = useState({
    replicas: 2,
    trafficSpike: false,
    zeroSignal: false,
  });

  const handleWelcomeDone = () => {
    setShowWelcome(false);
    try {
      sessionStorage.setItem("saifullah_seen_welcome_v3", "1");
    } catch {
      // ignore
    }
  };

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
      <ScrollProgressRail />
      <PrintResume />
      <div className="no-print">
        <AnimatedBackground matrixMode={matrixMode} />
      </div>

      <AnimatePresence mode="wait">
        {showWelcome && <WelcomeScreen onLoadingComplete={handleWelcomeDone} />}
      </AnimatePresence>

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                viewMode={viewMode}
                onToggleViewMode={() =>
                  setViewMode((m) => (m === "engineer" ? "recruiter" : "engineer"))
                }
                onOpenTerminal={() => setTerminalOpen(true)}
                matrixMode={matrixMode}
                onToggleMatrix={() => setMatrixMode((m) => !m)}
                clusterState={clusterState}
                setClusterState={setClusterState}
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

        <CommandTerminal
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
          onToggleMatrix={() => setMatrixMode((m) => !m)}
          clusterState={clusterState}
          setClusterState={setClusterState}
        />
        <div className="no-print">
          <SaifullahCopilot />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
