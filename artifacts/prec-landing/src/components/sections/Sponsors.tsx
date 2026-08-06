import { motion } from "framer-motion";

interface Sponsor {
  name: string;
  logoUrl: string;
}

const allSponsors: Sponsor[] = [
  {
    name: "San Miguel Global Power",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/04/San-Miguel-Global-Power.png",
  },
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
    name: "Independent Electricity Market Operator of the Philippines",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/06/IEMOP.jpg",
  },
  {
    name: "European Chamber of Commerce of the Philippines",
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
    name: "Board of Investments Philippines",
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
    name: "Upgrade Energy Philippines, Inc.",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/08/UGEP.jpg",
  },
  {
    name: "Power Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/04/Power-Philippines.jpg",
  },
  {
    name: "Maps Globe",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/05/Maps-Globe.jpg",
  },

  {
    name: "ACEN",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/11/ACEN-logo.jpg",
  },
  {
    name: "BayWa r.e. Solar Systems Corporation",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/Logo_BayWar-re_BD_RGB.png",
  },
  {
    name: "Huawei",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/HW_POS_RGB_Horizontal-300ppi.png",
  },
  {
    name: "Construction Industry Arbitration Commission",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/10/ciac.jpg",
  },
  {
    name: "First Gen",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/10/First-Gen-Horizontal-Logo-with-Tagline.jpg",
  },
  {
    name: "Sungrow",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/Sungrow-white-bg.png",
  },
  {
    name: "BECIS (Berkeley Energy Commercial Industrial Solutions)",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/11/BECIS.jpg",
  },
  {
    name: "Optimal Incorporated",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/10/optimal-inc.png",
  },
  {
    name: "Prime Asset Ventures",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/prime-asset-ventures.png",
  },
  {
    name: "United States Agency for International Development",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/1-x-1-USAID-Horizontal-RGB.png",
  },
  {
    name: "Imperial Homes Corporation",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/Logo-Imperial-Homes-Corporation-scaled.webp",
  },
  {
    name: "Philippine Chamber Of Food Manufacturers Inc.",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/10/FC-logo_small.png",
  },
  {
    name: "ACEN RES",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/08/ACEN-RES-Logo.png",
  },
  {
    name: "SN Aboitiz Power Group",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/SNAP-Group-without-slogan-full-color-scaled.jpg",
  },
  {
    name: "SolarNRG",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/SolarNRG-Logo.jpg",
  },
  {
    name: "Solid Green Energy",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/6.-SOLIDGREEN-ENERGY-LANDSCAPE.png",
  },
  {
    name: "Braemac",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/Logo-Braemac.jpg",
  },
  {
    name: "Opal-RT",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/Logo-Opal-RT.jpg",
  },
  {
    name: "ABB",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/Logo-ABB.jpg",
  },
  {
    name: "Alsons Power",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/Logo-Alsons-Power.png",
  },
  {
    name: "VAntage Energy",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/VAntage-Energy.jpg",
  },
  {
    name: "Advanced Energy Technologies",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/08/Logo-AET.jpg",
  },
  {
    name: "Philippine Electricity Market Corporation",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/08/PEMC-Logo-Vertical-WBG-External.png",
  },
  {
    name: "National Electrification Administration",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/08/1.-NEA-LOGO_TEXT.png",
  },

// smart city sponsors
// {
//   name: "            ",
//   logoUrl: "         ",
// },
];

function LogoCard({ name, logoUrl }: Sponsor) {
  return (
    <div
      className="bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-2 sm:p-3 md:p-4 h-16 sm:h-24 md:h-28 w-24 sm:w-36 md:w-44 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1"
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
            Previous Sponsors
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

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          {allSponsors.map((sponsor) => (
            <LogoCard
              key={sponsor.name}
              name={sponsor.name}
              logoUrl={sponsor.logoUrl}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}