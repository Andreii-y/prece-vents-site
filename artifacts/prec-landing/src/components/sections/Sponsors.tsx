import { motion } from "framer-motion";
import firstGenLogo from "@assets/generated_images/FGen-white.png";
import smgp from "@assets/generated_images/sponsors/SMGP.png";
import berde from "@assets/generated_images/sponsors/BERDE.png";
import tlg from "@assets/generated_images/sponsors/TLG.jpg";

interface Sponsor {
  name: string;
  logoUrl: string;
}

const energySponsor: Sponsor = {
  name: "First Gen",
  logoUrl: firstGenLogo,
};

const confirmedSponsors: Sponsor[] = [
  { name: "San Miguel Global Power", logoUrl: smgp },
  { name: "Berde Renewables", logoUrl: berde },
  { name: "The Lantau Group", logoUrl: tlg },
];

const allSponsors: Sponsor[] = [
  {
    name: "San Miguel Global Power",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/04/San-Miguel-Global-Power.png",
  },
  {
    name: "Cargill",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/FR3-Cargill-01.jpg",
  },
  {
    name: "Meralco PowerGen",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/01/Meralco-Gen-Logo.jpg",
  },
  {
    name: "AndSolar Technology",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/And-Solar-01.png",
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
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Meralco-MPower.jpg",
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
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/05/MENRE-BARMM.png",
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
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/ZNSHINE-SOLAR.jpg",
  },
  {
    name: "AirSpeed",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/AirSpeed-Logo.jpg",
  },
  {
    name: "Siemens",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Siemens.jpg",
  },
  {
    name: "SkySails Power",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/SkySails-Power.jpg",
  },
  {
    name: "Greenway Trading",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2025/07/Greenway-Trading.jpg",
  },
  {
    name: "Gemwood",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/07/Gemwood-Logo.jpg",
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
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/08/ACEN-RES-Logo.png",
  },
  {
    name: "SN Aboitiz Power Group",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2022/07/SNAP-Group-without-slogan-full-color-scaled.jpg",
  },
  {
    name: "SolarNRG",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/SolarNRG-Logo.jpg",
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
    logoUrl: "https://e-vents.ph/wp-content/uploads/2022/07/VAntage-Energy.jpg",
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
  {
    name: "Motorola Solutions",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/01/Motorola-Solutions.jpg",
  },
  {
    name: "Maxnet",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Maxnet.jpg",
  },
  {
    name: "Schindler",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Schindler.jpg",
  },
  {
    name: "VS Techs (Dell)",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/VS-Techs-DELL.jpg",
  },
  {
    name: "Hiraya Tech",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Hiraya-Tech.jpg",
  },
  {
    name: "Lancaster",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Lancaster.jpg",
  },
  {
    name: "Viruni",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Viruni.jpg",
  },
  {
    name: "Arkotech",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Arkotech.jpg",
  },
  {
    name: "Netpoleon",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Netpoleon.jpg",
  },
  {
    name: "Trancelestial",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Trancelestial.jpg",
  },
  {
    name: "Zimo System",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Zimo-System.jpg",
  },
  {
    name: "V-Office",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/01/V-Office.jpg",
  },
  {
    name: "MedsTech",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/MedsTech.jpg",
  },
  {
    name: "TPP Power",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/TPP-Power.jpg",
  },
  {
    name: "IOT Technology",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/01/IOT-Technology.jpg",
  },
  {
    name: "Hytera",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Hytera.jpg",
  },
  {
    name: "Sangfor",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Sangfor.jpg",
  },
  {
    name: "SMDC",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/smdc.jpg",
  },
  {
    name: "SMDC Nature",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/SMDC-Nature.jpg",
  },
  {
    name: "Hik-Vision",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Hik-Vision.jpg",
  },
  {
    name: "Acceler8",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/Acceler8.jpg",
  },
  {
    name: "VS Techs",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/VS-Techs.jpg",
  },
  {
    name: "Dito",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Dito.jpg",
  },
  {
    name: "Asus",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Asus.jpg",
  },
  {
    name: "YFC",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/YFC.jpg",
  },
  {
    name: "MPWS",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/MPWS.jpg",
  },
  {
    name: "Muyano",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Muyano.jpg",
  },
  {
    name: "Trends",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Trends.jpg",
  },
  {
    name: "Canadian Chamber of Commerce Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/01/Canadian-Chambers.jpg",
  },
  {
    name: "British Chamber of Commerce Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/02/British-Chamber-of-Commerce.jpg",
  },
  {
    name: "CCI France Philippines",
    logoUrl:
      "https://e-vents.ph/wp-content/uploads/2026/02/CCI-France-Philippines.jpg",
  },
  {
    name: "JCI",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/JCI.jpg",
  },
  {
    name: "City of Baguio",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/Baguio.jpg",
  },
  {
    name: "City of Pasay",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/Pasay.jpg",
  },
  {
    name: "Smart Cities",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/04/smart-cities.jpg",
  },
  {
    name: "NordCham Philippines",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/NordCham.jpg",
  },
  {
    name: "TradeIL",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/03/TradeIL.jpg",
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
  },
  {
    name: "PCCI",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/PCCI.jpg",
  },
  {
    name: "ANC",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/ANC.jpg",
  },
  {
    name: "Keepital",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2025/11/Keepital.jpg",
  },
  {
    name: "Ticketoc",
    logoUrl: "https://e-vents.ph/wp-content/uploads/2026/05/ticketoc.jpg",
  },
];


function LogoCard({
  name,
  logoUrl,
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
          : "bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-2 sm:p-3 md:p-4 h-16 sm:h-24 md:h-28 w-24 sm:w-36 md:w-44 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1"
      }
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
          <h3 className="text-center font-display font-bold text-[#002b49] text-sm uppercase tracking-widest mb-6">
            Previous Energy Sponsor
          </h3>
          <div className="flex justify-center">
            <LogoCard
              name={energySponsor.name}
              logoUrl={energySponsor.logoUrl}
              size="large"
              tone="dark"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          {allSponsors.map((sponsor) => (
            <LogoCard
              key={sponsor.logoUrl}
              name={sponsor.name}
              logoUrl={sponsor.logoUrl}
            />
          ))}
        </motion.div>
        {/* Confirmed Sponsors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-24"
        >
          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-[150px] bg-[#002b49]"></div>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6 text-center"
          >
            Confirmed Sponsors
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto"
          >
            {confirmedSponsors.map((sponsor) => (
              <LogoCard
                key={sponsor.logoUrl}
                name={sponsor.name}
                logoUrl={sponsor.logoUrl}
              />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
