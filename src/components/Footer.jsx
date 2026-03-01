import { useLanguage } from "../context/LanguageContext";
import logo from "../assets/logo.jpg";

const copy = {
  fr: {
    rights: "(c) 2026 Riad Dar Benaarab. Tous droits reserves.",
    line2: "Marrakech, Maroc | +212 77354341",
    social: "Suivez-nous",
  },
  en: {
    rights: "(c) 2026 Riad Dar Benaarab. All rights reserved.",
    line2: "Marrakech, Morocco | +212 77354341",
    social: "Follow us",
  },
  ar: {
    rights: "(c) 2026 رياض دار بنعرب. جميع الحقوق محفوظة.",
    line2: "مراكش، المغرب | +212 77354341",
    social: "تابعنا",
  },
};

const socialLinks = {
  instagram: "https://www.instagram.com/riad.benaarab?igsh=YzltNGJhbjZyZDd2&utm_source=qr",
  facebook: "https://www.facebook.com/share/1B2MjWsvZA/?mibextid=wwXIfr",
  tiktok: "https://www.tiktok.com/@riad.dar.benaarab?_r=1&_t=ZS-94Ith3E6U89",
  whatsapp: "https://wa.me/21277354341",
};

function Footer() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <footer className="border-t border-[#d6b27a] bg-white py-10 text-[#2f2a22]">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 md:flex-row md:items-start">
        <img src={logo} alt="Dar Benaarab" className="h-14 w-14 rounded-full object-cover" />

        <div className="w-full text-center">
          <p className="mb-3 font-semibold text-[#d6b27a]">{t.social}</p>
          <div className="mb-6 flex items-center justify-center gap-4">
            <a
              href={socialLinks.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="rounded-full border border-[#d6b27a] p-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm8.88 1.62a1.13 1.13 0 1 1 0 2.26a1.13 1.13 0 0 1 0-2.26ZM12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Z" />
              </svg>
            </a>

            <a
              href={socialLinks.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="rounded-full border border-[#d6b27a] p-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.6 1.6-1.6h1.7V4.8c-.3 0-1.3-.1-2.4-.1c-2.4 0-4 1.4-4 4.1V11H8v3h2.9v8h2.6Z" />
              </svg>
            </a>

            <a
              href={socialLinks.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok"
              className="rounded-full border border-[#d6b27a] p-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M16.5 3c.3 1.6 1.3 3 2.8 3.8c.8.5 1.7.8 2.7.8v3c-1.6 0-3.1-.4-4.5-1.1v6.2c0 3.4-2.8 6.2-6.2 6.2S5 19.1 5 15.7s2.8-6.2 6.2-6.2c.3 0 .6 0 .8.1v3.1c-.3-.1-.5-.1-.8-.1c-1.7 0-3.1 1.4-3.1 3.1s1.4 3.1 3.1 3.1s3.1-1.4 3.1-3.1V3h2.2Z" />
              </svg>
            </a>

            <a
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="rounded-full border border-[#d6b27a] p-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M20.1 3.9A11.9 11.9 0 0 0 12 0A12 12 0 0 0 1.7 18.2L0 24l6-1.6A12 12 0 1 0 20.1 3.9ZM12 21.8a9.8 9.8 0 0 1-5-1.4l-.4-.2l-3.5.9l1-3.4l-.2-.4A9.8 9.8 0 1 1 12 21.8Zm5.4-7.3c-.3-.2-1.8-.9-2-.9c-.3-.1-.5-.2-.7.2l-.6.9c-.1.2-.3.2-.6.1c-.3-.2-1.2-.4-2.3-1.4c-.8-.7-1.4-1.6-1.6-1.8c-.2-.3 0-.4.1-.6l.5-.6c.2-.2.2-.4.3-.6c.1-.2 0-.4 0-.6c0-.1-.7-1.7-.9-2.3c-.2-.5-.4-.4-.7-.4h-.6c-.2 0-.6.1-.9.4c-.3.3-1.1 1-1.1 2.4c0 1.4 1.1 2.8 1.2 3c.1.2 2.1 3.3 5.2 4.6c.7.3 1.3.5 1.8.6c.8.3 1.5.2 2.1.1c.6-.1 1.8-.8 2-1.5c.3-.7.3-1.3.2-1.4c-.1-.1-.3-.2-.6-.4Z" />
              </svg>
            </a>
          </div>

          <p>{t.rights}</p>
          <p className="mt-2 text-[#d6b27a]">{t.line2}</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
