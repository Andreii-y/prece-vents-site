import { motion } from "framer-motion";
import gall1 from "@assets/generated_images/gallery/gall1.jpg";
import gall2 from "@assets/generated_images/gallery/gall2.jpg";
import gall3 from "@assets/generated_images/gallery/gall3.jpg";
import gall4 from "@assets/generated_images/gallery/gall4.jpg";
import gall6 from "@assets/generated_images/gallery/gall6.jpg";
import gall7 from "@assets/generated_images/gallery/gall7.jpg";
import gall9 from "@assets/generated_images/gallery/gall9.jpg";
import gall10 from "@assets/generated_images/gallery/gall10.jpg";
import gall11 from "@assets/generated_images/gallery/gall11.jpg";
import gall12 from "@assets/generated_images/gallery/gall12.jpg";
import gall13 from "@assets/generated_images/gallery/gall13.jpg" ;
import gall14 from "@assets/generated_images/gallery/gall14.jpg" ;
import gall15 from "@assets/generated_images/gallery/gall15.jpg" ;
import gall16 from "@assets/generated_images/gallery/gall16.jpg" ;
import gall18 from "@assets/generated_images/gallery/gall18.png" ;
import gall19 from "@assets/generated_images/gallery/gall19.png" ;
import gall22 from "@assets/generated_images/gallery/gall22.png" ;
import gall23 from "@assets/generated_images/gallery/gall23.png" ;
import gall24 from "@assets/generated_images/gallery/gall24.png" ;
import gall25 from "@assets/generated_images/gallery/gall25.png" ;
import gall26 from "@assets/generated_images/gallery/gall26.png" ;
import gall27 from "@assets/generated_images/gallery/gall27.png" ;
import gall29 from "@assets/generated_images/gallery/gall29.jpg" ;
import gall30 from "@assets/generated_images/gallery/gall30.jpg" ;
import gall31 from "@assets/generated_images/gallery/gall31.jpg" ;
import gall32 from "@assets/generated_images/gallery/gall32.jpg" ; 
import gall33 from "@assets/generated_images/gallery/gall33.jpg" ;
import gall34 from "@assets/generated_images/gallery/gall34.jpg" ;
import gall35 from "@assets/generated_images/gallery/gall35.jpg" ;
import gall36 from "@assets/generated_images/gallery/gall36.jpg" ;
import gall37 from "@assets/generated_images/gallery/gall37.jpg" ;
import gall38 from "@assets/generated_images/gallery/gall38.jpg" ;
import gall39 from "@assets/generated_images/gallery/gall39.jpg" ;
import gall40 from "@assets/generated_images/gallery/gall40.jpg" ;
import gall41 from "@assets/generated_images/gallery/gall41.jpg" ;
import gall42 from "@assets/generated_images/gallery/gall42.jpg" ;
import gall43 from "@assets/generated_images/gallery/gall43.jpg" ;
import gall44 from "@assets/generated_images/gallery/gall44.jpg" ;
import gall45 from "@assets/generated_images/gallery/gall45.jpg" ;
import gall46 from "@assets/generated_images/gallery/gall46.jpg" ;
import gall47 from "@assets/generated_images/gallery/gall47.jpg" ;
import gall48 from "@assets/generated_images/gallery/gall48.jpg" ;
import gall49 from "@assets/generated_images/gallery/gall49.jpg" ;
import gall50 from "@assets/generated_images/gallery/gall50.jpg" ;

interface GalleryImage {
  url: string;
  credit?: string;
}

export const galleryImages: GalleryImage[] = [
  { url: gall1 },
  { url: gall2 },
  { url: gall3 },
  { url: gall4 },
  { url: gall6 },
  { url: gall7 },
  { url: gall9 },
  { url: gall10 },
  { url: gall11 },
  { url: gall12 },
  { url: gall13 },
  { url: gall14 },
  { url: gall15 },
  { url: gall16 },
  { url: gall18 }, // start crop
  { url: gall19 },
  { url: gall22 },
  { url: gall23 },  // end
  { url: gall24 }, 
  { url: gall25 },
  { url: gall26 },
  { url: gall27 },
  { url: gall29 },
  { url: gall30 },
  { url: gall31 },
  { url: gall32 },
  { url: gall33 },
  { url: gall34 },
  { url: gall35 },
  { url: gall36 },
  { url: gall37 },
  { url: gall38 },
  { url: gall39 },
  { url: gall40 },
  { url: gall41 },
  { url: gall42 },
  { url: gall43 },
  { url: gall44 },
  { url: gall45 },
  { url: gall46 },
  { url: gall47 },
  { url: gall48 },
  { url: gall49 },
  { url: gall50 },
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