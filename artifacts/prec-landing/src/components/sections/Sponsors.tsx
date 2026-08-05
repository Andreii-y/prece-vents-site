import { motion } from "framer-motion";

const partners = [
  { name: "Philippine Energy Corp", symbol: "PEC" },
  { name: "Global Solar Holdings", symbol: "GSH" },
  { name: "GridTech Asia", symbol: "GTA" },
  { name: "AeroPower Systems", symbol: "APS" },
  { name: "EcoVentures Capital", symbol: "EVC" },
  { name: "GreenGrid Solutions", symbol: "GGS" },
  { name: "SunCatch Technologies", symbol: "SCT" },
  { name: "NextGen Wind", symbol: "NGW" },
  { name: "BioMass Philippines", symbol: "BMP" },
];

function LogoPlaceholder({ name, symbol }: { name: string; symbol: string }) {
  return (
    <div className="bg-white border-2 border-border rounded-xl flex flex-col items-center justify-center p-4 h-28 transition-all duration-300 hover:shadow-lg hover:border-primary/30">
      <span className="font-display font-bold text-2xl md:text-3xl mb-2 opacity-80 text-primary">
        {symbol}
      </span>
      <span className="font-semibold text-sm md:text-base text-center text-foreground">
        {name}
      </span>
    </div>
  );
}

export function Sponsors() {
  return (
    <section id="sponsors" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-12 h-[2px] bg-gold"></div>
            <span className="text-gold font-bold uppercase tracking-widest text-sm">
              Our Partners
            </span>
            <div className="w-12 h-[2px] bg-gold"></div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Event Sponsors
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            PREC 2026 is made possible by the support of industry leaders
            committed to a sustainable future.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {partners.map((partner) => (
            <LogoPlaceholder
              key={partner.name}
              name={partner.name}
              symbol={partner.symbol}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
