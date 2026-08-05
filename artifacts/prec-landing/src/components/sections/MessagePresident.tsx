import { motion } from "framer-motion";

export function MessagePresident() {
  return (
    <section id="message-president" className="py-16 bg-[#2B4379] text-white">
      <div className="container mx-auto px-4 md:px-6 max-w-6xl">
        {/* Header Title */}
        <div className="text-center mb-10">
          <p className="text-xs md:text-sm font-semibold tracking-widest uppercase text-white/80 mb-1">
            A MESSAGE FROM THE OFFICE OF THE PRESIDENT
          </p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold tracking-tight">
            FERDINAND R. MARCOS JR.
          </h2>
        </div>

        {/* Content Container (Letter + Official Photo Side-by-Side) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch max-w-5xl mx-auto"
        >
          {/* Left: Official Letter Image / Document Card */}
          <div className="bg-white text-slate-800 p-8 md:p-12 rounded-sm shadow-2xl flex flex-col justify-between min-h-[500px]">
            <div>
              {/* Header Seal Placeholder */}
              <div className="text-center mb-6">
                <div className="w-12 h-12 mx-auto rounded-full border-2 border-yellow-600 flex items-center justify-center text-[10px] font-bold text-yellow-700 mb-2">
                  SEAL
                </div>
                <p className="text-xs uppercase tracking-widest text-gray-500 font-serif">
                  MALACAÑAN PALACE<br />MANILA
                </p>
                <h3 className="text-sm font-bold tracking-widest uppercase mt-4 text-gray-800 font-serif">
                  MESSAGE
                </h3>
              </div>

              {/* Letter Text */}
              <div className="space-y-4 text-xs md:text-sm leading-relaxed text-gray-700 text-justify font-serif">
                <p>
                  The power sector is never just about energy generation: it encompasses the broader aspirations for empowerment, equity, and national progress...
                </p>
                <p>
                  I welcome this gathering... as a venue for our country's leading minds to come up with concrete frameworks that integrate policy with technology.
                </p>
                <p>
                  As we continue to build a <i>Bagong Pilipinas</i>, I call on you to recognize renewable energy as a cornerstone of our shared pursuit to secure long-term energy independence...
                </p>
              </div>
            </div>

            {/* Signature Area */}
            <div className="mt-8 text-right font-serif">
              <p className="font-bold text-sm text-gray-900">FERDINAND R. MARCOS JR.</p>
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">
                THE PRESIDENT OF THE PHILIPPINES
              </p>
            </div>
          </div>

          {/* Right: Official Portrait */}
          <div className="relative overflow-hidden rounded-sm shadow-2xl min-h-[500px] bg-slate-900">
            <img
              src="/path-to-marcos-portrait.jpg" // Replace with your image asset path
              alt="President Ferdinand R. Marcos Jr."
              className="w-full h-full object-cover object-top"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}