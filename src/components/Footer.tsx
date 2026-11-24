import { PORTFOLIO_DATA } from "../constants";

export default function Footer() {
  return (
    <footer className="w-full border-t border-[#DCD8CE] py-8 px-5 sm:px-8 md:px-12 bg-[#FAF9F6]">
      <div className="max-w-[1280px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <a
            href="#top"
            className="font-editorial-serif italic text-2xl text-[#16181D] hover:text-[#16325B] transition-colors"
          >
            {PORTFOLIO_DATA.firstName}.
          </a>
          <span className="font-micro text-[10px] text-[#555B66]">
            © {new Date().getFullYear()} {PORTFOLIO_DATA.name.toUpperCase()}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={PORTFOLIO_DATA.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-micro text-[10px] text-[#16181D] hover:text-[#16325B] transition-colors"
          >
            GITHUB
          </a>
          <a
            href={PORTFOLIO_DATA.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-micro text-[10px] text-[#16181D] hover:text-[#16325B] transition-colors"
          >
            LINKEDIN
          </a>
          <a
            href={`mailto:${PORTFOLIO_DATA.email}`}
            className="font-micro text-[10px] text-[#16181D] hover:text-[#16325B] transition-colors"
          >
            EMAIL
          </a>
          <a
            href="#top"
            className="font-micro text-[10px] text-[#C4552D] hover:underline"
          >
            TOP ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
