import { motion } from "framer-motion";
const galleryAssets = import.meta.glob<string>(
  "@assets/generated_images/gallery/*-{480,960}.webp",
  { eager: true, query: "?url", import: "default" },
);

interface GalleryImage {
  url: string;
  srcSet: string;
  credit?: string;
}

const galleryImageNumbers = [
  1, 2, 3, 4, 6, 7, 9, 10, 11, 12, 13, 14, 15, 16, 18, 19, 22, 23, 24,
  25, 26, 27, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43,
  44, 45, 46, 47, 48, 49, 50,
];

function getGalleryAsset(filename: string) {
  const entry = Object.entries(galleryAssets).find(([path]) =>
    path.endsWith(`/${filename}`),
  );

  if (!entry) {
    throw new Error(`Missing optimized gallery image: ${filename}`);
  }

  return entry[1];
}

export const galleryImages: GalleryImage[] = galleryImageNumbers.map((number) => {
  const small = getGalleryAsset(`gall${number}-480.webp`);
  const large = getGalleryAsset(`gall${number}-960.webp`);

  return {
    url: large,
    srcSet: `${small} 480w, ${large} 960w`,
  };
});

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
              key={img.url}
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
                  alt={`Past event photo ${idx + 1}`}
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