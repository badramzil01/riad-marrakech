import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import { useLanguage } from "../context/LanguageContext";

const bookingLink = "https://www.booking.com/hotel/ma/appartement-near-to-airport.en-gb.html?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnZqf4SjoX345GxpDS3U3N0sSSiHLXMkmZ1wE40bG6v2B7XtFYcYtcdr-CHME_aem_yhQ8H3sgSrF4u-rv5ZbPfw&chal_t=1772329018086&force_referer=https%3A%2F%2Fl.instagram.com%2F";

const copy = {
  fr: {
    home: "Accueil",
    rooms: "Chambres",
    contact: "Contact",
    reserve: "Reserver",
  },
  en: {
    home: "Home",
    rooms: "Rooms",
    contact: "Contact",
    reserve: "Book",
  },
  ar: {
    home: "الرئيسية",
    rooms: "الغرف",
    contact: "اتصل بنا",
    reserve: "احجز",
  },
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = copy[language];

  return (
    <nav className="fixed z-50 w-full border-b border-[#d6b27a]/40 bg-black/25 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <img src={logo} alt="Dar Benaarab" className="h-12 w-12 rounded-full object-cover" />

        <div className="hidden items-center gap-2 rounded-full border border-[#d6b27a]/40 bg-black/30 px-3 py-2 text-[#f5efe2] shadow-lg backdrop-blur-sm md:flex">
          <Link
            to="/"
            className="rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition hover:bg-[#d6b27a] hover:text-[#2f2a22]"
          >
            {t.home}
          </Link>
          <Link
            to="/rooms"
            className="rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition hover:bg-[#d6b27a] hover:text-[#2f2a22]"
          >
            {t.rooms}
          </Link>
          <Link
            to="/contact"
            className="rounded-full px-4 py-2 text-sm font-semibold tracking-wide transition hover:bg-[#d6b27a] hover:text-[#2f2a22]"
          >
            {t.contact}
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a href={bookingLink} target="_blank" rel="noreferrer" className="rounded-lg bg-[#d6b27a] px-4 py-2 font-semibold text-[#2f2a22] transition hover:bg-[#c7a066]">{t.reserve}</a>

          <div className="relative">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#f5efe2]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                <circle cx="12" cy="12" r="9"></circle>
                <path d="M3 12h18"></path>
                <path d="M12 3a15 15 0 0 1 0 18"></path>
                <path d="M12 3a15 15 0 0 0 0 18"></path>
              </svg>
            </span>
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#f5efe2]">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.1 1.02l-4.25 4.5a.75.75 0 0 1-1.1 0l-4.25-4.5a.75.75 0 0 1 .02-1.04Z" clipRule="evenodd" />
              </svg>
            </span>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="appearance-none rounded-lg border border-[#d6b27a] bg-transparent py-2 pl-9 pr-9 text-sm text-[#f5efe2] outline-none focus:ring-2 focus:ring-[#d6b27a]"
              aria-label="Language"
            >
              <option value="fr" style={{ backgroundColor: "#ffffff", color: "#000000" }}>FR</option>
              <option value="en" style={{ backgroundColor: "#ffffff", color: "#000000" }}>EN</option>
              <option value="ar" style={{ backgroundColor: "#ffffff", color: "#000000" }}>AR</option>
            </select>
          </div>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#d6b27a] text-[#d6b27a] md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Ouvrir le menu"
          aria-expanded={isOpen}
        >
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-[#d6b27a]" />
            <span className="block h-0.5 w-5 bg-[#d6b27a]" />
            <span className="block h-0.5 w-5 bg-[#d6b27a]" />
          </span>
        </button>
      </div>

      {isOpen && (
        <div className="border-t border-[#d6b27a]/40 bg-black/70 px-4 py-4 md:hidden">
          <div className="flex flex-col space-y-3 text-[#f5efe2]">
            <Link to="/" className="transition hover:text-[#d6b27a]" onClick={() => setIsOpen(false)}>{t.home}</Link>
            <Link to="/rooms" className="transition hover:text-[#d6b27a]" onClick={() => setIsOpen(false)}>{t.rooms}</Link>
            <Link to="/contact" className="transition hover:text-[#d6b27a]" onClick={() => setIsOpen(false)}>{t.contact}</Link>

            <div className="pt-2">
              <div className="relative">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#f5efe2]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                    <circle cx="12" cy="12" r="9"></circle>
                    <path d="M3 12h18"></path>
                    <path d="M12 3a15 15 0 0 1 0 18"></path>
                    <path d="M12 3a15 15 0 0 0 0 18"></path>
                  </svg>
                </span>
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#f5efe2]">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.17l3.71-3.94a.75.75 0 1 1 1.1 1.02l-4.25 4.5a.75.75 0 0 1-1.1 0l-4.25-4.5a.75.75 0 0 1 .02-1.04Z" clipRule="evenodd" />
                  </svg>
                </span>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-[#d6b27a] bg-transparent py-2 pl-9 pr-9 text-[#f5efe2] outline-none focus:ring-2 focus:ring-[#d6b27a]"
                  aria-label="Language"
                >
                  <option value="fr" style={{ backgroundColor: "#ffffff", color: "#000000" }}>FR</option>
                  <option value="en" style={{ backgroundColor: "#ffffff", color: "#000000" }}>EN</option>
                  <option value="ar" style={{ backgroundColor: "#ffffff", color: "#000000" }}>AR</option>
                </select>
              </div>
            </div>

            <a href={bookingLink} target="_blank" rel="noreferrer" className="mt-2 rounded-lg bg-[#d6b27a] px-4 py-2 font-semibold text-[#2f2a22] transition hover:bg-[#c7a066]">{t.reserve}</a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;


