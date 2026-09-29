import { motion } from "framer-motion";

export interface Sponsor {
  name: string;
  logoUrl: string;
  scale?: number;
}

const energySponsor: Sponsor = {
  name: "First Gen",
  logoUrl: "/generated_images/FGen.png",
};

export const allSponsors: Sponsor[] = [
  {
    name: "San Miguel Global Power",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/04/San-Miguel-Global-Power.png",
    scale: 1.1,
  },
  {
    name: "Cargill",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/FR3-Cargill-01.jpg",
    scale: 1.4,
  },
  {
    name: "Meralco PowerGen",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/01/Meralco-Gen-Logo.jpg",
    scale: 1.4,
  },
  {
    name: "AndSolar Technology",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/And-Solar-01.png",
    scale: 1.4,
  },
  {
    name: "Green Tiger Markets",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Green-Tiger-Markets.jpg",
    scale: 1.4,
  },
  {
    name: "SGV & Co.",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/SGV-Logo.jpg",
    scale: 1.4,
  },
  {
    name: "Berde Renewables",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Berde-Renewables.jpg",
    scale: 1.4,
  },
  {
    name: "Power Structure Solutions",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Power-Structure-Solutions.jpg",
    scale: 1.4,
  },
  {
    name: "Meralco MPower",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Meralco-MPower.jpg",
    scale: 1.4,
  },
  {
    name: "Domestic Trading",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Domestic-Trading.jpg",
    scale: 1.4,
  },
  {
    name: "Exist",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Exist-Logo.jpg",
    scale: 1.4,
  },
  {
    name: "Sharp",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Sharp-Logo.jpg",
    scale: 1.4,
  },
  {
    name: "Office of Sen. Win Gatchalian",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/04/Win-Gatchalian-2025.jpg",
    scale: 1.4,
  },
  {
    name: "MENRE-BARMM",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/05/MENRE-BARMM.png",
    scale: 1.4,
  },
  {
    name: "Philippine Energy Research and Policy Institute",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Philippine-Energy-Research-and-Policy-Institute.jpg",
    scale: 1.5,
  },
  {
    name: "Philippine Green Building Council",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Philippine-Green-Building-Council-Logo.jpg",
    scale: 1.4,
  },
  {
    name: "Arthaland",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/03/Arthaland.jpg",
    scale: 1.4,
  },
  {
    name: "PHILRECA",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/05/PHILRECA-PWE2025.jpg",
    scale: 1.4,
  },
  {
    name: "The Climate Reality Project Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/06/Climate-Reality-Project.jpg",
    scale: 1.4,
  },
  {
    name: "Independent Electricity Market Operator of the Philippines",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/06/IEMOP.jpg",
    scale: 1.4,
  },
  {
    name: "European Chamber of Commerce of the Philippines",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/06/ECCP.jpg",
    scale: 1.4,
  },
  {
    name: "PhilSurv",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/PhilSurv.jpg",
    scale: 1.4,
  },
  {
    name: "Syneria",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Syneria.jpg",
    scale: 1.4,
  },
  {
    name: "InterBiz",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/InterBiz.jpg",
    scale: 1.4,
  },
  {
    name: "Board of Investments Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/BOI-Philippines.jpg",
    scale: 1.5,
  },
  {
    name: "ZNSHINE SOLAR",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/ZNSHINE-SOLAR.jpg",
    scale: 1.4,
  },
  {
    name: "AirSpeed",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/AirSpeed-Logo.jpg",
    scale: 1.4,
  },
  {
    name: "Siemens",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Siemens.jpg",
    scale: 1.4,
  },
  {
    name: "SkySails Power",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/SkySails-Power.jpg",
    scale: 1.4,
  },
  {
    name: "Greenway Trading",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Greenway-Trading.jpg",
    scale: 1.5,
  },
  {
    name: "Gemwood",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Gemwood-Logo.jpg",
    scale: 1.5,
  },
  {
    name: "Sea Trench Offshore",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/08/Sea-Trench-Offshore.jpg",
    scale: 1.5,
  },
  {
    name: "Australian Government Trade and Investment Commission",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/08/Australian-Government-Trade-and-Investment-Commission.jpg",
    scale: 1.3,
  },
  {
    name: "Upgrade Energy Philippines, Inc.",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/08/UGEP.jpg",
    scale: 1.4,
  },
  {
    name: "Power Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/04/Power-Philippines.jpg",
    scale: 1.3,
  },
  {
    name: "Maps Globe",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/05/Maps-Globe.jpg",
    scale: 1.3,
  },

  {
    name: "ACEN",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/11/ACEN-logo.jpg",
    scale: 1.1,
  },
  {
    name: "BayWa r.e. Solar Systems Corporation",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/Logo_BayWar-re_BD_RGB.png",
    scale: 1.3,
  },
  {
    name: "Huawei",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/HW_POS_RGB_Horizontal-300ppi.png",
    scale: 1.2,
  },
  {
    name: "Construction Industry Arbitration Commission",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/10/ciac.jpg",
    scale: 1.2,
  },
  {
    name: "Sungrow",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/Sungrow-white-bg.png",
    scale: 1.5,
  },
  {
    name: "BECIS (Berkeley Energy Commercial Industrial Solutions)",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/11/BECIS.jpg",
    scale: 1.2,
  },
  {
    name: "Optimal Incorporated",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/10/optimal-inc.png",
    scale: 1.2,
  },
  {
    name: "Prime Asset Ventures",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/prime-asset-ventures.png",
    scale: 1.5,
  },
  {
    name: "United States Agency for International Development",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/1-x-1-USAID-Horizontal-RGB.png",
    scale: 1.2,
  },
  {
    name: "Imperial Homes Corporation",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2021/11/Logo-Imperial-Homes-Corporation-scaled.webp",
    scale: 1.2,
  },
  {
    name: "Philippine Chamber Of Food Manufacturers Inc.",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2021/10/FC-logo_small.png",
    scale: 1.2,
  },
  {
    name: "ACEN RES",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/08/ACEN-RES-Logo.png",
    scale: 1.2,
  },
  {
    name: "SN Aboitiz Power Group",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/SNAP-Group-without-slogan-full-color-scaled.jpg",
    scale: 1.2,
  },
  {
    name: "SolarNRG",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/SolarNRG-Logo.jpg",
    scale: 1.2,
  },
  {
    name: "Solid Green Energy",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/6.-SOLIDGREEN-ENERGY-LANDSCAPE.png",
    scale: 1.3,
  },
  {
    name: "Braemac",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/Logo-Braemac.jpg",
    scale: 1.2,
  },
  {
    name: "Opal-RT",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/Logo-Opal-RT.jpg",
    scale: 1.2,
  },
  {
    name: "ABB",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/Logo-ABB.jpg",
    scale: 1.2,
  },
  {
    name: "Alsons Power",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/Logo-Alsons-Power.png",
    scale: 1.5,
  },
  {
    name: "VAntage Energy",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/VAntage-Energy.jpg",
    scale: 1.3,
  },
  {
    name: "Advanced Energy Technologies",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/08/Logo-AET.jpg",
    scale: 1.2,
  },
  {
    name: "Philippine Electricity Market Corporation",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/08/PEMC-Logo-Vertical-WBG-External.png",
    scale: 1.4,
  },
  {
    name: "National Electrification Administration",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/08/1.-NEA-LOGO_TEXT.png",
    scale: 1.5,
  },
  {
    name: "Motorola Solutions",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/01/Motorola-Solutions.jpg",
    scale: 1.4,
  },
  {
    name: "Maxnet",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Maxnet.jpg",
    scale: 1.5,
  },
  {
    name: "Schindler",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Schindler.jpg",
    scale: 1.3,
  },
  {
    name: "VS Techs (Dell)",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/VS-Techs-DELL.jpg",
    scale: 1.5,
  },
  {
    name: "Hiraya Tech",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Hiraya-Tech.jpg",
    scale: 1.4,
  },
  {
    name: "Lancaster",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Lancaster.jpg",
    scale: 1.7,
  },
  {
    name: "Viruni",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Viruni.jpg",
    scale: 1.5,
  },
  {
    name: "Arkotech",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Arkotech.jpg",
    scale: 1.5,
  },
  {
    name: "Netpoleon",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Netpoleon.jpg",
    scale: 1.3,
  },
  {
    name: "Trancelestial",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Trancelestial.jpg",
    scale: 1.4,
  },
  {
    name: "Zimo System",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Zimo-System.jpg",
    scale: 1.5,
  },
  {
    name: "V-Office",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/01/V-Office.jpg",
    scale: 1.5,
  },
  {
    name: "MedsTech",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/MedsTech.jpg",
    scale: 1.5,
  },
  {
    name: "TPP Power",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/TPP-Power.jpg",
    scale: 1.7,
  },
  {
    name: "IOT Technology",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/01/IOT-Technology.jpg",
    scale: 1.5,
  },
  {
    name: "Hytera",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Hytera.jpg",
    scale: 1.5,
  },
  {
    name: "Sangfor",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Sangfor.jpg",
    scale: 1.5,
  },
  {
    name: "SMDC",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/smdc.jpg",
    scale: 1.5,
  },
  {
    name: "SMDC Nature",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/SMDC-Nature.jpg",
    scale: 1.4,
  },
  {
    name: "Hik-Vision",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Hik-Vision.jpg",
    scale: 1.5,
  },
  {
    name: "Acceler8",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Acceler8.jpg",
    scale: 1.5,
  },
  {
    name: "VS Techs",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/VS-Techs.jpg",
    scale: 1.3,
  },
  {
    name: "Dito",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Dito.jpg",
    scale: 1.3,
  },
  {
    name: "Asus",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Asus.jpg",
    scale: 1.3,
  },
  {
    name: "YFC",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/YFC.jpg",
    scale: 1.3,
  },
  {
    name: "MPWS",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/MPWS.jpg",
    scale: 1.3,
  },
  {
    name: "Muyano",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Muyano.jpg",
    scale: 1.5,
  },
  {
    name: "Trends",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Trends.jpg",
    scale: 1.5,
  },
  {
    name: "Canadian Chamber of Commerce Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/01/Canadian-Chambers.jpg",
    scale: 1.7,
  },
  {
    name: "British Chamber of Commerce Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/02/British-Chamber-of-Commerce.jpg",
    scale: 1.3,
  },
  {
    name: "CCI France Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/02/CCI-France-Philippines.jpg",
    scale: 1.5,
  },
  {
    name: "JCI",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/JCI.jpg",
    scale: 1.7,
  },
  {
    name: "City of Baguio",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/Baguio.jpg",
    scale: 1.7,
  },
  {
    name: "City of Pasay",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Pasay.jpg",
    scale: 1.7,
  },
  {
    name: "Smart Cities",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/smart-cities.jpg",
    scale: 1.7,
  },
  {
    name: "NordCham Philippines",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/NordCham.jpg",
    scale: 1.7,
  },
  {
    name: "TradeIL",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/TradeIL.jpg",
    scale: 1.5,
  },
  {
    name: "BFBC",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/BFBC.jpg",
  },
  {
    name: "DOST",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/12/DOST.jpg",
  },
  {
    name: "BCDA",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/BCDA.jpg",
  },
  {
    name: "MMDA",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/MMDA.jpg",
    scale: 1.5,
  },
  {
    name: "PCCI",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/PCCI.jpg",
    scale: 1.3,
  },
  {
    name: "ANC",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/ANC.jpg",
  },
  {
    name: "Keepital",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/11/Keepital.jpg",
    scale: 1.5,
  },
  {
    name: "Ticketoc",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/ticketoc.jpg",
    scale: 1.5,
  },
];

