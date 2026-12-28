import { PROFILE } from "../data/portfolioData";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-4 pb-24 sm:pb-8">
      <div className="max-w-5xl mx-auto text-center">
        <hr className="my-3 border-gray-400 opacity-15 sm:mx-auto lg:my-6" />
        <span className="block text-xs sm:text-sm text-gray-400 leading-relaxed">
          © {currentYear}{" "}
          <a href={PROFILE.siteUrl} className="hover:underline text-gray-300">
            {PROFILE.name}™
          </a>
          . All Rights Reserved.
        </span>
      </div>
    </footer>
  );
};

export default Footer;
