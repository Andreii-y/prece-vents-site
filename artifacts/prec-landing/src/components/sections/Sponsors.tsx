import { motion } from "framer-motion";

interface Sponsor {
  name: string;
  logoUrl: string;
}

interface SponsorCategory {
  title: string;
  cardHeight: string;
  cardWidth: string;
  sponsors: Sponsor[];
}

const sponsorCategories: SponsorCategory[] = [
  {
    title: "Platinum Sponsor",
    cardHeight: "h-36",
    cardWidth: "w-56",
    sponsors: [
      {
        name: "San Miguel Global Power",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/04/San-Miguel-Global-Power.png",
      },
    ],
  },
  {
    title: "Gold Sponsors",
    cardHeight: "h-32",
    cardWidth: "w-48",
    sponsors: [
      {
        name: "Cargill",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/FR3-Cargill-01.jpg",
      },
      {
        name: "Meralco PowerGen",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2026/01/Meralco-Gen-Logo.jpg",
      },
    ],
  },
  {
    title: "Documentation Sponsors",
    cardHeight: "h-28",
    cardWidth: "w-44",
    sponsors: [
      {
        name: "AndSolar Technology",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/And-Solar-01.png",
      },
      {
        name: "Green Tiger Markets",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Green-Tiger-Markets.jpg",
      },
      {
        name: "SGV & Co.",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/SGV-Logo.jpg",
      },
    ],
  },
  {
    title: "Supporting Associates",
    cardHeight: "h-24",
    cardWidth: "w-40",
    sponsors: [
      {
        name: "Berde Renewables",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Berde-Renewables.jpg",
      },
      {
        name: "Power Structure Solutions",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Power-Structure-Solutions.jpg",
      },
      {
        name: "Meralco MPower",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Meralco-MPower.jpg",
      },
      {
        name: "Domestic Trading",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Domestic-Trading.jpg",
      },
      {
        name: "Exist",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Exist-Logo.jpg",
      },
      {
        name: "Sharp",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Sharp-Logo.jpg",
      },
    ],
  },
  {
    title: "Event Supporters",
    cardHeight: "h-24",
    cardWidth: "w-40",
    sponsors: [
      {
        name: "Office of Sen. Win Gatchalian",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/04/Win-Gatchalian-2025.jpg",
      },
      {
        name: "MENRE-BARMM",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/05/MENRE-BARMM.png",
      },
      {
        name: "Philippine Energy Research and Policy Institute",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Philippine-Energy-Research-and-Policy-Institute.jpg",
      },
      {
        name: "Philippine Green Building Council",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Philippine-Green-Building-Council-Logo.jpg",
      },
      {
        name: "Arthaland",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/03/Arthaland.jpg",
      },
      {
        name: "PHILRECA",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/05/PHILRECA-PWE2025.jpg",
      },
      {
        name: "The Climate Reality Project Philippines",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/06/Climate-Reality-Project.jpg",
      },
      {
        name: "IEMOP",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/06/IEMOP.jpg",
      },
      {
        name: "ECCP",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/06/ECCP.jpg",
      },
      {
        name: "PhilSurv",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/PhilSurv.jpg",
      },
      {
        name: "Syneria",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Syneria.jpg",
      },
      {
        name: "InterBiz",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/InterBiz.jpg",
      },
      {
        name: "BOI Philippines",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/BOI-Philippines.jpg",
      },
      {
        name: "ZNSHINE SOLAR",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/ZNSHINE-SOLAR.jpg",
      },
      {
        name: "AirSpeed",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/AirSpeed-Logo.jpg",
      },
      {
        name: "Siemens",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Siemens.jpg",
      },
      {
        name: "SkySails Power",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/SkySails-Power.jpg",
      },
      {
        name: "Greenway Trading",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Greenway-Trading.jpg",
      },
      {
        name: "Gemwood",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/07/Gemwood-Logo.jpg",
      },
      {
        name: "Sea Trench Offshore",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/08/Sea-Trench-Offshore.jpg",
      },
      {
        name: "Australian Government Trade and Investment Commission",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/08/Australian-Government-Trade-and-Investment-Commission.jpg",
      },
      {
        name: "UGEP",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/08/UGEP.jpg",
      },
    ],
  },
  {
    title: "Media Partners",
    cardHeight: "h-24",
    cardWidth: "w-40",
    sponsors: [
      {
        name: "Power Philippines",
        logoUrl:
          "https://e-vents.ph/wp-content/uploads/2025/04/Power-Philippines.jpg",
      },
      {
        name: "Maps Globe",
        logoUrl: "https://e-vents.ph/wp-content/uploads/2025/05/Maps-Globe.jpg",
      },
    ],
  },
];

function LogoCard({
  name,
  logoUrl,
  cardHeight,
  cardWidth,
}: Sponsor & { cardHeight: string; cardWidth: string }) {
  return (
    <div
      className={`bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-4 ${cardHeight} ${cardWidth} transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1`}
      title={name}
    >
      <img
        src={logoUrl}
        alt={name}
        loading="lazy"
        className="max-h-full max-w-full object-contain"
      />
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
            className="w-12 h-[2px] bg-gold mx-auto mb-6"
          />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Events Sponsors, Supporters &amp; Partners
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            PhREC 2026 is made possible by the support of industry leaders
            committed to a sustainable future.
          </motion.p>
        </div>

        <div className="space-y-14 max-w-5xl mx-auto">
          {sponsorCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.05 }}
            >
              <h3 className="text-center font-display font-bold text-[#002b49] text-sm uppercase tracking-widest mb-6">
                {category.title}
              </h3>
              <div className="flex flex-wrap justify-center gap-6">
                {category.sponsors.map((sponsor) => (
                  <LogoCard
                    key={sponsor.name}
                    name={sponsor.name}
                    logoUrl={sponsor.logoUrl}
                    cardHeight={category.cardHeight}
                    cardWidth={category.cardWidth}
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
