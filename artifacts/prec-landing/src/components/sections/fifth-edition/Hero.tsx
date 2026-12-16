import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

// Static public paths for Hero assets
const heroBg768Avif = "/generated_images/hero-bg-2-768.avif";
const heroBg1440Avif = "/generated_images/hero-bg-2-1440.avif";
const heroBg1920Avif = "/generated_images/hero-bg-2-1920.avif";
const heroBg768Webp = "/generated_images/hero-bg-2-768.webp";
const heroBg1440Webp = "/generated_images/hero-bg-2-1440.webp";
const heroBg1920Webp = "/generated_images/hero-bg-2-1920.webp";

export function Hero() {
  const [, navigate] = useLocation();

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-5 overflow-hidden bg-dark-teal/05">
      {/* 5th Edition 2027 corner badge */}
      <motion.button
        type="button"
        onClick={() => {
          trackEvent("registration_cta_clicked", {
            edition: 2027,
            location: "floating_badge",
          });
          navigate("/register");
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="fixed bottom-6 right-4 md:bottom-8 md:right-8 z-40 inline-flex items-center gap-2 rounded-full border-2 border-gold bg-gold px-10 py-4.5 text-base sm:text-lg font-bold text-black shadow-lg transition-colors hover:bg-gold/90"
      >
        Register for the 5th Edition 2027 →
      </motion.button>

      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source
            type="image/avif"
            srcSet={`${heroBg768Avif} 768w, ${heroBg1440Avif} 1440w, ${heroBg1920Avif} 1920w`}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={`${heroBg768Webp} 768w, ${heroBg1440Webp} 1440w, ${heroBg1920Webp} 1920w`}
            sizes="100vw"
          />
          <img
            src={heroBg1440Webp}
            srcSet={`${heroBg768Webp} 768w, ${heroBg1440Webp} 1440w, ${heroBg1920Webp} 1920w`}
            sizes="100vw"
            alt=""
            width="1556"
            height="1011"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-bottom opacity-30 mix-blend-overlay"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-teal/80 via-dark-teal/60 to-dark-teal/95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'103.92304845413263\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 103.92304845413263L0 86.60254037844386L0 51.96152422706631L30 34.64101615137755L60 51.96152422706631L60 86.60254037844386Z\' fill=\'none\' stroke=\'rgba(255,255,255,0.03)\' stroke-width=\'1\'/%3E%3Cpath d=\'M30 51.96152422706631L0 34.64101615137755L0 0L30 -17.32050807568877L60 0L60 34.64101615137755Z\' fill=\'none\' stroke=\'rgba(255,255,255,0.03)\' stroke-width=\'1\'/%3E%3C/svg%3E')] opacity-30 pointer-events-none" />
      </div>

      <div className="container relative z-10 px-4 md:px-6 py-12 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight md:leading-tight lg:leading-tight mb-8"
          >
            The 5th Philippine <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-sky-blue">
              Renewable Energy
            </span>{" "}
            <br className="hidden md:block" />
            Conference & Exhibition 2027
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12 text-white/90"
          >
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-gold" />
              <span className="font-medium text-white">August 2027</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-gold" />
              <span className="font-medium text-white">
                Manila, Philippines
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => {
                trackEvent("registration_cta_clicked", {
                  edition: 2027,
                  location: "hero",
                });
                navigate("/register");
              }}
              className="w-full sm:w-auto bg-gold hover:bg-gold/90 hover:text-black text-black font-bold h-14 px-8 text-lg"
            >
              JOIN NOW!
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => {
                trackEvent("content_link_clicked", {
                  destination: "speakers",
                  location: "hero",
                });
                scrollTo("speakers");
              }}
              className="w-full sm:w-auto bg-white/5 border-white/80 text-white hover:bg-teal hover:text-gold h-14 px-8 text-lg group"
            >
              Learn More
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Decorative Bottom Edge */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
}
