import { motion } from "framer-motion";

interface GalleryImage {
  url: string;
  credit?: string;
}

const galleryImages: GalleryImage[] = [
  {
    url: "https://e-vents.ph/wp-content/uploads/2025/05/Vapecon-Awards-Night-2023-02.jpg",
  },
  {
    url: "https://e-vents.ph/wp-content/uploads/2025/05/Vapecon-Awards-Night-2023-11-1200x800.jpg",
  },
  {
    url: "https://e-vents.ph/wp-content/uploads/2025/05/Vapecon-Awards-Night-2023-05.jpg",
  },
  {
    url: "https://e-vents.ph/wp-content/uploads/2025/05/Mivex-2023-03-1200x800.jpg",
  },
  {
    url: "https://e-vents.ph/wp-content/uploads/2025/05/Mivex-2023-09.jpg",
  },
  {
    url: "https://e-vents.ph/wp-content/uploads/2025/05/Mivex-2023-08.jpg",
  },
];

export function PastEventsGallery() {
  return (
    <section id="past-events-gallery" className="py-24 bg-muted/30 relative">
      <div className="container mx-auto px-4 md:px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4"
          >
            Past Events Gallery
          </motion.h2>
        </div>

        {/* Flat photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {galleryImages.map((img, idx) => (
            <motion.figure
              key={img.url}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.08 }}
              className="rounded-2xl overflow-hidden border border-border bg-white shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={img.url}
                  alt={`Past event photo ${idx + 1}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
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
