import { motion } from 'framer-motion';

const sponsors = {
  platinum: [
    { name: "Philippine Energy Corp", symbol: "PEC" },
    { name: "Global Solar Holdings", symbol: "GSH" }
  ],
  gold: [
    { name: "GridTech Asia", symbol: "GTA" },
    { name: "AeroPower Systems", symbol: "APS" },
    { name: "EcoVentures Capital", symbol: "EVC" }
  ],
  silver: [
    { name: "GreenGrid Solutions", symbol: "GGS" },
    { name: "SunCatch Technologies", symbol: "SCT" },
    { name: "NextGen Wind", symbol: "NGW" },
    { name: "BioMass Philippines", symbol: "BMP" }
  ]
};

const mediaPartners = [
  "Energy Daily Asia", "Renewable Insights", "Manila Business Review", 
  "The Green Tech Post", "Sustainability Week", "Asia Power Grid",
  "Eco Journal PH", "Future Grid Media"
];

function LogoPlaceholder({ name, symbol, tier }: { name: string, symbol: string, tier: 'platinum' | 'gold' | 'silver' | 'media' }) {
  const styles = {
    platinum: "bg-white border-2 border-primary/20 text-primary h-32 md:h-40",
    gold: "bg-white border-2 border-gold/40 text-foreground h-28 md:h-32",
    silver: "bg-white border-2 border-border text-foreground h-24 md:h-28",
    media: "bg-transparent border border-border hover:border-primary/50 text-muted-foreground hover:text-foreground h-20"
  };

  return (
    <div className={`rounded-xl flex flex-col items-center justify-center p-4 transition-all duration-300 hover:shadow-lg ${styles[tier]}`}>
      {tier !== 'media' && (
        <span className="font-display font-bold text-2xl md:text-3xl mb-2 opacity-80">{symbol}</span>
      )}
      <span className={`text-center ${tier === 'media' ? 'font-medium text-sm' : 'font-semibold text-sm md:text-base'}`}>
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
            <span className="text-gold font-bold uppercase tracking-widest text-sm">Our Partners</span>
            <div className="w-12 h-[2px] bg-gold"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Sponsors & Exhibitors
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            PREC 2026 is made possible by the support of industry leaders committed to a sustainable future.
          </motion.p>
        </div>

        <div className="space-y-16">
          {/* Platinum */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-display font-bold text-center text-primary mb-8 uppercase tracking-widest">Platinum Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {sponsors.platinum.map((sponsor) => (
                <LogoPlaceholder key={sponsor.name} name={sponsor.name} symbol={sponsor.symbol} tier="platinum" />
              ))}
            </div>
          </motion.div>

          {/* Gold */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-display font-bold text-center text-gold mb-8 uppercase tracking-widest">Gold Sponsors</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {sponsors.gold.map((sponsor) => (
                <LogoPlaceholder key={sponsor.name} name={sponsor.name} symbol={sponsor.symbol} tier="gold" />
              ))}
            </div>
          </motion.div>

          {/* Silver */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl font-display font-bold text-center text-muted-foreground mb-8 uppercase tracking-widest">Silver Sponsors</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
              {sponsors.silver.map((sponsor) => (
                <LogoPlaceholder key={sponsor.name} name={sponsor.name} symbol={sponsor.symbol} tier="silver" />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Media Partners */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 pt-16 border-t border-border"
        >
          <h3 className="text-lg font-display font-bold text-center text-foreground mb-8 uppercase tracking-widest">Media Partners & Supporters</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {mediaPartners.map((partner) => (
              <div key={partner} className="w-[160px]">
                <LogoPlaceholder name={partner} symbol="" tier="media" />
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
