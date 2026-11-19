import { Mail, Phone, MapPin, Linkedin, Facebook, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { trackEvent } from "@/lib/analytics";

export function Footer() {
  const [location, navigate] = useLocation();
  const isArchivedEdition = location.split("?")[0] === "/4th-edition";
  const isEditionPage = location.split("?")[0] === "/" || isArchivedEdition;
  const scrollTo = (id: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (!isEditionPage) {
      navigate(`/?scroll=${id}`);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      id="contact"
      className="bg-[#1A1A1A] text-white pt-20 pb-10 border-t-4 border-gold"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {/* Left: Branding */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <img
                src="/e-vents logo (no bg).png"
                alt="e-vents logo"
                width="32"
                height="32"
                loading="lazy"
                decoding="async"
                className="w-8 h-8 object-contain brightness-0 invert"
              />
              <div className="font-display font-bold text-xl tracking-tight">
                e-vents
              </div>
            </div>

            <p className="text-sm text-white/60 text-justify mb-6 max-w-sm">
              E-vents is the Philippines' leading and most trusted organizer of
              high-level renewable energy conferences and exhibitions.
              Recognized for its commitment to advancing the country's clean
              energy agenda and highly commended by the President of the
              Philippines, E-vents brings together government leaders,
              policymakers, global innovators, investors, utilities, independent
              power producers, technology providers, and major energy consumers
              on one influential platform to shape policy, accelerate
              investments, forge strategic partnerships, and drive the nation's
              transition toward a secure, sustainable, and resilient energy
              future.
            </p>

            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/company/e-vents-philippines?trk=feed_main-feed-card_feed-actor-name"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-[#1A1A1A] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="https://www.facebook.com/share/1D15oqJVrf/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold hover:text-[#1A1A1A] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Center: Quick Links */}
          <div className="md:px-8">
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">
              Quick Links
            </h4>

            <ul className="space-y-4 text-white/60">
              <li>
                <a
                  href={
                    isEditionPage
                      ? "#introduction"
                      : "/?scroll=introduction"
                  }
                  onClick={(e) => scrollTo("introduction", e)}
                  className="hover:text-gold transition-colors"
                >
                  About the Event
                </a>
              </li>

              <li>
                <a
                  href={
                    isEditionPage
                      ? "#speakers"
                      : "/?scroll=speakers"
                  }
                  onClick={(e) => scrollTo("speakers", e)}
                  className="hover:text-gold transition-colors"
                >
                  Featured Speakers
                </a>
              </li>

              <li>
                <Link
                  href="/previous-sponsors"
                  className="hover:text-gold transition-colors"
                >
                  Sponsors &amp; Partners
                </Link>
              </li>

              <li>
                <a
                  href={
                    isEditionPage
                      ? "#past-events"
                      : "/?scroll=past-events"
                  }
                  onClick={(e) => scrollTo("past-events", e)}
                  className="hover:text-gold transition-colors"
                >
                  Past Events
                </a>
              </li>

              {!isArchivedEdition && (
              <li>
                <Link
                  href="/register"
                  onClick={() =>
                    trackEvent("registration_cta_clicked", {
                      edition: 2026,
                      location: "footer",
                    })
                  }
                  className="hover:text-gold transition-colors text-gold"
                >
                  JOIN NOW!
                </Link>
              </li>
              )}
            </ul>
          </div>

          {/* Right: Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6 uppercase tracking-wider">
              Contact Us
            </h4>

            <div className="space-y-4 text-white/60">
              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/90 font-medium">Pau Buenaventura</p>
                  <p className="text-white/50 text-sm">Marketing Manager</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <User className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-white/90 font-medium">Jenny Dela Cruz</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <a
                  href="tel:+639681380318"
                  className="hover:text-white transition-colors"
                >
                  0968 138 0318
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <a
                  href="mailto:renewableenergyconference@e-vents.ph"
                  className="hover:text-white transition-colors"
                >
                  renewableenergyconference@e-vents.ph
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <a
                  href="mailto:marketing@e-vents.ph"
                  className="hover:text-white transition-colors"
                >
                  marketing@e-vents.ph
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <a
                  href="mailto:rj@e-vents.ph"
                  className="hover:text-white transition-colors"
                >
                  rj@e-vents.ph
                </a>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>Manila, Philippines</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/70">
          <p>&copy; Philippine Renewable Energy Conference.</p>

          <p>
            By{" "}
            <a
              href="https://e-vents.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:underline"
            >
              e-vents.ph
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
