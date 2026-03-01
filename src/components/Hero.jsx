import accueilImage from "../assets/accueil.png";
import { useLanguage } from "../context/LanguageContext";

const copy = {
  fr: {
    titleLine1: "Bienvenue",
    titleLine2: "a Riad Dar Benaarab",
    subtitle: "Une experience authentique au coeur de la ville rouge",
    discover: "Decouvrir",
  },
  en: {
    titleLine1: "Welcome",
    titleLine2: "to Riad Dar Benaarab",
    subtitle: "An authentic experience in the heart of the red city",
    discover: "Discover",
  },
  ar: {
    titleLine1: "مرحبا بكم",
    titleLine2: "في رياض دار بنعرب",
    subtitle: "تجربة أصيلة في قلب المدينة الحمراء",
    discover: "اكتشف",
  },
};

function Hero() {
  const { language } = useLanguage();
  const t = copy[language];

  const scrollToRooms = () => {
    const section = document.getElementById("nos-chambres");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative flex h-screen items-center justify-center overflow-hidden text-[#2f2a22]">
      <img
        src={accueilImage}
        alt="Accueil"
        className="absolute inset-0 h-full w-full scale-105 object-cover blur-[2px]"
      />
      <div className="relative z-10 max-w-4xl px-8 pt-24 text-center md:px-10">
        <h1
          className="mb-8 font-serif uppercase leading-[1.05] text-[#d6b27a] md:text-6xl"
          style={{ textShadow: "0 2px 16px rgba(0, 0, 0, 0.55)" }}
        >
          <span className="block text-5xl font-medium tracking-[0.12em] md:text-6xl">
            {t.titleLine1}
          </span>
          <span className="mt-3 block text-5xl font-medium tracking-[0.06em] md:text-6xl">
            {t.titleLine2}
          </span>
        </h1>
        <p
          className="mb-10 text-lg text-white md:text-xl"
          style={{ textShadow: "0 1px 8px rgba(0, 0, 0, 0.45)" }}
        >
          {t.subtitle}
        </p>
        <button
          onClick={scrollToRooms}
          className="rounded-lg bg-[#d6b27a] px-6 py-3 font-semibold text-white transition hover:bg-[#c7a066]"
        >
          {t.discover}
        </button>
      </div>
    </section>
  );
}

export default Hero;
