import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location, navigate] = useLocation();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isHomePage = location.split("?")[0] === "/";
  const isArchivedEdition = location.split("?")[0] === "/4th-edition";
  const isEditionPage = isHomePage || isArchivedEdition;
  const isSolid = isScrolled || !isHomePage;

  const scrollTo = (id: string) => {
    if (!isEditionPage) {
      navigate(`/?scroll=${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  const anchorNavItems = [
    { label: "Event Details", id: "introduction" },
    { label: "Speakers", id: "speakers" },
    { label: "Past Events", id: "past-events" },
    { label: "Contact Us", id: "contact" },
  ];

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isSolid
          ? "bg-dark-teal/90 backdrop-blur-md border-b border-white/10 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-3 items-center">
        {/* Logo */}
        <button
          type="button"
          onClick={() => {
            if (isEditionPage) {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              navigate("/");
            }
          }}
          aria-label="Back to top"
          className="flex items-center gap-3 cursor-pointer bg-transparent border-none p-0 justify-self-start"
        >
          <img
            src="/e-vents logo (no bg).png"
            alt="e-vents logo"
            width="32"
            height="32"
            fetchPriority="high"
            decoding="async"
            className="w-8 h-8 object-contain brightness-0 invert"
          />
          <span className="font-display font-bold text-xl tracking-tight text-white">
            e-vents
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-5 justify-self-center whitespace-nowrap">
          <button
            onClick={() => scrollTo("introduction")}
            className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors tracking-wide"
          >
            Event Details
          </button>
          <button
            onClick={() => {
              trackEvent("content_link_clicked", {
                destination: "confirmed_sponsors",
                location: "navbar",
              });
              scrollTo("confirmed-sponsors");
            }}
            className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors tracking-wide"
          >
            Sponsors
          </button>
          {anchorNavItems.slice(1).map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors tracking-wide"
            >
              {item.label}
            </button>
          ))}
          {!isHomePage && (
            <Link
              href="/events-gallery"
              onClick={() =>
                trackEvent("content_link_clicked", {
                  destination: "events_gallery",
                  location: "navbar",
                })
              }
              className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors tracking-wide"
            >
              Event Gallery
            </Link>
          )}
        </nav>

        {!isArchivedEdition && (
        <div className="flex items-center gap-4 justify-self-end">
          {/* Register Button */}
          <Button
            onClick={() => {
              trackEvent("registration_cta_clicked", {
                edition: 2027,
                location: "navbar",
              });
              navigate("/register");
            }}
            className="bg-gold hover:bg-gold/90 hover:text-black text-black font-bold border-none shadow-[0_0_15px_rgba(245,185,66,0.3)] hover:shadow-[0_0_20px_rgba(245,185,66,0.5)]"
          >
            JOIN NOW!
          </Button>
        </div>
        )}
      </div>
    </motion.header>
  );
}
