import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { allSponsors } from "@/components/sections/Sponsors";
import { galleryImages } from "@/components/sections/EventsGallery";

export function RegistrationTeaser() {
  return (
    <section id="register" className="py-20 bg-[#002b49] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto rounded-2xl border border-white/15 bg-white/5 px-6 py-10 text-center shadow-xl md:px-12"
        >
          <h2 className="text-3xl md:text-4xl font-display font-bold">
            Join the 4th Philippine Renewable Energy Conference
          </h2>
          <p className="mt-4 text-white/75 leading-7">
            Reserve your place for two days of high-level discussions,
            technology showcases, and conversations that move the energy
            transition forward.
          </p>
          <Button
            asChild
            className="mt-8 bg-gold hover:bg-gold/90 hover:text-black text-black font-bold"
          >
            <Link href="/register">
              Register Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export function PreRegistrationTeaser() {
  return (
    <section className="py-20 bg-[#3D7A8C] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Looking ahead
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-display font-bold">
            Be Part of the 5th Conference in 2027
          </h2>
          <p className="mt-4 text-white/80 leading-7">
            Planning is underway. Register your interest now to be among the
            first to hear when 2027 registration officially opens.
          </p>
          <Button
            asChild
            variant="outline"
            className="mt-8 border-white text-white hover:bg-white hover:text-[#3D7A8C]"
          >
            <Link href="/pre-register-2027">
              Pre-Register for 2027
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export function PreviousSponsorsTeaser() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="h-1 w-[120px] bg-[#002b49] mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
            Previous Sponsors
          </h2>
          <p className="mt-4 text-muted-foreground leading-7">
            Meet the organizations that have supported the Philippine
            renewable energy community and helped make this platform possible.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-5xl mx-auto">
          {allSponsors.slice(0, 8).map((sponsor) => (
            <div
              key={sponsor.logoUrl}
              className="bg-white border border-border/60 rounded-xl flex items-center justify-center p-3 h-20 w-28 sm:h-24 sm:w-36"
              title={sponsor.name}
            >
              <img
                src={sponsor.logoUrl}
                alt={sponsor.name}
                loading="lazy"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline">
            <Link href="/previous-sponsors">
              View All Previous Sponsors
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function EventsGalleryTeaser() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="h-1 w-[120px] bg-[#002b49] mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
            Event Gallery
          </h2>
          <p className="mt-4 text-muted-foreground leading-7">
            Take a look back at the people, conversations, and moments from
            previous editions of the conference.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {galleryImages.slice(0, 4).map((image, index) => (
            <div
              key={image.url}
              className="aspect-[4/3] rounded-xl overflow-hidden border border-border bg-white shadow-sm"
            >
              <img
                src={image.url}
                alt={`Past event preview ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline">
            <Link href="/events-gallery">
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}