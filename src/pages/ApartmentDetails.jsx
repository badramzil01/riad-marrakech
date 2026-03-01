import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";
import app1Image from "../assets/App1.jpeg";
import apart2Image from "../assets/Apart2.jpeg";
import apprt3Image from "../assets/APPRT3.jpeg";

import appar1Img0082 from "../assets/APPA1/IMG_0082.jpeg";
import appar1Img0080 from "../assets/APPA1/IMG_0080.jpeg";
import appar1Img0073 from "../assets/APPA1/IMG_0073.jpeg";
import appar1Img444 from "../assets/APPA1/444EB5FF-1C17-497F-9089-CDA18DFA4C94.jpeg";
import appar1Img0090 from "../assets/APPA1/IMG_0090.jpeg";
import appar1ImgFdf from "../assets/APPA1/FDF737F4-6575-4CD3-B870-868395D640C4.jpeg";

import appar2Img0094 from "../assets/APPA2/IMG_0094.jpeg";
import appar2Img0097 from "../assets/APPA2/IMG_0097.jpeg";
import appar2Img0103 from "../assets/APPA2/IMG_0103.jpeg";
import appar2Img0111 from "../assets/APPA2/IMG_0111.jpeg";
import appar2Img0116 from "../assets/APPA2/IMG_0116.jpeg";
import appar2Img0119 from "../assets/APPA2/IMG_0119.jpeg";

import appar3Img0132 from "../assets/APPA3/IMG_0132.jpeg";
import appar3Img0142 from "../assets/APPA3/IMG_0142.jpeg";
import appar3Img0146 from "../assets/APPA3/IMG_0146.jpeg";
import appar3Img0149 from "../assets/APPA3/IMG_0149.jpeg";
import appar3Img0203 from "../assets/APPA3/IMG_0203.jpeg";
import appar3Img0217 from "../assets/APPA3/IMG_0217.jpeg";

const bookingLink = "https://www.booking.com/hotel/ma/appartement-near-to-airport.en-gb.html?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQMMjU2MjgxMDQwNTU4AAGnZqf4SjoX345GxpDS3U3N0sSSiHLXMkmZ1wE40bG6v2B7XtFYcYtcdr-CHME_aem_yhQ8H3sgSrF4u-rv5ZbPfw&chal_t=1772329018086&force_referer=https%3A%2F%2Fl.instagram.com%2F";

const baseGalleries = {
  "1": [
    appar1Img0082,
    appar1Img0080,
    appar1Img0073,
    appar1Img444,
    appar1Img0090,
    appar1ImgFdf,
  ],
  "2": [
    appar2Img0094,
    appar2Img0103,
    appar2Img0111,
    appar2Img0116,
    appar2Img0119,
  ],
  "3": [
    appar3Img0132,
    appar3Img0142,
    appar3Img0146,
    appar3Img0149,
    appar3Img0203,
    appar3Img0217,
  ],
};

