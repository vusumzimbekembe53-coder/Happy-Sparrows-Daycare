import React from "react";
import {
  MessageCircle,
  Phone,
  Clock,
  MapPin,
  Sun,
  ShieldCheck,
  BookOpen,
  Heart,
  Navigation,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function App() {
  const phoneDisplay = "071 486 3306";
  const telHref = "tel:+27714863306";
  const whatsappMessage = encodeURIComponent(
    "Hello Happy Sparrows Daycare Center! I would like to enquire about enrolment and booking a viewing."
  );
  const whatsappHref = `https://wa.me/27714863306?text=${whatsappMessage}`;
  const mapsHref =
    "https://www.google.com/maps/search/?api=1&query=Happy+Sparrows+Daycare+Center+7257+Intendele+Cres+Windmill+Park+Boksburg+1459";

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-slate-900 shadow-sm shrink-0 animate-float-slow">
              <Sun className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-base sm:text-lg text-slate-900 block">
                Happy Sparrows
              </span>
              <span className="text-xs text-slate-500 block">
                Daycare Center • Windmill Park
              </span>
            </div>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 hover:scale-105 active:scale-95 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-200 shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Enquire on</span> WhatsApp
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-amber-50/70 via-sky-50/40 to-white pt-14 pb-20 px-4 sm:px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center">
          <span className="animate-fade-up inline-flex items-center gap-1.5 bg-amber-100 text-amber-800 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Enrolments Open • Windmill Park Ext 16, Boksburg
          </span>

          <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            A Safe, Bright Start for Your Little One in{" "}
            <span className="text-sky-600">Windmill Park</span>
          </h1>

          <p className="animate-fade-up-delay-2 mt-5 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Open from <strong>06:00 to 18:00 Monday to Friday</strong>—giving
            working parents peace of mind and children a happy, nurturing space
            to play, learn, and grow every day.
          </p>

          <div className="animate-fade-up-delay-3 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 hover:-translate-y-0.5 active:translate-y-0 text-white font-semibold px-7 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>

            <a
              href={telHref}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 hover:-translate-y-0.5 active:translate-y-0 text-slate-800 font-semibold px-7 py-3.5 rounded-full border border-slate-200 shadow-sm hover:shadow transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-sky-600" />
              Call {phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* Why Parents Choose Us */}
      <section className="py-14 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Why Parents Choose Happy Sparrows
          </h2>
          <p className="mt-2 text-slate-600">
            Reliable full-day care and a joyful early learning routine right in
            your neighbourhood.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="group p-6 rounded-2xl border border-slate-100 bg-sky-50/50 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Clock className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">
              Early Hours for Working Parents
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Drop off as early as 06:00 and pick up by 18:00, Monday to
              Friday—built around real work schedules.
            </p>
          </div>

          <div className="group p-6 rounded-2xl border border-slate-100 bg-amber-50/60 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">
              Bright, Play-Ready Classrooms
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Colourful learning corners, a dedicated library space, creative
              tables, and safe indoor play mats.
            </p>
          </div>

          <div className="group p-6 rounded-2xl border border-slate-100 bg-rose-50/40 hover:-translate-y-1.5 hover:shadow-md transition-all duration-300">
            <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg text-slate-900">
              Caring Early Development
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Warm, patient guidance and age-appropriate activities that build
              confidence, social skills, and school readiness.
            </p>
          </div>
        </div>
      </section>

      {/* Classroom Highlights */}
      <section className="py-14 px-4 sm:px-6 bg-slate-50/80 border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Inside Our Learning Spaces
            </h2>
            <p className="mt-2 text-slate-600">
              Designed to keep little minds curious, active, and comfortable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Indoor Play Area",
                desc: "Soft play mats, building blocks, and supervised free play.",
                points: ["Safe, cushioned floor space", "Age-friendly toys"],
                accent: "bg-sky-600",
              },
              {
                title: "Creative Table Time",
                desc: "Colouring, drawing, and hands-on early learning activities.",
                points: ["Fine motor development", "Small group focus"],
                accent: "bg-amber-500",
              },
              {
                title: "Reading & Library Corner",
                desc: "A bright, welcoming space for stories and early language.",
                points: ["Daily storytime", "Early vocabulary growth"],
                accent: "bg-green-600",
              },
            ].map((space) => (
              <div
                key={space.title}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:-translate-y-1.5 hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col"
              >
                <div className={`h-2 ${space.accent}`} />
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg text-slate-900">
                    {space.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">{space.desc}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600">
                    {space.points.map((point) => (
                      <li key={point} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            * Sample preview layout — your best classroom photos can be added here.
          </p>
        </div>
      </section>

      {/* Operating Hours & Location */}
      <section id="hours" className="py-16 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Hours Card */}
          <div className="p-8 rounded-2xl border border-slate-200 bg-white hover:shadow-md transition-shadow duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-sky-600 font-semibold text-xs uppercase tracking-wider mb-2">
                <Clock className="w-4 h-4" />
                Operating Hours
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                When We Are Open
              </h2>

              <div className="space-y-2 text-sm sm:text-base">
                {[
                  ["Monday", "06:00 – 18:00"],
                  ["Tuesday", "06:00 – 18:00"],
                  ["Wednesday", "06:00 – 18:00"],
                  ["Thursday", "06:00 – 18:00"],
                  ["Friday", "06:00 – 18:00"],
                  ["Saturday", "Closed"],
                  ["Sunday", "Closed"],
                ].map(([day, time]) => (
                  <div
                    key={day}
                    className="flex justify-between py-2 px-2 rounded-lg hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-b-0"
                  >
                    <span className="font-medium text-slate-700">{day}</span>
                    <span
                      className={
                        time === "Closed"
                          ? "text-slate-400"
                          : "text-slate-900 font-semibold"
                      }
                    >
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
              <span>Book a viewing during weekday hours via WhatsApp or phone.</span>
            </div>
          </div>

          {/* Location & Contact Card */}
          <div className="p-8 rounded-2xl bg-slate-900 text-white hover:shadow-lg transition-shadow duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs uppercase tracking-wider mb-2">
                <MapPin className="w-4 h-4" />
                Find Us
              </div>
              <h2 className="text-2xl font-bold mb-4">
                Visit Happy Sparrows Daycare Center
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                7257 Intendele Crescent, Ext 16
                <br />
                Windmill Park, Boksburg, 1459
                <br />
                Gauteng, South Africa
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <a
                  href={telHref}
                  className="flex items-center gap-2.5 text-slate-200 hover:text-white transition"
                >
                  <Phone className="w-4 h-4 text-amber-400" />
                  <span>{phoneDisplay}</span>
                </a>
                <p className="text-xs text-slate-400">
                  Google Plus Code: P66X+PJ Boksburg
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 hover:-translate-y-0.5 active:translate-y-0 text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-200"
              >
                <MessageCircle className="w-5 h-5" />
                Book a Viewing on WhatsApp
              </a>

              <a
                href={mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 hover:-translate-y-0.5 active:translate-y-0 text-slate-100 font-semibold px-6 py-3 rounded-xl border border-slate-700 transition-all duration-200 text-sm"
              >
                <Navigation className="w-4 h-4 text-amber-400" />
                Get Directions on Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-8 px-4 text-center text-sm text-slate-500">
        <p>© 2026 Happy Sparrows Daycare Center • Windmill Park, Boksburg.</p>
        <p className="mt-1 text-xs text-slate-400">
          Sample homepage preview designed for mobile & desktop.
        </p>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 bg-green-600 hover:bg-green-700 hover:scale-110 active:scale-95 text-white p-4 rounded-full transition-all duration-200 flex items-center justify-center animate-gentle-pulse"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}