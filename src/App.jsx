import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState, useEffect, useRef, lazy, Suspense } from "react";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import Navbar from "./components/Navbar";
import ScrollProgressRail from "./components/ScrollProgressRail";
import PrintResume from "./components/PrintResume";
import Home from "./Pages/Home";
import About from "./Pages/About";
import QuantumShaderBg from "./components/QuantumShaderBg";
import LiveTelemetryBar from "./components/LiveTelemetryBar";
const ArchitectureLab = lazy(() => import("./components/ArchitectureLab"));
const AndroidLiveStage = lazy(() => import("./components/AndroidLiveStage"));
const CryptoLab = lazy(() => import("./components/CryptoLab"));
const DistributedLab = lazy(() => import("./components/DistributedLab"));
const QuantumSystemsDeck = lazy(() => import("./components/QuantumSystemsDeck"));
const SingularityLab = lazy(() => import("./components/SingularityLab"));
const HypernovaLab = lazy(() => import("./components/HypernovaLab"));
import QuickJumpDock from "./components/QuickJumpDock";
import MagneticSpotlight from "./components/MagneticSpotlight";
import CommandTerminal from "./components/CommandTerminal";
import SaifullahCopilot from "./components/SaifullahCopilot";
import { AnimatePresence } from "framer-motion";
import Footer from "./components/Footer";
import WelcomeScreen from "./Pages/WelcomeScreen";
import { runViewTransition } from "./utils/viewTransition";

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
  syncedTabs,
  onBroadcastPing,
  lastSyncEvent,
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
      <Suspense fallback={<div className="h-32" />}>
        <ArchitectureLab clusterState={clusterState} setClusterState={setClusterState} />
        <AndroidLiveStage />
        <CryptoLab />
        <DistributedLab
          syncedTabs={syncedTabs}
          onBroadcastPing={onBroadcastPing}
          lastSyncEvent={lastSyncEvent}
        />
        <QuantumSystemsDeck onOpenTerminal={onOpenTerminal} onToggleMatrix={onToggleMatrix} />
        <SingularityLab />
        <HypernovaLab />
      </Suspense>
    )}
    <Suspense fallback={<div className="h-24" />}>
      <Portofolio />
      <ContactPage />
    </Suspense>
    <Footer />
    <QuickJumpDock onOpenTerminal={onOpenTerminal} />
  </div>
);

const ProjectPageLayout = () => (
  <div className="no-print relative z-10">
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProjectDetails />
    </Suspense>
    <Footer />
    <QuickJumpDock onOpenTerminal={onOpenTerminal} />
  </div>
);

function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [viewMode, setViewMode] = useState("engineer");
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [matrixMode, setMatrixMode] = useState(false);
  const [syncedTabs, setSyncedTabs] = useState(1);
  const [lastSyncEvent, setLastSyncEvent] = useState("");
  const [clusterState, setClusterState] = useState({
    replicas: 2,
    trafficSpike: false,
    zeroSignal: false,
  });

  const channelRef = useRef(null);
  const peersSetRef = useRef(new Set());
  const tabIdRef = useRef(`tab-${Math.random().toString(36).slice(2, 8)}`);

  useEffect(() => {
    if (typeof BroadcastChannel === "undefined") return;
    const ch = new BroadcastChannel("saifullah_cluster_sync");
    channelRef.current = ch;
    const myId = tabIdRef.current;

    const announce = () => ch.postMessage({ type: "HELLO", tabId: myId });
    ch.onmessage = (ev) => {
      const msg = ev.data || {};
      if (msg.tabId === myId) return;
      if (msg.type === "HELLO") {
        peersSetRef.current.add(msg.tabId);
        setSyncedTabs(peersSetRef.current.size + 1);
        ch.postMessage({ type: "ACK", tabId: myId });
      } else if (msg.type === "ACK") {
        peersSetRef.current.add(msg.tabId);
        setSyncedTabs(peersSetRef.current.size + 1);
      } else if (msg.type === "BYE") {
        peersSetRef.current.delete(msg.tabId);
        setSyncedTabs(peersSetRef.current.size + 1);
      } else if (msg.type === "STATE") {
        if (msg.viewMode) setViewMode(msg.viewMode);
        if (typeof msg.matrixMode === "boolean") setMatrixMode(msg.matrixMode);
        if (msg.clusterState) setClusterState(msg.clusterState);
        setLastSyncEvent(`Synced state from ${msg.tabId} at ${new Date().toLocaleTimeString()}`);
      } else if (msg.type === "PING") {
        setLastSyncEvent(`Cluster ping received from ${msg.tabId} at ${new Date().toLocaleTimeString()}`);
      }
    };

    announce();
    const onUnload = () => ch.postMessage({ type: "BYE", tabId: myId });
    window.addEventListener("beforeunload", onUnload);
    return () => {
      onUnload();
      window.removeEventListener("beforeunload", onUnload);
      ch.close();
    };
  }, []);

  const broadcastState = (patch) => {
    try {
      channelRef.current?.postMessage({ type: "STATE", tabId: tabIdRef.current, ...patch });
    } catch {
      // ignore
    }
  };

  const handleToggleViewMode = () => {
    runViewTransition(() => {
      setViewMode((m) => {
        const next = m === "engineer" ? "recruiter" : "engineer";
        broadcastState({ viewMode: next });
        return next;
      });
    });
  };

  const handleToggleMatrix = () => {
    runViewTransition(() => {
      setMatrixMode((m) => {
        const next = !m;
        broadcastState({ matrixMode: next });
        return next;
      });
    });
  };

  const handleSetClusterState = (updater) => {
    setClusterState((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      broadcastState({ clusterState: next });
      return next;
    });
  };

  const handleBroadcastPing = () => {
    const stamp = new Date().toLocaleTimeString();
    setLastSyncEvent(`Sent cluster ping from ${tabIdRef.current} at ${stamp}`);
    try {
      channelRef.current?.postMessage({ type: "PING", tabId: tabIdRef.current });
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
        <QuantumShaderBg matrixMode={matrixMode} />
        <MagneticSpotlight />
      </div>

      <AnimatePresence mode="wait">
        {showWelcome && <WelcomeScreen onLoadingComplete={() => setShowWelcome(false)} />}
      </AnimatePresence>

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <LandingPage
                viewMode={viewMode}
                onToggleViewMode={handleToggleViewMode}
                onOpenTerminal={() => setTerminalOpen(true)}
                matrixMode={matrixMode}
                onToggleMatrix={handleToggleMatrix}
                clusterState={clusterState}
                setClusterState={handleSetClusterState}
                syncedTabs={syncedTabs}
                onBroadcastPing={handleBroadcastPing}
                lastSyncEvent={lastSyncEvent}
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
          onToggleMatrix={handleToggleMatrix}
          clusterState={clusterState}
          setClusterState={handleSetClusterState}
        />
        <div className="no-print">
          <SaifullahCopilot />
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
