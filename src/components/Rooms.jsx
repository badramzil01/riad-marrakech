import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import app1Image from "../assets/App1.jpeg";
import apart2Image from "../assets/Apart2.jpeg";
import apprt3Image from "../assets/APPRT3.jpeg";

const copy = {
  fr: {
    title: "Nos Appartements",
    seeMore: "Voir plus",
    apt1: "Appartement 1",
    apt1Desc: "Salon, 1 chambre double, 1 chambre twin, salle de bain, cuisine equipee et patio central pour une experience authentique a Marrakech.",
    apt2: "Appartement 2",
    apt2Desc: "Salon, 1 chambre double, 1 chambre twin, salle de bain et cuisine equipee pour un sejour confortable a Marrakech.",
    apt3: "Appartement 3",
    apt3Desc: "Salon, suite parentale, salle de bain, cuisine equipee et terrasse privee pour un sejour raffine a Marrakech.",
  },
  en: {
    title: "Our Apartments",
    seeMore: "See more",
    apt1: "Apartment 1",
    apt1Desc: "Living room, 1 double bedroom, 1 twin bedroom, bathroom, equipped kitchen and central patio for an authentic Marrakech experience.",
    apt2: "Apartment 2",
    apt2Desc: "Living room, 1 double bedroom, 1 twin bedroom, bathroom and equipped kitchen for a comfortable stay in Marrakech.",
    apt3: "Apartment 3",
    apt3Desc: "Living room, master suite, bathroom, equipped kitchen and private terrace for a refined stay in Marrakech.",
  },
  ar: {
    title: "شققنا",
    seeMore: "المزيد",
    apt1: "الشقة 1",
    apt1Desc: "صالون، غرفة مزدوجة، غرفة بسريرين، حمام، مطبخ مجهز وفناء مركزي لتجربة أصيلة في مراكش.",
    apt2: "الشقة 2",
    apt2Desc: "صالون، غرفة مزدوجة، غرفة بسريرين، حمام ومطبخ مجهز لإقامة مريحة في مراكش.",
    apt3: "الشقة 3",
    apt3Desc: "صالون، جناح رئيسي، حمام، مطبخ مجهز وشرفة خاصة لإقامة راقية في مراكش.",
  },
};

function Rooms() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section id="nos-chambres" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl space-y-16">
        <h2 className="text-center text-4xl font-serif text-[#d6b27a]">
          {t.title}
        </h2>

        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h2 className="mb-4 text-4xl font-serif text-[#d6b27a]">
              {t.apt1}
            </h2>
            <p className="mb-6 text-[#2f2a22]">{t.apt1Desc}</p>
            <Link
              to="/appartements/1"
              className="inline-block rounded-lg border border-[#d6b27a] px-6 py-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-[#2f2a22]"
            >
              {t.seeMore}
            </Link>
          </div>

          <img
            src={app1Image}
            alt={t.apt1}
            className="order-1 rounded-xl border border-[#d6b27a] shadow-lg md:order-2"
          />
        </div>

        <div className="grid items-center gap-10 md:grid-cols-2">
          <img
            src={apart2Image}
            alt={t.apt2}
            className="order-1 rounded-xl border border-[#d6b27a] shadow-lg md:order-1"
          />

          <div className="order-2 md:order-2">
            <h3 className="mb-4 text-4xl font-serif text-[#d6b27a]">
              {t.apt2}
            </h3>
            <p className="mb-6 text-[#2f2a22]">{t.apt2Desc}</p>
            <Link
              to="/appartements/2"
              className="inline-block rounded-lg border border-[#d6b27a] px-6 py-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-[#2f2a22]"
            >
              {t.seeMore}
            </Link>
          </div>
        </div>

        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="order-2 md:order-1">
            <h3 className="mb-4 text-4xl font-serif text-[#d6b27a]">
              {t.apt3}
            </h3>
            <p className="mb-6 text-[#2f2a22]">{t.apt3Desc}</p>
            <Link
              to="/appartements/3"
              className="inline-block rounded-lg border border-[#d6b27a] px-6 py-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-[#2f2a22]"
            >
              {t.seeMore}
            </Link>
          </div>

          <img
            src={apprt3Image}
            alt={t.apt3}
            className="order-1 rounded-xl border border-[#d6b27a] shadow-lg md:order-2"
          />
        </div>
      </div>
    </section>
  );
}

export default Rooms;
