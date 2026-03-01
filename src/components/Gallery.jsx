import { useLanguage } from "../context/LanguageContext";

const copy = {
  fr: {
    title: "Notre Adresse a Marrakech",
    subtitle: "Retrouvez Dar Benaarab au coeur de la medina de Marrakech.",
  },
  en: {
    title: "Our Marrakech Address",
    subtitle: "Find Dar Benaarab in the heart of Marrakech medina.",
  },
  ar: {
    title: "عنواننا في مراكش",
    subtitle: "اعثر على دار بنعرب في قلب مدينة مراكش العتيقة.",
  },
};

function Gallery() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section className="bg-white px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-3 text-center text-4xl font-serif text-[#d6b27a]">
          {t.title}
        </h2>
        <p className="mb-8 text-center text-[#2f2a22]">
          {t.subtitle}
        </p>

        <div className="overflow-hidden rounded-2xl border border-[#d6b27a] shadow-lg">
          <iframe
            title="Dar Benaarab map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24505.189865554472!2d-8.014281805840337!3d31.592985537843365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdafef070a226889%3A0xa86d14944f588558!2sRiad%20Dar%20benaarab!5e1!3m2!1sen!2sma!4v1772323730024!5m2!1sen!2sma"
            className="h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  );
}

export default Gallery;
