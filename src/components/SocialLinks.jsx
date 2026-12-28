import { useEffect } from "react";
import { Github, Mail, Globe, Smartphone, ExternalLink } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import PresenceWidget from "./PresenceWidget";
import { PROFILE } from "../data/portfolioData";

const socialLinks = [
  {
    name: "GitHub",
    displayName: "Let's Connect",
    subText: `@${PROFILE.handle}`,
    icon: Github,
    url: PROFILE.githubUrl,
    color: "#ffffff",
    gradient: "from-[#6366f1] to-[#a855f7]",
    isPrimary: true,
  },
  {
    name: "Email",
    displayName: "Email Me",
    subText: PROFILE.email,
    icon: Mail,
    url: `mailto:${PROFILE.email}`,
    color: "#818cf8",
    gradient: "from-[#4f46e5] to-[#7c3aed]",
  },
  {
    name: "Polytechnic Strangers",
    displayName: "Polytechnic Strangers",
    subText: "polytechnicstrangers.bd",
    icon: Globe,
    url: "https://polytechnicstrangers.bd",
    color: "#38bdf8",
    gradient: "from-[#0284c7] to-[#6366f1]",
  },
  {
    name: "Lost Modesty",
    displayName: "Lost Modesty",
    subText: "lostmodesty.org",
    icon: Smartphone,
    url: "https://lostmodesty.org",
    color: "#f59e0b",
    gradient: "from-[#d97706] to-[#a855f7]",
  },
];

const SocialLinks = () => {
  const primaryLink = socialLinks.find((link) => link.isPrimary);
  const otherLinks = socialLinks.filter((link) => !link.isPrimary);

  useEffect(() => {
    AOS.init({ offset: 10 });
  }, []);

  return (
    <div className="w-full bg-gradient-to-br from-white/10 to-white/5 rounded-2xl p-6 py-8 backdrop-blur-xl">
      <h3
        className="text-xl font-semibold text-white mb-6 flex items-center gap-2"
        data-aos="fade-down"
      >
        <span className="inline-block w-8 h-1 bg-indigo-500 rounded-full"></span>
        Connect With Me
      </h3>

      <div className="flex flex-col gap-4">
        {primaryLink && (
          <a
            href={primaryLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-between p-4 rounded-lg bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r ${primaryLink.gradient}`}
            />
            <div className="relative flex items-center gap-4">
              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 rounded-md transition-all duration-500 group-hover:scale-110 group-hover:opacity-30"
                  style={{ backgroundColor: primaryLink.color }}
                />
                <div className="relative p-2 rounded-md">
                  <primaryLink.icon
                    className="w-6 h-6 transition-all duration-500 group-hover:scale-105"
                    style={{ color: primaryLink.color }}
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold pt-[0.2rem] text-gray-200 tracking-tight leading-none group-hover:text-white transition-colors duration-300">
                  {primaryLink.displayName}
                </span>
                <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                  {primaryLink.subText}
                </span>
              </div>
            </div>
            <ExternalLink className="relative w-5 h-5 text-gray-500 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-1" />
          </a>
        )}

        <div className="grid grid-cols-1 gap-4">
          {otherLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.url}
              target={link.url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-500"
              data-aos="fade-up"
              data-aos-delay={200 + index * 100}
            >
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-r ${link.gradient}`}
              />
              <div className="relative flex items-center justify-center">
                <div
                  className="absolute inset-0 opacity-20 rounded-lg transition-all duration-500 group-hover:scale-125 group-hover:opacity-30"
                  style={{ backgroundColor: link.color }}
                />
                <div className="relative p-2 rounded-lg">
                  <link.icon
                    className="w-5 h-5 transition-all duration-500 group-hover:scale-110"
                    style={{ color: link.color }}
                  />
                </div>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="text-sm font-bold text-gray-200 group-hover:text-white transition-colors duration-300 truncate">
                  {link.displayName}
                </span>
                <span className="text-xs text-gray-400 truncate group-hover:text-gray-300 transition-colors duration-300">
                  {link.subText}
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-white ml-auto opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0 -translate-x-2 flex-shrink-0" />
            </a>
          ))}
        </div>

        <PresenceWidget />
      </div>
    </div>
  );
};

export default SocialLinks;
