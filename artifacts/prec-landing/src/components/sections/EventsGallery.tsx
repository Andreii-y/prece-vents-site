import { motion } from "framer-motion";
import gall1 from "@assets/generated_images/gallery/gall1.jpg";
import gall2 from "@assets/generated_images/gallery/gall2.jpg";
import gall3 from "@assets/generated_images/gallery/gall3.jpg";
import gall4 from "@assets/generated_images/gallery/gall4.jpg";
import gall5 from "@assets/generated_images/gallery/gall5.jpg";
import gall6 from "@assets/generated_images/gallery/gall6.jpg";
import gall7 from "@assets/generated_images/gallery/gall7.jpg";
import gall8 from "@assets/generated_images/gallery/gall8.jpg";
import gall9 from "@assets/generated_images/gallery/gall9.jpg";

interface GalleryImage {
  url: string;
  credit?: string;
}

const galleryImages: GalleryImage[] = [
  { url: gall1 },
  { url: gall2 },
  { url: gall3 },
  { url: gall4 },
  { url: gall5 },
  { url: gall6 },
  { url: gall7 },
  { url: gall8 },
  { url: gall9 },
];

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