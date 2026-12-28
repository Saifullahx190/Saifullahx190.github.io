import React, { useState, useEffect } from "react";
import { Menu, X, Terminal, Briefcase, Cpu, Printer } from "lucide-react";
import { playClick } from "../utils/soundEngine";

const Navbar = ({ viewMode, onToggleViewMode, onOpenTerminal }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  const navItems = [
    { href: "#Home", label: "Home" },
    { href: "#About", label: "About" },
    { href: "#Architecture", label: "Cluster Lab" },
    { href: "#Portofolio", label: "Portfolio" },
    { href: "#Contact", label: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const currentPosition = window.scrollY + 260;
      for (const item of navItems) {
        const el = document.querySelector(item.href);
        if (el && currentPosition >= el.offsetTop && currentPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(item.href.replace("#", ""));
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    playClick();
    const section = document.querySelector(href);
    if (section) {
      window.scrollTo({ top: section.offsetTop - 84, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <nav
      className={`no-print fixed w-full top-0 z-50 transition-all duration-300 ${
        isOpen
          ? "bg-[#04030c]"
          : scrolled
          ? "bg-[#04030c]/75 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto px-[5%] lg:px-[10%]">
        <div className="flex items-center justify-between h-16">
          <a
            href="#Home"
            onClick={(e) => scrollToSection(e, "#Home")}
            className="text-xl font-bold bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent tracking-tight"
          >
            Saifullah
          </a>

          <div className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={`text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="flex items-center gap-2 pl-3 border-l border-white/10">
              <button
                onClick={() => {
                  playClick();
                  onToggleViewMode();
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  viewMode === "recruiter"
                    ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
                    : "bg-indigo-500/15 border-indigo-400/40 text-indigo-200"
                }`}
                title="Switch between Engineer Mode and Recruiter Mode"
              >
                {viewMode === "recruiter" ? (
                  <>
                    <Briefcase className="w-3.5 h-3.5" /> Recruiter View
                  </>
                ) : (
                  <>
                    <Cpu className="w-3.5 h-3.5" /> Engineer View
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  playClick();
                  window.print();
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 transition-colors"
                title="Print or Save 1-Page Resume PDF"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>

              <button
                onClick={() => {
                  playClick();
                  onOpenTerminal();
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-400/40 text-indigo-200 transition-colors"
                title="Open SaifullahOS Kernel (Ctrl+K)"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>Ctrl+K</span>
              </button>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-200 hover:text-white"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 top-16 bg-[#04030c]/98 backdrop-blur-xl px-6 py-8 flex flex-col gap-5">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-lg font-medium text-slate-200 hover:text-white"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
            <button
              onClick={() => {
                onToggleViewMode();
                setIsOpen(false);
              }}
              className="px-4 py-2 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-sm text-indigo-200"
            >
              Switch to {viewMode === "recruiter" ? "Engineer" : "Recruiter"} View
            </button>
            <button
              onClick={() => {
                setIsOpen(false);
                window.print();
              }}
              className="px-4 py-2 rounded-xl bg-white/10 text-sm text-white"
            >
              Print Resume PDF
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
