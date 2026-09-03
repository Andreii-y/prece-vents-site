import { useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import Logo from "@assets/generated_images/e-vents logo (no bg).png";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [location, navigate] = useLocation();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const isHomePage = location.split("?")[0] === "/";
  const isSolid = isScrolled || !isHomePage;

  const scrollTo = (id: string) => {
    const isHome = location.split("?")[0] === "/";
    if (!isHome) {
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
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => {
            if (location.split("?")[0] === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              navigate("/");
            }
          }}
          aria-label="Back to top"
          className="flex items-center gap-3 cursor-pointer bg-transparent border-none p-0"
        >
          <img
            src={Logo}
            alt="e-vents logo"
            className="w-8 h-8 object-contain brightness-0 invert"
          />
          <span className="font-display font-bold text-xl tracking-tight text-white">
            e-vents
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {anchorNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium text-white/90 hover:text-white transition-colors tracking-wide"
            >
              {item.label}
            </button>
          ))}
          <Link
            href="/previous-sponsors"
            className="text-sm font-medium text-white/90 hover:text-white transition-colors tracking-wide"
          >
            Sponsors
          </Link>
          <Link
            href="/events-gallery"
            className="text-sm font-medium text-white/90 hover:text-white transition-colors tracking-wide"
          >
            Event Gallery
          </Link>
        </nav>

        <Link
          href="/pre-register-2027"
          className="hidden lg:inline-flex items-center rounded-full border border-gold/60 bg-gold/10 px-3 py-1.5 text-xs font-semibold tracking-wide text-gold transition-colors hover:bg-gold hover:text-black"
        >
          5th Conf &apos;27 →
        </Link>

        {/* Register Button */}
        <Button
          onClick={() => navigate("/register")}
          className="bg-gold hover:bg-gold/90 hover:text-black text-black font-bold border-none shadow-[0_0_15px_rgba(245,185,66,0.3)] hover:shadow-[0_0_20px_rgba(245,185,66,0.5)]"
        >
          JOIN NOW!
        </Button>
      </div>
    </motion.header>
  );
}