const content = {
  fr: {
    back: "Retour aux appartements",
    notFound: "Appartement introuvable.",
    features: "Details",
    book: "Reserver",
    galleries: {
      "1": [
        {
          title: "Espace convivial",
          description:
            "Lumineux, decoré dans un style marocain authentique, ideal pour partager des moments en famille ou entre amis dans une atmosphere chaleureuse.",
        },
        {
          title: "Salle de bain moderne",
          description:
            "Salle de bain elegante et fonctionnelle, equipee avec soin pour offrir confort et praticite dans un cadre epure.",
        },
        {
          title: "Chambre twin",
          description:
            "Deux lits confortables dans une chambre lumineuse, à la décoration simple et soignée, parfaite pour amis ou membres de la famille.",
        },
        {
          title: "Salon de détente",
          description:
            "Un espace spacieux et accueillant, propice à la relaxation, mêlant confort moderne et touches traditionnelles marocaines.",
        },
        {
          title: "Cuisine équipée",
          description:
            "Cuisine entièrement aménagée et fonctionnelle, idéale pour préparer vos repas et profiter d’un séjour en toute autonomie.",
        },
        {
          title: "Chambre double",
          description:
            "Chambre élégante et apaisante, offrant un lit confortable et une ambiance chaleureuse pour un repos optimal.",
        },
      ],
      "2": [
        {
          title: "Chambre twin",
          description:
            "Deux lits confortables dans une chambre lumineuse, décorée avec des motifs marocains authentiques pour un séjour paisible et agréable.",
        },
        {
          title: "Chambre double",
          description:
            "Chambre élégante et apaisante, offrant un lit confortable et une ambiance chaleureuse pour un repos optimal.",
        },
        {
          title: "Salon traditionnel",
          description:
            "Un espace élégant et accueillant, décoré avec des zelliges et des touches marocaines, parfait pour se détendre en famille ou entre amis.",
        },
        {
          title: "Cuisine équipée",
          description:
            "Cuisine moderne et entièrement aménagée, offrant tout le nécessaire pour un séjour pratique et confortable.",
        },
        {
          title: "Salle de bain",
          description:
            "Salle de bain contemporaine au design épuré, combinant matériaux nobles et finitions soignées pour un confort optimal.",
        },
      ],
      "3": [
        {
          title: "Espace parentale",
          description:
            "Suite élégante au style marocain authentique, offrant une atmosphère calme et raffinée pour un séjour confortable et reposant.",
        },
        {
          title: "Salle de bain traditionnelle",
          description:
            "Salle de bain décorée avec des mosaïques marocaines et des finitions artisanales, alliant charme et fonctionnalité.",
        },
        {
          title: "Espace chambre",
          description:
            "Chambre lumineuse avec détails soignés et ambiance moderne, idéale pour un séjour paisible au cœur de Marrakech.",
        },
        {
          title: "Cuisine aménagée",
          description:
            "Cuisine pratique et bien équipée, offrant tout le nécessaire pour un séjour en toute autonomie.",
        },
        {
          title: "Terrasse",
          description:
            "Terrasse agréable propice à la détente, idéale pour profiter des soirées douces et de l’atmosphère unique du riad.",
        },
        {
          title: "Salon marocain",
          description:
            "Salon traditionnel spacieux, décoré avec des textiles et motifs marocains, parfait pour partager des moments conviviaux.",
        },
      ],
    },
    apartments: {
      "1": {
        title: "Appartement 1",
        image: app1Image,
        description:
          "Salon, 1 chambre double, 1 chambre twin, salle de bain, cuisine equipee et patio central pour une experience authentique a Marrakech.",
      },
      "2": {
        title: "Appartement 2",
        image: apart2Image,
        description:
          "Salon, 1 chambre double, 1 chambre twin, salle de bain et cuisine equipee pour un sejour confortable a Marrakech.",
      },
      "3": {
        title: "Appartement 3",
        image: apprt3Image,
        description:
          "Salon, suite parentale, salle de bain, cuisine equipee et terrasse privee pour un sejour raffine a Marrakech.",
      },
    },
  },
  en: {
    back: "Back to apartments",
    notFound: "Apartment not found.",
    features: "Details",
    book: "Book",
    galleries: {
      "1": [
        { title: "Main Living Room", description: "Bright and welcoming lounge area for relaxing moments." },
        { title: "Double Bedroom", description: "Elegant bedroom with warm and comfortable atmosphere." },
        { title: "Twin Bedroom", description: "Two comfortable beds with carefully selected decor." },
        { title: "Kitchen and Bathroom Area", description: "Equipped kitchen and practical bathroom for your stay." },
        { title: "Private Terrace", description: "Pleasant terrace to enjoy Marrakech weather." },
        { title: "Relaxation Area", description: "Calm corner ideal for unwinding after your visits." },
      ],
      "2": [
        { title: "Warm Living Room", description: "Comfortable living area to enjoy quality time." },
        { title: "Interior View", description: "Authentic decor with Moroccan handcrafted details." },
        { title: "Dining Corner", description: "Practical space for your meals." },
        { title: "Main Bedroom", description: "Relaxing atmosphere with comfortable bedding." },
        { title: "Equipped Kitchen", description: "Functional kitchen for an independent stay." },
        { title: "Bathroom", description: "Clean and well-arranged bathroom." },
      ],
      "3": [
        { title: "Master Suite", description: "Elegant suite with calm and refined ambiance." },
        { title: "Lounge Area", description: "Spacious living room ideal for relaxation." },
        { title: "Decorative Detail", description: "Moroccan finishes highlighting the riad charm." },
        { title: "Rest Corner", description: "Cozy setting for peaceful breaks." },
        { title: "Terrace", description: "Private terrace to enjoy Marrakech evenings." },
        { title: "General View", description: "Complete view of the apartment and its layout." },
      ],
    },
    apartments: {
      "1": {
        title: "Apartment 1",
        image: app1Image,
        description:
          "Living room, 1 double bedroom, 1 twin bedroom, bathroom, equipped kitchen and central patio for an authentic Marrakech experience.",
      },
      "2": {
        title: "Apartment 2",
        image: apart2Image,
        description:
          "Living room, 1 double bedroom, 1 twin bedroom, bathroom and equipped kitchen for a comfortable stay in Marrakech.",
      },
      "3": {
        title: "Apartment 3",
        image: apprt3Image,
        description:
          "Living room, master suite, bathroom, equipped kitchen and private terrace for a refined stay in Marrakech.",
      },
    },
  },
  ar: {
    back: "العودة إلى الشقق",
    notFound: "الشقة غير موجودة.",
    features: "التفاصيل",
    book: "احجز",
    galleries: {
      "1": [
        { title: "الصالون الرئيسي", description: "فضاء مريح ومضيء للاسترخاء وقضاء وقت ممتع." },
        { title: "غرفة مزدوجة", description: "غرفة أنيقة بأجواء دافئة ومريحة." },
        { title: "غرفة بسريرين", description: "سريران مريحان مع ديكور مختار بعناية." },
        { title: "فضاء المطبخ والحمام", description: "مطبخ مجهز وحمام عملي لإقامة مريحة." },
        { title: "شرفة خاصة", description: "شرفة مريحة للاستمتاع بأجواء مراكش." },
        { title: "فضاء الاسترخاء", description: "ركن هادئ مثالي للاسترخاء بعد الجولات." },
      ],
      "2": [
        { title: "صالون دافئ", description: "فضاء معيشة مريح لقضاء أوقات جميلة." },
        { title: "إطلالة داخلية", description: "ديكور أصيل بلمسات حرفية مغربية." },
        { title: "ركن الطعام", description: "فضاء عملي لتناول الوجبات براحة." },
        { title: "الغرفة الرئيسية", description: "أجواء هادئة مع سرير مريح." },
        { title: "مطبخ مجهز", description: "مطبخ عملي لإقامة مستقلة." },
        { title: "حمام", description: "حمام نظيف ومجهز بشكل جيد." },
      ],
      "3": [
        { title: "الجناح الرئيسي", description: "جناح أنيق بأجواء هادئة وراقية." },
        { title: "فضاء الجلوس", description: "صالون واسع مثالي للاسترخاء." },
        { title: "تفاصيل زخرفية", description: "لمسات مغربية تبرز سحر الرياض." },
        { title: "ركن الراحة", description: "مكان مريح للهدوء والاسترخاء." },
        { title: "الشرفة", description: "شرفة خاصة للاستمتاع بأمسيات مراكش." },
        { title: "إطلالة عامة", description: "نظرة شاملة على الشقة وتقسيمها." },
      ],
    },
    apartments: {
      "1": {
        title: "الشقة 1",
        image: app1Image,
        description:
          "صالون، غرفة مزدوجة، غرفة بسريرين، حمام، مطبخ مجهز وفناء مركزي لتجربة أصيلة في مراكش.",
      },
      "2": {
        title: "الشقة 2",
        image: apart2Image,
        description:
          "صالون، غرفة مزدوجة، غرفة بسريرين، حمام ومطبخ مجهز لإقامة مريحة في مراكش.",
      },
      "3": {
        title: "الشقة 3",
        image: apprt3Image,
        description:
          "صالون، جناح رئيسي، حمام، مطبخ مجهز وشرفة خاصة لإقامة راقية في مراكش.",
      },
    },
  },
};

