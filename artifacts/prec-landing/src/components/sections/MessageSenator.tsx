import { motion } from "framer-motion";
import senatorPhoto from "../../../../../attached_assets/generated_images/Win-Gatchalian.png";
import winLogo from "../../../../../attached_assets/generated_images/winlogo.png";

export function MessageSenator() {
  return (
    <section id="message-senator" className="py-16 bg-[#2B4379] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        {/* Header Title & Logo Accent */}
        <div className="text-center mb-10 flex flex-col items-center">
          <img src={winLogo} alt="" className="w-20 h-20 object-contain mb-3" />
          <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-white/80 mb-1">
            A Message from the Office of the Senator
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
            Win Gatchalian
          </h2>
        </div>

        {/* Photo + Placeholder Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 gap-3 sm:gap-6 items-stretch max-w-10xl mx-auto"
        >
          <div className="rounded-sm overflow-hidden shadow-2xl">
            <img
              src={senatorPhoto}
              alt="Senator Win Gatchalian"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="bg-white text-slate-800 rounded-sm shadow-2xl flex flex-col items-center justify-center text-center p-3 sm:p-8">
            <p className="text-[9px] sm:text-xs uppercase tracking-widest text-gold font-bold mb-1 sm:mb-3">
              Placeholder
            </p>
            <p className="text-[10px] sm:text-sm text-slate-600 leading-relaxed">
              Official message pending, to be added once received from the
              Office of Sen. Win Gatchalian for the 4th Philippine Renewable
              Energy Conference & Exhibition 2026.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
