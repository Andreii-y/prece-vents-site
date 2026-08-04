import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2, Images } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const images = [
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-01.jpg",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-02.jpg",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-03.jpg",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-04.png",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-05.png",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-06.png",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-07.png",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-08.png",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-09.png",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
  {
    src: "https://e-vents.ph/wp-content/uploads/2025/05/2022-Philippine-Renewable-Energy-Virtual-Conference-10.png",
    alt: "Philippine Renewable Energy Conference — Past Event Highlights",
  },
];

function GalleryGrid({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {images.map((image, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: idx * 0.05, duration: 0.35 }}
          className="relative aspect-video group cursor-pointer overflow-hidden rounded-xl bg-white/5"
          onClick={() => onOpen(idx)}
        >
          <img
            src={image.src}
            alt={image.alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-dark-teal/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-gold/90 text-dark-teal flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300">
              <Maximize2 className="w-5 h-5" />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function Gallery() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = () => {
    setSelectedIndex(null);
  };

  const goToPrevious = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev! - 1));
    }
  };

  const goToNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedIndex !== null) {
      setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev! + 1));
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goToPrevious();
      if (e.key === 'ArrowRight') goToNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  return (
    <section id="gallery" className="py-24 bg-dark-teal relative text-white">
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'103.92304845413263\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 103.92304845413263L0 86.60254037844386L0 51.96152422706631L30 34.64101615137755L60 51.96152422706631L60 86.60254037844386Z\' fill=\'none\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3Cpath d=\'M30 51.96152422706631L0 34.64101615137755L0 0L30 -17.32050807568877L60 0L60 34.64101615137755Z\' fill=\'none\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3C/svg%3E')]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col items-center text-center gap-6">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Past Events Gallery</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              A look back at the moments that shaped the renewable energy discourse in Southeast Asia.
            </p>
          </div>

          <Button
            data-testid="button-view-past-events"
            onClick={() => setDialogOpen(true)}
            className="mt-2 bg-gold hover:bg-gold/90 text-[#1A1A1A] font-bold px-8 py-6 text-base rounded-xl shadow-lg"
          >
            <Images className="w-5 h-5 mr-2" />
            View Past Events
          </Button>
        </div>
      </div>

      {/* Gallery Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-6xl w-full max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">Past Events Gallery</DialogTitle>
          </DialogHeader>
          <GalleryGrid onOpen={openLightbox} />
        </DialogContent>
      </Dialog>

      {/* Lightbox — rendered outside the Dialog to sit above it */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors p-2 z-[201]"
              onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            >
              <X className="w-8 h-8" />
            </button>

            <button
              className="absolute left-4 md:left-10 text-white/50 hover:text-white transition-colors p-4 z-[201] bg-black/20 rounded-full hover:bg-black/40"
              onClick={goToPrevious}
            >
              <ChevronLeft className="w-8 h-8 md:w-12 md:h-12" />
            </button>

            <button
              className="absolute right-4 md:right-10 text-white/50 hover:text-white transition-colors p-4 z-[201] bg-black/20 rounded-full hover:bg-black/40"
              onClick={goToNext}
            >
              <ChevronRight className="w-8 h-8 md:w-12 md:h-12" />
            </button>

            <div
              className="relative max-w-7xl max-h-[85vh] w-full px-4 md:px-16"
              onClick={(e) => e.stopPropagation()}
            >
              <motion.img
                key={selectedIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                src={images[selectedIndex].src}
                alt={images[selectedIndex].alt}
                className="w-full h-full max-h-[80vh] object-contain mx-auto rounded-lg shadow-2xl"
              />
              <div className="absolute bottom-[-40px] left-0 right-0 text-center text-white/70">
                {selectedIndex + 1} / {images.length}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
