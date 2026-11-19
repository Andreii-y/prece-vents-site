import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";
import { allSponsors } from "@/components/sections/fifth-edition/Sponsors";
import { galleryImages } from "@/components/sections/fifth-edition/EventsGallery";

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
            The 5th Edition 2027
          </h2>
          <p className="mt-4 text-white/80 leading-7">
            Planning is underway. Register your interest now to be among the
            first to hear when 2027 registration officially opens.{" "}
            <strong className="font-bold text-white">
              Stay tuned for Early Bird updates as we gear up for the 5th
              Edition 2027!
            </strong>
          </p>
          <Button
            asChild
            variant="outline"
            className="mt-8 border-white text-white hover:bg-white hover:text-[#3D7A8C]"
          >
            <Link
              href="/pre-register-2027"
              onClick={() =>
                trackEvent("preregistration_cta_clicked", {
                  edition: 2027,
                  location: "homepage_teaser",
                })
              }
            >
              Pre-Registration for the 5th Edition 2027
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

export function PreviousSponsorsTeaser() {
  const sponsorsList = allSponsors ? allSponsors.slice(0, 8) : [];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="h-1 w-[120px] bg-[#002b49] mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
            Previous Sponsors
          </h2>
          <p className="mt-4 text-muted-foreground leading-7">
            Meet the organizations that have supported the Philippine renewable
            energy community and helped make this platform possible.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 max-w-5xl mx-auto">
          {sponsorsList.map((sponsor, idx) => (
            <div
              key={sponsor.logoUrl || idx}
              className="bg-white border border-border/60 rounded-xl flex items-center justify-center p-3 h-20 w-28 sm:h-24 sm:w-36"
              title={sponsor.name}
            >
              <img
                src={sponsor.logoUrl}
                alt={sponsor.name}
                width="144"
                height="96"
                loading="lazy"
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline">
            <Link
              href="/previous-sponsors"
              onClick={() =>
                trackEvent("content_link_clicked", {
                  destination: "previous_sponsors",
                  location: "homepage_teaser",
                })
              }
            >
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
  const galleryList = galleryImages ? galleryImages.slice(0, 4) : [];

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
          {galleryList.map((image, idx) => (
            <div
              key={image.url || idx}
              className="aspect-[4/3] rounded-xl overflow-hidden border border-border bg-white shadow-sm"
            >
              <img
                src={image.url}
                srcSet={image.srcSet}
                sizes="(min-width: 768px) 238px, calc(50vw - 24px)"
                alt={image.alt}
                width="960"
                height="720"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline">
            <Link
              href="/events-gallery"
              onClick={() =>
                trackEvent("content_link_clicked", {
                  destination: "events_gallery",
                  location: "homepage_teaser",
                })
              }
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
