import { motion } from "framer-motion";

export function MessageSenator() {
  return (
    <section id="message-senator" className="py-16 bg-[#2B4379] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        {/* Header Title & Seal Accent */}
        <div className="text-center mb-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-red-600 border-2 border-white flex items-center justify-center font-bold text-white text-xs mb-3 shadow-md">
            WIN
          </div>
          <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-white/80 mb-1">
            A MESSAGE FROM THE OFFICE OF THE SENATOR
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
            WIN GATCHALIAN
          </h2>
        </div>

        {/* Centered Document Banner Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-white text-slate-800 rounded-sm shadow-2xl overflow-hidden border-t-8 border-red-600 max-w-2xl mx-auto relative"
        >
          {/* Document Content */}
          <div className="p-8 md:p-12 pb-24 relative z-10">
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-widest text-blue-900 font-semibold mb-1">
                MESSAGE FROM THE
              </p>
              <h3 className="text-base md:text-lg font-bold text-blue-900 tracking-wider uppercase border-b-2 border-blue-900 inline-block pb-1">
                OFFICE OF SENATOR WIN GATCHALIAN
              </h3>
            </div>

            <div className="space-y-4 text-xs md:text-sm leading-relaxed text-gray-700 text-justify">
              <p>
                Warmest greetings to <strong>E-vents</strong>, to the industry
                leaders from both the public and private sectors, and to all
                participants of the{" "}
                <strong>4th Philippine Renewable Energy Conference 2026</strong>
                !
              </p>
              <p>
                This gathering serves as a vital platform for shaping our
                nation's clean energy future—discussing policy directions,
                embracing innovations, and attracting investments that will
                accelerate our transition to renewable energy.
              </p>
              <p>
                As your ally in the Senate, this representation has filed key
                legislation to establish a strong framework for clean energy
                adoption, targeting net zero emissions by 2050.
              </p>
              <p>
                May this conference inspire concrete actions and meaningful
                collaborations that will redefine our energy landscape.
              </p>
            </div>

            {/* Signature Area */}
            <div className="mt-8 font-serif">
              <p className="font-bold text-sm text-blue-950">
                Senator Win Gatchalian
              </p>
            </div>
          </div>

          {/* Senator Portrait Overlay at Bottom Right */}
          <div className="absolute bottom-0 right-0 w-48 md:w-64 h-64 md:h-80 pointer-events-none z-20">
            <img
              src="/path-to-gatchalian-portrait.png" // Replace with transparent cutout png
              alt="Senator Win Gatchalian"
              className="w-full h-full object-contain object-bottom"
            />
          </div>

          {/* Footer Bar */}
          <div className="bg-[#1D3261] py-2 text-center text-[10px] text-white font-medium tracking-wider relative z-30">
            www.WinGatchalian.com
          </div>
        </motion.div>
      </div>
    </section>
  );
}
