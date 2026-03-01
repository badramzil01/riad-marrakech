import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import app1Image from "../assets/App1.jpeg";
import apart2Image from "../assets/Apart2.jpeg";
import apprt3Image from "../assets/APPRT3.jpeg";

const bookingLink = "https://www.booking.com/hotel/ma/appartement-near-to-airport.en-gb.html?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnZqf4SjoX345GxpDS3U3N0sSSiHLXMkmZ1wE40bG6v2B7XtFYcYtcdr-CHME_aem_yhQ8H3sgSrF4u-rv5ZbPfw&chal_t=1772329018086&force_referer=https%3A%2F%2Fl.instagram.com%2F";

const copy = {
  fr: {
    title: "Nos Chambres & Suites",
    subtitle: "Elegance marocaine et confort moderne au coeur de Marrakech.",
    book: "Reserver",
    from: "A partir de",
    perNight: "/ nuit",
    apt1: "Appartement 1",
    apt2: "Appartement 2",
    apt3: "Appartement 3",
    deluxeDesc: "Salon, 1 chambre double, 1 chambre twin, salle de bain, cuisine equipee et patio central pour une experience authentique a Marrakech.",
    prestigeDesc: "Salon, 1 chambre double, 1 chambre twin, salle de bain et cuisine equipee pour un sejour confortable a Marrakech.",
    royaleDesc: "Salon, suite parentale, salle de bain, cuisine equipee et terrasse privee pour un sejour raffine a Marrakech.",
  },
  en: {
    title: "Our Rooms & Suites",
    subtitle: "Moroccan elegance and modern comfort in the heart of Marrakech.",
    book: "Book",
    from: "From",
    perNight: "/ night",
    apt1: "Apartment 1",
    apt2: "Apartment 2",
    apt3: "Apartment 3",
    deluxeDesc: "Spacious room with handcrafted decor, air conditioning, WiFi and private bathroom.",
    prestigeDesc: "Suite with patio view, king-size bed, lounge area and private terrace.",
    royaleDesc: "Exclusive experience with private jacuzzi, Moroccan lounge and premium service.",
  },
  ar: {
    title: "غرفنا وأجنحتنا",
    subtitle: "أناقة مغربية وراحة عصرية في قلب مراكش.",
    book: "احجز",
    from: "ابتداء من",
    perNight: "/ لليلة",
    apt1: "الشقة 1",
    apt2: "الشقة 2",
    apt3: "الشقة 3",
    deluxeDesc: "غرفة واسعة بديكور حرفي، تكييف، واي فاي وحمام خاص.",
    prestigeDesc: "جناح بإطلالة على الفناء، سرير كبير، ركن جلوس وشرفة خاصة.",
    royaleDesc: "تجربة حصرية مع جاكوزي خاص، صالون مغربي وخدمة مميزة.",
  },
};

function RoomsPage() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-white pb-20 pt-32">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <h1 className="mb-4 text-5xl font-serif text-[#d6b27a]">{t.title}</h1>
            <p className="text-[#2f2a22]">{t.subtitle}</p>
          </div>

          <div className="grid gap-10 md:grid-cols-3">
            <div className="overflow-hidden rounded-2xl border border-[#d6b27a] bg-white shadow-lg transition hover:shadow-2xl">
              <img
                src={app1Image}
                alt={t.apt1}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h2 className="mb-2 text-2xl font-serif text-[#d6b27a]">{t.apt1}</h2>
                <p className="mb-4 text-[#2f2a22]">{t.deluxeDesc}</p>
                <a href={bookingLink} target="_blank" rel="noreferrer" className="block w-full rounded-lg bg-[#d6b27a] py-2 text-center font-semibold text-[#2f2a22] transition hover:bg-[#c7a066]">{t.book}</a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#d6b27a] bg-white shadow-lg transition hover:shadow-2xl">
              <img
                src={apart2Image}
                alt={t.apt2}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h2 className="mb-2 text-2xl font-serif text-[#d6b27a]">{t.apt2}</h2>
                <p className="mb-4 text-[#2f2a22]">{t.prestigeDesc}</p>
                <a href={bookingLink} target="_blank" rel="noreferrer" className="block w-full rounded-lg bg-[#d6b27a] py-2 text-center font-semibold text-[#2f2a22] transition hover:bg-[#c7a066]">{t.book}</a>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#d6b27a] bg-white shadow-lg transition hover:shadow-2xl">
              <img
                src={apprt3Image}
                alt={t.apt3}
                className="h-64 w-full object-cover"
              />
              <div className="p-6">
                <h2 className="mb-2 text-2xl font-serif text-[#d6b27a]">{t.apt3}</h2>
                <p className="mb-4 text-[#2f2a22]">{t.royaleDesc}</p>
                <a href={bookingLink} target="_blank" rel="noreferrer" className="block w-full rounded-lg bg-[#d6b27a] py-2 text-center font-semibold text-[#2f2a22] transition hover:bg-[#c7a066]">{t.book}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default RoomsPage;





