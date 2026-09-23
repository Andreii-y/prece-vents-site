import { motion } from "framer-motion";

export function MessageSenator() {
  return (
    <section id="message-senator" className="py-16 bg-[#2B4379] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header Title & Logo Accent */}
        <div className="text-center mb-10 flex flex-col items-center">
          <img
            src="/generated_images/winlogo.png"
            alt=""
            width="120"
            height="120"
            loading="lazy"
            decoding="async"
            className="w-20 h-20 object-contain mb-3"
          />
          <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-white/80 mb-1">
            A Message from the Office of the Senator
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
            Win Gatchalian
          </h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center max-w-5xl mx-auto"
        >
          <div className="rounded-sm overflow-hidden shadow-2xl w-full sm:w-2/3 md:w-1/2">
            <img
              src="/generated_images/Win-Gatchalian.png"
              alt="Senator Win Gatchalian"
              width="1020"
              height="1320"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}