export function LogoCard({
  name,
  logoUrl,
  scale,
  size = "default",
  tone = "default",
}: Sponsor & {
  size?: "default" | "large";
  tone?: "default" | "dark";
}) {
  return (
    <div
      className={
        size === "large"
          ? `${tone === "dark" ? "bg-[#002b49]" : "bg-white"} border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-4 sm:p-6 md:p-8 h-28 sm:h-40 md:h-48 w-40 sm:w-64 md:w-80 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1`
          : "bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-3 sm:p-4 md:p-5 h-16 sm:h-20 md:h-28 w-full transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 overflow-hidden"
      }
      title={name}
    >
      <img
        src={logoUrl}
        alt={name}
        width={size === "large" ? 320 : 160}
        height={size === "large" ? 192 : 100}
        loading="lazy"
        decoding="async"
        className="max-h-full max-w-full object-contain"
        style={scale ? { transform: `scale(${scale})` } : undefined}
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
          />
          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-[150px] bg-[#002b49]"></div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Previous Sponsors
          </motion.h2>
        </div>

        {/* Previous Energy Sponsor */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex justify-center">
            <LogoCard
              name={energySponsor.name}
              logoUrl={energySponsor.logoUrl}
              size="large"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-5 max-w-6xl mx-auto"
        >
          {allSponsors.map((sponsor) => (
            <div
              key={sponsor.logoUrl}
              className="flex-none basis-[calc(50%-6px)] sm:basis-[calc(33.333%-10.67px)] md:basis-[calc(16.6667%-16.67px)]"
            >
              <LogoCard
                name={sponsor.name}
                logoUrl={sponsor.logoUrl}
                scale={sponsor.scale}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
