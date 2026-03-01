import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useLanguage } from "../context/LanguageContext";

const copy = {
  fr: {
    title: "Contactez-nous",
    subtitle: "Nous sommes a votre disposition pour toute information ou reservation.",
    sendMessage: "Envoyer un message",
    name: "Nom",
    email: "Email",
    message: "Message",
    namePh: "Votre nom",
    emailPh: "Votre email",
    messagePh: "Votre message",
    send: "Envoyer",
    address: "Adresse",
    phone: "Telephone",
    hours: "Horaires",
    location: "Medina, Marrakech, Maroc",
    open: "Reception ouverte 24h/24",
  },
  en: {
    title: "Contact Us",
    subtitle: "We are available for any information or booking request.",
    sendMessage: "Send a message",
    name: "Name",
    email: "Email",
    message: "Message",
    namePh: "Your name",
    emailPh: "Your email",
    messagePh: "Your message",
    send: "Send",
    address: "Address",
    phone: "Phone",
    hours: "Hours",
    location: "Medina, Marrakech, Morocco",
    open: "Reception open 24/7",
  },
  ar: {
    title: "اتصل بنا",
    subtitle: "نحن رهن إشارتكم لأي معلومات أو حجز.",
    sendMessage: "أرسل رسالة",
    name: "الاسم",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    namePh: "اسمك",
    emailPh: "بريدك الإلكتروني",
    messagePh: "رسالتك",
    send: "إرسال",
    address: "العنوان",
    phone: "الهاتف",
    hours: "المواعيد",
    location: "المدينة، مراكش، المغرب",
    open: "الاستقبال مفتوح 24/24",
  },
};

const contactEmail = "riadbenaarab@gmail.com";
const contactPhone = "+212 77354341";

function Contact() {
  const { language } = useLanguage();
  const t = copy[language];
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Message site web - ${formData.name || "Client"}`);
    const body = encodeURIComponent(
      `Nom: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`,
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <Navbar />

      <section className="min-h-screen bg-white pb-20 pt-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-16 text-center">
            <h1 className="mb-4 text-5xl font-serif text-[#d6b27a]">{t.title}</h1>
            <p className="text-[#2f2a22]">{t.subtitle}</p>
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            <div className="rounded-2xl border border-[#d6b27a] bg-white p-8 shadow-lg">
              <h2 className="mb-6 text-2xl font-serif text-[#d6b27a]">{t.sendMessage}</h2>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="mb-2 block text-[#2f2a22]">{t.name}</label>
                  <input
                    name="name"
                    type="text"
                    placeholder={t.namePh}
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#d6b27a] bg-white p-3 text-[#2f2a22] placeholder:text-[#ab9a7d] focus:outline-none focus:ring-2 focus:ring-[#d6b27a]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[#2f2a22]">{t.email}</label>
                  <input
                    name="email"
                    type="email"
                    placeholder={t.emailPh}
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#d6b27a] bg-white p-3 text-[#2f2a22] placeholder:text-[#ab9a7d] focus:outline-none focus:ring-2 focus:ring-[#d6b27a]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[#2f2a22]">{t.message}</label>
                  <textarea
                    name="message"
                    rows="5"
                    placeholder={t.messagePh}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-[#d6b27a] bg-white p-3 text-[#2f2a22] placeholder:text-[#ab9a7d] focus:outline-none focus:ring-2 focus:ring-[#d6b27a]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#d6b27a] py-3 font-semibold text-[#2f2a22] transition hover:bg-[#c7a066]"
                >
                  {t.send}
                </button>
              </form>
            </div>

            <div className="flex flex-col justify-center space-y-6">
              <div>
                <h3 className="mb-2 text-2xl font-serif text-[#d6b27a]">{t.address}</h3>
                <p className="text-[#2f2a22]">{t.location}</p>
              </div>

              <div>
                <h3 className="mb-2 text-2xl font-serif text-[#d6b27a]">{t.phone}</h3>
                <p className="text-[#2f2a22]">{contactPhone}</p>
              </div>

              <div>
                <h3 className="mb-2 text-2xl font-serif text-[#d6b27a]">Email</h3>
                <p className="text-[#2f2a22]">{contactEmail}</p>
              </div>

              <div>
                <h3 className="mb-2 text-2xl font-serif text-[#d6b27a]">{t.hours}</h3>
                <p className="text-[#2f2a22]">{t.open}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;
