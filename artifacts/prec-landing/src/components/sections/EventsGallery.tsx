import { motion } from "framer-motion";

const galleryAssets = import.meta.glob<string>(
  "@assets/generated_images/gallery/*-{480,960}.webp",
  { eager: true, query: "?url", import: "default" },
);

interface GalleryImage {
  url: string;
  srcSet: string;
  alt: string;
  credit?: string;
}

const galleryImageDetails = [
  {
    number: 1,
    alt: "Renewable energy experts speaking during a conference panel discussion",
  },
  {
    number: 2,
    alt: "Conference organizers and participants posing together on stage",
  },
  {
    number: 3,
    alt: "Attendees speaking with a conference representative at a registration table",
  },
  {
    number: 4,
    alt: "Exhibitors posing at a renewable energy conference booth",
  },
  {
    number: 6,
    alt: "Conference delegates listening to a presentation from their tables",
  },
  {
    number: 7,
    alt: "Two renewable energy experts speaking during a panel session",
  },
  {
    number: 9,
    alt: "Conference attendee asking a question during a discussion session",
  },
  {
    number: 10,
    alt: "Renewable energy conference delegates networking between sessions",
  },
  {
    number: 11,
    alt: "Third Philippine Renewable Energy Conference stage backdrop",
  },
  {
    number: 12,
    alt: "Conference delegates standing together beside banquet tables",
  },
  { number: 13, alt: "Speaker delivering remarks from the conference lectern" },
  {
    number: 14,
    alt: "Energy industry speaker presenting electricity access data on stage",
  },
  {
    number: 15,
    alt: "Experts discussing renewable energy policy during a panel session",
  },
  {
    number: 16,
    alt: "Five renewable energy experts participating in a conference panel",
  },
  {
    number: 18,
    alt: "Audience watching a renewable energy panel in the conference hall",
  },
  {
    number: 19,
    alt: "Delegates visiting exhibitor booths in the conference foyer",
  },
  {
    number: 22,
    alt: "Renewable energy professionals speaking during a seated panel discussion",
  },
  {
    number: 23,
    alt: "Conference lectern prepared for the next renewable energy speaker",
  },
  {
    number: 24,
    alt: "Energy industry speaker addressing delegates from the lectern",
  },
  { number: 25, alt: "Delegate asking the panel a question from the audience" },
  { number: 26, alt: "Conference guests checking in at the registration desk" },
  {
    number: 27,
    alt: "Renewable energy delegates standing beside their conference tables",
  },
  {
    number: 29,
    alt: "Two conference delegates talking during a networking break",
  },
  {
    number: 30,
    alt: "Attendees speaking with a conference representative at a registration table",
  },
  { number: 31, alt: "Panelists discussing renewable energy topics on stage" },
  {
    number: 32,
    alt: "IEMOP representative presenting to renewable energy conference delegates",
  },
  { number: 33, alt: "Exhibitors discussing equipment at a trade show booth" },
  {
    number: 34,
    alt: "Renewable energy conference attendees posing for a group photograph",
  },
  {
    number: 35,
    alt: "Four delegates posing together during the renewable energy conference",
  },
  {
    number: 36,
    alt: "Two women recording an interview in front of the sponsor backdrop",
  },
  {
    number: 37,
    alt: "Conference speakers and organizers posing in front of the event backdrop",
  },
  {
    number: 38,
    alt: "Delegate speaking into a microphone during the audience question session",
  },
  {
    number: 39,
    alt: "Woman asking a question during a renewable energy conference session",
  },
  {
    number: 40,
    alt: "Five delegates posing in front of the renewable energy conference backdrop",
  },
  {
    number: 41,
    alt: "Four women posing in front of the renewable energy conference backdrop",
  },
  {
    number: 42,
    alt: "Energy market speaker giving a presentation from the lectern",
  },
  {
    number: 43,
    alt: "Renewable energy professionals talking during a networking break",
  },
  {
    number: 44,
    alt: "Four exhibitors posing together beside their conference display",
  },
  {
    number: 45,
    alt: "Conference delegates posing together in front of the sponsor backdrop",
  },
  {
    number: 46,
    alt: "Two renewable energy professionals talking beside the sponsor backdrop",
  },
  {
    number: 47,
    alt: "Crowd of delegates networking in the conference exhibition area",
  },
  {
    number: 48,
    alt: "Man and woman recording an interview in front of the sponsor backdrop",
  },
  {
    number: 49,
    alt: "Conference delegates in conversation beside an exhibitor table",
  },
  {
    number: 50,
    alt: "Energy market speaker presenting electricity pricing information",
  },
];

function getGalleryAsset(filenameDouble: string, filenameSingle: string) {
  const entry = Object.entries(galleryAssets).find(
    ([path]) =>
      path.endsWith(`/${filenameDouble}`) ||
      path.endsWith(`/${filenameSingle}`),
  );

  return entry ? entry[1] : "";
}

export const galleryImages: GalleryImage[] = galleryImageDetails.map(
  ({ number, alt }) => {
    // Checks both gall1-480.webp and gal1-480.webp to guarantee a match
    const small = getGalleryAsset(
      `gall${number}-480.webp`,
      `gal${number}-480.webp`,
    );
    const large = getGalleryAsset(
      `gall${number}-960.webp`,
      `gal${number}-960.webp`,
    );

    return {
      url: large,
      srcSet: `${small} 480w, ${large} 960w`,
      alt,
    };
  },
);

export function EventsGallery() {
  return (
    <section id="events-gallery" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            Event Gallery
          </motion.h2>
        </div>
        {/* Flat photo grid */}
        <div className="flex flex-wrap justify-center gap-6 max-w-7xl mx-auto">
          {galleryImages.map((img, idx) => (
            <motion.figure
              key={img.url || idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl overflow-hidden border border-border bg-white shadow-sm w-full sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={img.url}
                  srcSet={img.srcSet}
                  sizes="(min-width: 1024px) 304px, (min-width: 640px) calc(50vw - 36px), calc(100vw - 32px)"
                  alt={img.alt}
                  width="960"
                  height="720"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              {img.credit && (
                <figcaption className="px-4 py-2 text-xs text-muted-foreground">
                  {img.credit}
                </figcaption>
              )}
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
