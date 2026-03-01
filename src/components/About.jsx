import { useLanguage } from "../context/LanguageContext";

const copy = {
  fr: {
    title: "Riad Dar Benaarab, une demeure d'exception a vivre a Marrakech.",
    paragraphs: [
      "Au cœur de la médina de Marrakech, Dar Benaarab vous ouvre les portes d’un univers intime et raffiné, où tradition marocaine et élégance discrète se rencontrent harmonieusement.",
      "Dès l’instant où la porte sculptée s’ouvre, le tumulte de la ville s’efface pour laisser place à une atmosphère paisible. Colonnes délicates, boiseries travaillées et zelliges colorés composent un décor authentique, sublimé par la lumière naturelle du patio central.",
      "Lorsque le soleil illumine les terrasses, la fraîcheur du patio et le doux murmure de la fontaine invitent à la détente. Thé à la menthe et douceurs marocaines marquent le début d’une immersion sensorielle unique.",
      "Les chambres, aux plafonds élevés et aux finitions artisanales soignées, mettent à l’honneur le savoir-faire marocain. Tissus aux teintes profondes et matériaux traditionnels créent une ambiance chaleureuse et élégante.",
      "Le patio devient le cœur vivant du riad : petits-déjeuners généreux aux saveurs locales, moments de repos l’après-midi, puis dîners intimistes sous le ciel étoilé de Marrakech.",
      "À la tombée du jour, une lumière dorée enveloppe les lieux, accompagnée du clapotis apaisant de la fontaine. Dar Benaarab promet une expérience authentique, sereine et inoubliable.",
    ],
  },
  en: {
    title: "Riad Dar Benaarab, an exceptional residence to experience in Marrakech.",
    paragraphs: [
      "In the heart of Marrakech medina, Dar Benaarab welcomes you into an intimate and refined world where Moroccan tradition and discreet elegance meet in harmony.",
      "From the moment the carved door opens, the city's bustle fades into a peaceful atmosphere. Delicate columns, finely crafted woodwork, colorful zellige tiles and tadelakt walls create an authentic setting enhanced by the natural light of the central patio.",
      "When the sun warms the terraces, the cool patio and the gentle sound of the fountain invite you to relax. Fresh mint tea and Moroccan sweets welcome your arrival for an immediate sensory immersion.",
      "The rooms, with high ceilings and carefully crafted details, celebrate Moroccan know-how. Rich fabrics, carefully selected art and traditional materials create a warm and enveloping ambiance.",
      "The patio becomes the living heart of the riad: generous breakfasts with local flavors, restful afternoons, then intimate dinners under Marrakech's starry sky.",
      "At sunset, golden light wraps the place while the soft fountain rhythm accompanies peaceful evenings. Dar Benaarab offers an authentic, elegant and deeply Moroccan experience.",
    ],
  },
  ar: {
    title: "رياض دار بنعرب، إقامة استثنائية للعيش في مراكش.",
    paragraphs: [
      "في قلب مدينة مراكش العتيقة، يفتح دار بنعرب أبوابه لعالم حميمي وراقي، حيث يلتقي التراث المغربي بالأناقة الهادئة بتناغم.",
      "منذ اللحظة التي ينفتح فيها الباب المنحوت، يختفي صخب المدينة ليحل محله جو من السكينة. أعمدة رشيقة، وزخارف خشبية دقيقة، وزليج ملون، وجدران تادلاكت تشكل ديكورا أصيلا تضيئه أنوار الفناء المركزي.",
      "عندما تدفئ الشمس الأسطح، يدعوكم انتعاش الفناء وهمس النافورة إلى الاسترخاء. شاي النعناع الطازج والحلويات المغربية يرافقان استقبالكم لتجربة حسية فورية.",
      "الغرف بسقوفها العالية وتفاصيلها الحرفية المتقنة تحتفي بفن الصنعة المغربية. أقمشة غنية، وأعمال فنية مختارة بعناية، ومواد تقليدية تمنح المكان دفئا وأناقة.",
      "يصبح الفناء قلب الرياض النابض: فطور غني بنكهات محلية، لحظات هدوء بعد الظهيرة، ثم عشاء حميمي تحت سماء مراكش المرصعة بالنجوم.",
      "عند الغروب، يكسو المكان نور ذهبي بينما يرافق خرير النافورة الأمسيات الهادئة. دار بنعرب يقدم تجربة مغربية أصيلة وراقية لا تنسى.",
    ],
  },
};

function About() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section className="bg-[#f6f3ee] px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <h2 className="mx-auto mb-16 max-w-5xl text-center font-serif text-5xl leading-tight text-[#b85a1e] md:text-7xl">
          {t.title}
        </h2>

        <div className="mx-auto max-w-5xl space-y-10 text-center text-lg leading-relaxed text-[#2f2a22] md:text-xl">
          {t.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
