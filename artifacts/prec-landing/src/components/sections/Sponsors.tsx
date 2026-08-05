import { motion } from "framer-motion";

interface Sponsor {
  name: string;
  symbol: string;
}

interface SponsorTier {
  category: string;
  sponsors: Sponsor[];
}

const sponsorTiers: SponsorTier[] = [
  {
    category: "Platinum Sponsors",
    sponsors: [
      { name: "First Gen Corporation", symbol: "FIRST GEN" },
      { name: "MGEN Renewable Energy, Inc.", symbol: "MGEN RE" },
    ],
  },
  {
    category: "Gold Sponsors",
    sponsors: [
      { name: "Terra Solar Philippines, Inc.", symbol: "TERRA SOLAR" },
      { name: "AndSolar Technology Co., Ltd.", symbol: "ANDSOLAR" },
    ],
  },
  {
    category: "Documentation Sponsors",
    sponsors: [{ name: "Green Tiger Markets", symbol: "GTM" }],
  },
  {
    category: "Supporting Associates",
    sponsors: [
      { name: "Berde Renewables", symbol: "BERDE" },
      { name: "Arthaland Corporation", symbol: "ARTHALAND" },
      { name: "Cargill Asia Pacific", symbol: "CARGILL" },
    ],
  },
  {
    category: "Event Supporters",
    sponsors: [
      { name: "Department of Energy (DOE)", symbol: "DOE" },
      { name: "Renewable Energy Management Bureau", symbol: "REMB" },
      {
        name: "European Chamber of Commerce of the Philippines",
        symbol: "ECCP",
      },
      {
        name: "Independent Electricity Market Operator of the Philippines",
        symbol: "IEMOP",
      },
      { name: "National Grid Corporation of the Philippines", symbol: "NGCP" },
      {
        name: "Developers of Renewable Energy for Advancement, Inc.",
        symbol: "DREAM",
      },
      { name: "Philippine Green Building Council", symbol: "PHILGBC" },
      {
        name: "The Climate Reality Project Philippines",
        symbol: "CLIMATE REALITY",
      },
      { name: "Mindanao Development Authority", symbol: "MinDA" },
      { name: "Bangko Sentral ng Pilipinas", symbol: "BSP" },
      { name: "Board of Investments", symbol: "BOI" },
      {
        name: "Center for Renewable Energy and Sustainable Technology",
        symbol: "CREST",
      },
    ],
  },
  {
    category: "Media Partners",
    sponsors: [
      { name: "Power Philippines", symbol: "POWER PH" },
      { name: "E-VENTS Worldwide", symbol: "E-VENTS" },
    ],
  },
];

function LogoCard({ name, symbol }: Sponsor) {
  return (
    <div className="bg-white border border-border/60 shadow-sm rounded-xl flex flex-col items-center justify-center p-6 h-32 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1">
      <span className="font-display font-bold text-xl md:text-2xl mb-1 text-primary tracking-wide">
        {symbol}
      </span>
      <span className="font-medium text-xs md:text-sm text-center text-muted-foreground line-clamp-2">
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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Event Sponsors &amp; Partners
          </motion.h2>
        </div>

        <div className="space-y-12 max-w-5xl mx-auto">
          {sponsorTiers.map((tier, tierIdx) => (
            <motion.div
              key={tier.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: tierIdx * 0.1 }}
            >
              <h3 className="text-center font-display font-bold text-[#002b49] text-base uppercase tracking-widest mb-2">
                {tier.category}
              </h3>

              <div className="w-75 h-[2px] bg-[#002b49] mx-auto mb-6 rounded-full" />

              <div
                className={`grid gap-4 md:gap-6 justify-center ${
                  tier.sponsors.length === 1
                    ? "grid-cols-1 max-w-xs mx-auto"
                    : tier.sponsors.length === 2
                      ? "grid-cols-1 sm:grid-cols-2 max-w-lg mx-auto"
                      : tier.sponsors.length === 3
                        ? "grid-cols-1 sm:grid-cols-3 max-w-3xl mx-auto"
                        : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"
                }`}
              >
                {tier.sponsors.map((sponsor) => (
                  <LogoCard
                    key={sponsor.name}
                    name={sponsor.name}
                    symbol={sponsor.symbol}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
