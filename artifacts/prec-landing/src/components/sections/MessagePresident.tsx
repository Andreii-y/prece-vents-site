import { motion } from "framer-motion";
import presLetter from "@assets/generated_images/pres_message.png";
import pbbmPhoto from "@assets/generated_images/PBBM-Official-Photo-1.jpg";

export function MessagePresident() {
  return (
    <section id="message-president" className="py-16 bg-[#2B4379] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header Title */}
        <div className="text-center mb-10">
          <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-white/80 mb-1">
            A Message from the Office of the President
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
            Ferdinand R. Marcos Jr.
          </h2>
        </div>

        {/* Content Container (Letter + Official Photo Side-by-Side) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-3 sm:gap-6 items-stretch max-w-5xl mx-auto"
        >
          {/* Left: Letter image, clearly marked as a draft placeholder */}
          <div className="relative rounded-sm overflow-hidden shadow-2xl bg-white">
            <img
              src={presLetter}
              alt="Draft placeholder — official letter pending for the 4th Philippine Renewable Energy Conference & Exhibition 2026"
              className="w-full h-auto object-contain opacity-90"
            />
          </div>

          {/* Right: Official photo */}
          <div className="rounded-sm overflow-hidden shadow-2xl">
            <img
              src={pbbmPhoto}
              alt="Ferdinand R. Marcos Jr., President of the Philippines"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
/*
 * Duplicate component copy accidentally appended by an interrupted edit.
 * Kept inert temporarily so the valid implementation above remains unchanged.
import { motion } from "framer-motion";
import presLetter from "@assets/generated_images/pres_message.png";
import pbbmPhoto from "@assets/generated_images/PBBM-Official-Photo-1.jpg";

export function MessagePresident() {
  return (
    <section id="message-president" className="py-16 bg-[#2B4379] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header Title * /}
        <div className="text-center mb-10">
          <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-white/80 mb-1">
            A Message from the Office of the President
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
            Ferdinand R. Marcos Jr.
          </h2>
        </div>

        {/* Content Container (Letter + Official Photo Side-by-Side) * /}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-3 sm:gap-6 items-stretch max-w-5xl mx-auto"
        >
          {/* Left: Letter image, clearly marked as a draft placeholder * /}
          <div className="relative rounded-sm overflow-hidden shadow-2xl bg-white">
            <img
              src={presLetter}
              alt="Draft placeholder — official letter pending for the 4th Philippine Renewable Energy Conference & Exhibition 2026"
              className="w-full h-auto object-contain opacity-90"
            />
          </div>

          {/* Right: Official photo * /}
          <div className="rounded-sm overflow-hidden shadow-2xl">
            <img
              src={pbbmPhoto}
              alt="Ferdinand R. Marcos Jr., President of the Philippines"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
*/
