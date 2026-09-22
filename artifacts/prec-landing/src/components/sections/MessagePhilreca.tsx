import { motion } from "framer-motion";
/*import { Download } from "lucide-react"; // for button
import { Button } from "@/components/ui/button"; // for button */
import philrecaLetter from "@assets/generated_images/philreca-message-of-support.png";

const LETTER_PDF_URL = `${import.meta.env.BASE_URL}PHILRECA-Message-of-Support-PREC-2026.pdf`; // for button

export function MessagePhilreca() {
  return (
    <section id="message-philreca" className="py-16 bg-[#2B4379] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header Title */}
        <div className="text-center mb-10">
          <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-white/80 mb-1">
            A Message of Support from
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
            PHILRECA
          </h2>
          <p className="mt-3 text-sm md:text-base text-white/80">
            Philippine Rural Electric Cooperatives Association, Inc.
          </p>
        </div>

        {/* Letter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center max-w-5xl mx-auto"
        >
          <div className="block w-full sm:w-4/5 md:w-3/5 lg:w-1/2 rounded-sm overflow-hidden shadow-2xl bg-white">
            <img
              src={philrecaLetter}
              alt="Message of Support from the Philippine Rural Electric Cooperatives Association, Inc. (PHILRECA) for the 4th Philippine Renewable Energy Conference & Exhibition 2026, on 28-29 October 2026 at City of Dreams Manila, Manila, Philippines."
              width="822"
              height="1060"
              loading="lazy"
              decoding="async"
              className="w-full h-auto object-contain"
            />
          </div>

        </motion.div>
      </div>
    </section>
  );
}



/* PASTE BETWEEN A AND MOTION DIV IF WANT DONWLOAD BUTTON
<Button // start
  asChild
  className="mt-8 bg-gold hover:bg-gold/90 hover:text-black text-black font-bold"
>
  <a href={LETTER_PDF_URL} download>
    <Download className="h-4 w-4" />
    Download the letter (PDF)
  </a>
</Button>  // end
*/
//  artifacts/prec-landing/public/ = location ng philreca pdf