function ApartmentDetails() {
  const { language } = useLanguage();
  const { id } = useParams();
  const t = content[language];
  const apartment = t.apartments[id];
  const galleryMeta = t.galleries[id] || [];
  const galleryImages = baseGalleries[id] || [];

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-white pb-20 pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/"
            className="inline-block rounded-lg border border-[#d6b27a] px-4 py-2 text-[#d6b27a] transition hover:bg-[#d6b27a] hover:text-[#2f2a22]"
          >
            {t.back}
          </Link>

          {!apartment ? (
            <p className="mt-8 text-xl text-[#2f2a22]">{t.notFound}</p>
          ) : (
            <>
              <div className="mt-8 grid items-start gap-10 md:grid-cols-2">
                <img
                  src={apartment.image}
                  alt={apartment.title}
                  className="w-full rounded-2xl border border-[#d6b27a] shadow-lg"
                />

                <div>
                  <h1 className="mb-4 text-4xl font-serif text-[#d6b27a]">
                    {apartment.title}
                  </h1>
                  <h2 className="mb-2 text-lg font-semibold text-[#2f2a22]">
                    {t.features}
                  </h2>
                  <p className="mb-8 text-lg leading-relaxed text-[#2f2a22]">
                    {apartment.description}
                  </p>
                  <a href={bookingLink} target="_blank" rel="noreferrer" className="inline-block rounded-lg bg-[#d6b27a] px-6 py-3 font-semibold text-[#2f2a22] transition hover:bg-[#c7a066]">{t.book}</a>
                </div>
              </div>

              <div className="mt-14">
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {galleryImages.map((src, index) => {
                    const meta = galleryMeta[index] || {
                      title: `${apartment.title} ${index + 1}`,
                      description: "",
                    };

                    return (
                      <article
                        key={`${id}-${index}`}
                        className="overflow-hidden rounded-xl border border-[#d6b27a] bg-white shadow-sm"
                      >
                        <img
                          src={src}
                          alt={meta.title}
                          className="h-56 w-full object-cover"
                        />
                        <div className="p-4">
                          <h4 className="mb-1 font-semibold text-[#d6b27a]">
                            {meta.title}
                          </h4>
                          <p className="text-sm text-[#2f2a22]">
                            {meta.description}
                          </p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default ApartmentDetails;


