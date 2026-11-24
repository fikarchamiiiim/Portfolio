import { PORTFOLIO_DATA } from "../constants";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#E5E3DA] py-8 px-5 sm:px-8 md:px-12 bg-white">
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="font-signature text-2xl text-[#151816] hover:text-[#0E6642] transition-colors"
          >
            {PORTFOLIO_DATA.firstName}
          </a>
          <span className="font-micro text-[10px] text-[#4C524E]">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={PORTFOLIO_DATA.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-micro text-[10px] text-[#151816] hover:text-[#0E6642] transition-colors"
          >
            GITHUB
          </a>
          <a
            href={PORTFOLIO_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-micro text-[10px] text-[#151816] hover:text-[#0E6642] transition-colors"
          >
            LINKEDIN
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            className="font-micro text-[10px] text-[#151816] hover:text-[#0E6642] transition-colors"
          >
            EMAIL
          </a>
          <a
            href="#top"
            className="font-micro text-[10px] text-[#0E6642] hover:underline"
          >
            BACK TO TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
