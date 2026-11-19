import { motion } from "framer-motion";

interface Supporter {
  name: string;
  logoUrl: string;
  scale?: number;
  url?: string;
  size?: "default" | "large";
  ownRow?: boolean; // true = ilalagay sa sariling row sa ibaba ng category
}

interface SupporterCategory {
  title: string;
  supporters: Supporter[];
  size?: "default" | "large";
}

const partners: Supporter[] = [
  {
    name: "Department of Energy",
    logoUrl: "/generated_images/supporters/doe.png",
    url: "https://doe.gov.ph/",
    scale: 1.3,
    size: "large",
  },
  {
    name: "National Grid Corporation of the Philippine",
    logoUrl: "/generated_images/supporters/ngcp.png",
    url: "https://www.ngcp.ph/",
    scale: 1.1,
    size: "large",
  },
  {
    name: "Renewable Energy Management Bureau",
    logoUrl: "/generated_images/supporters/remb.jpg",
    url: "https://doe.gov.ph/renewable-energy-management-bureau",
    scale: 1.8,
    size: "large",
  },
  {
    name: "PHILRECA",
    logoUrl: "/generated_images/supporters/philreca.png",
    url: "https://web.philreca.org/",
    scale: 1.3,
    size: "large",
  },
  {
    name: "Independent Electricity Market Operator of the Philippines Inc.",
    logoUrl: "/generated_images/supporters/IEMOP.png",
    url: "https://www.iemop.ph/",
    scale: 1.1,
    size: "large",
  },
  {
    name: "CCI France Philippines",
    logoUrl: "/generated_images/supporters/cci.jpg",
    url: "https://ccifrance-philippines.org/",
    scale: 1.3,
  },
  {
    name: "Global Renewables Alliance",
    logoUrl: "/generated_images/sponsors/gra.png",
    url: "https://globalrenewablesalliance.org",
    scale: 1.1,
  },
  {
    name: "FESSIA",
    logoUrl: "/generated_images/supporters/fessia.png",
    url: "https://fessia.org/",
  },
  {
    name: "PropTech Consortium of the Philippines",
    logoUrl: "/generated_images/supporters/proptech.jpg",
    url: "https://www.proptech.ph/",
    scale: 1.2,
  },
  {
    name: "TradeIL",
    logoUrl: "/generated_images/supporters/TradeIL.jpg",
    scale: 1.5,
  },

];

const supporters: Supporter[] = [
  {
    name: "Jollibee Group",
    logoUrl: "/generated_images/supporters/Jollibee%20Group%20logo.png",
    url: "https://www.jollibeegroup.com/",
    scale: 1.25,
  },
  {
    name: "San Miguel Foods",
    logoUrl: "/generated_images/supporters/smfi.gif",
    url: "https://www.sanmiguelfoods.com/",
    scale: 1.2,
  },
  {
    name: "Megaworld",
    logoUrl: "/generated_images/supporters/MEGAWORLD.png",
    url: "https://www.megaworldcorp.com",
  },
  {
    name: "Rockwell",
    logoUrl: "/generated_images/supporters/Rockwell.png",
    url: "https://e-rockwell.com",
    scale: 1.5,
  },
  {
    name: "URC",
    logoUrl: "/generated_images/supporters/URC.png",
    url: "https://www.urc.com.ph",
    scale: 1.8,
  },
  {
    name: "Asia Brewery",
    logoUrl: "/generated_images/supporters/AsiaBrewery.png",
    url: "https://asiabrewery.com",
    scale: 1.6,
  },
  {
    name: "RFM",
    logoUrl: "/generated_images/supporters/RFM.png",
    url: "https://www.rfmfoods.com/Home.aspx",
  },
  {
    name: "Marco Polo",
    logoUrl: "/generated_images/supporters/MarcoPolo.png",
    url: "https://www.marcopolohotels.com/en/marco-polo-ortigas-manila",
  },
  {
    name: "WalterMart",
    logoUrl: "/generated_images/supporters/WALTERMART.png",
    url: "https://www.waltermartdelivery.com.ph",
  },
  {
    name: "Aflow",
    logoUrl: "/generated_images/supporters/AFLOW.png",
    url: "https://www.flowdigital.com/en/locations/philippines/ml1",
  },
  {
    name: "Beeinfotech",
    logoUrl: "/generated_images/supporters/Beeinfotech.jpg",
    url: "https://www.beeinfotech.ph",
    scale: 2.4,
  },
  {
    name: "DataOne Asia",
    logoUrl: "/generated_images/supporters/DataOne.PNG",
    url: "https://www.data1asia.com",
  },
  {
    name: "JM ProFreeze",
    logoUrl: "/generated_images/supporters/JMPROFREEZE.png",
    url: "https://www.jmprofreeze.com.ph",
    scale: 1.2,
  },
  {
    name: "Leonie Agriceutical Corp.",
    logoUrl: "/generated_images/supporters/LAC.png",
    url: "https://www.leonieagricorp.com",
    scale: 1.8,
  },
  {
    name: "Pacific Synergy",
    logoUrl: "/generated_images/supporters/PACIFIC.png",
    url: "https://pacificsynergyfb.com",
    scale: 1.2,
  },
  {
    name: "Nikkoshi Philippines Corporation",
    logoUrl: "/generated_images/supporters/Nikkoshi%20.png",
    url: "https://nikkoshi.com.ph",
    scale: 1.2,
  },
  {
    name: "Package World",
    logoUrl: "/generated_images/supporters/PackageWorld.png",
    url: "https://www.packageworldinc.com",
    scale: 1.2,
  },
  {
    name: "SMYPC",
    logoUrl: "/generated_images/supporters/SMYPC.jpg",
    url: "https://smypc.com",
    scale: 1.1,
  },
  {
    name: "Manila Water",
    logoUrl: "/generated_images/supporters/ManilaWater.png",
    url: "https://www.manilawater.com/",
    scale: 1.2,
  },
  {
    name: "Iceberg",
    logoUrl: "/generated_images/supporters/Iceberg.png",
    scale: 1.5,
  },
  {
    name: "Frabelle",
    logoUrl: "/generated_images/supporters/Frabelle.png",
    url: "https://frabelle.com/",
    scale: 1.5,
  },
  {
    name: "Calamba Medical Center",
    logoUrl: "/generated_images/supporters/calamba%20medical.png",
    url: "https://cmc.ph/",
    scale: 1.9,
  },
  {
    name: "ASCOT",
    logoUrl: "/generated_images/supporters/ASCOT.png",
    url: "https://www.discoverasr.com/en/ascott-the-residence",
    scale: 1.7,
  },
  {
    name: "Aikawa",
    logoUrl: "/generated_images/supporters/aikawa.png",
    url: "https://www.aikawa.hu/home",
    scale: 1.2,
  },
  {
    name: "Capital Town Pampanga",
    logoUrl: "/generated_images/supporters/Capital%20Town%20Logo.png",
    url: "https://capitaltown.weebly.com/",
    scale: 1.1,
  },
  {
    name: "DHL",
    logoUrl: "/generated_images/supporters/DHL_Logo.png",
    url: "https://www.dhl.com/ph-en/home.html",
    scale: 1.2,
  },
  {
    name: "Can Asia",
    logoUrl: "/generated_images/supporters/Can%20asia.JPG",
    scale: 1.2,
  },
  {
    name: "Clark Cityfront Mall",
    logoUrl: "/generated_images/supporters/clark%20city.jpeg",
    scale: 1.3,
  },

  {
    name: "Digital Edge",
    logoUrl: "/generated_images/supporters/digital%20edge.png",
    url: "https://www.digitaledgedc.com/",
  },
  {
    name: "Megaworld",
    logoUrl: "/generated_images/supporters/megaworld.png",
    url: "https://www.megaworldcorp.com/",
    scale: 1.1,
  },
  {
    name: "New Zealand Creamery",
    logoUrl: "/generated_images/supporters/NewZealandCreamery.jpg",
    url: "https://www.newzealandcreameryinc.com/#!/",
    scale: 1.1,
  },
  {
    name: "First Philippine Industrial Park",
    logoUrl: "/generated_images/supporters/FPIP.png",
    url: "https://fpip.com/",
    scale: 1.3,
  },
  {
    name: "Glacier",
    logoUrl: "/generated_images/supporters/glacier.jpg",
    url: "https://glacier.com.ph/",
    scale: 1.9,
  },
  {
    name: "JBC Food Corporation",
    logoUrl: "/generated_images/supporters/JBC.jpg",
    url: "https://www.jbcfood.com/",
    scale: 1.2,
  },
  {
    name: "MINISO",
    logoUrl: "/generated_images/supporters/MINISO.png",
    url: "https://www.miniso.com/",
    scale: 2.4,
  },
  {
    name: "Nexem",
    logoUrl: "/generated_images/supporters/nexem.png",
    url: "https://www.em-devices.ph/",
    scale: 1.1,
  },
  {
    name: "RK Rubber",
    logoUrl: "/generated_images/supporters/RKRubber.jpeg",
    url: "https://rkrubber.ph/",
    scale: 1.2,
  },
  {
    name: "SHI Manufacturing & Services",
    logoUrl: "/generated_images/supporters/ShiManuf.png",
    url: "https://www.shi.co.jp/english/company/base/overseas/",
    scale: 1.3,
  },
  {
    name: "NBC",
    logoUrl: "/generated_images/supporters/NBC.jpg",
    scale: 1.2,
  },
  {
    name: "Yamaichi Seiko Philippines Inc.",
    logoUrl: "/generated_images/supporters/YamaichiSeiko.png",
    url: "https://www.yamaichiseikoph.com/",
    scale: 1.1,
  },
  {
    name: "Tanduay",
    logoUrl: "/generated_images/supporters/Tanduay.png",
    url: "https://www.tanduay.com/",
    scale: 1.3,
  },
  {
    name: "PLDT",
    logoUrl: "/generated_images/supporters/PLDT.png",
    url: "https://www.pldt.com/",
    scale: 1.2,
  },
  {
    name: "JetBest",
    logoUrl: "/generated_images/supporters/JetBest.jpg",
    url: "https://www.jetbest.com.ph/",
  },
  {
    name: "Frankie's",
    logoUrl: "/generated_images/supporters/Frankies.png",
    url: "https://frankiesnywings.com/",
    scale: 1.1,
  },
  {
    name: "PMFTC, Inc.",
    logoUrl: "/generated_images/supporters/pmftc.png",
    url: "https://www.pmi.com/markets/philippines/en/about-us/overview",
    scale: 2,
  },
  {
    name: "Coca-Cola Europacific Aboitiz Philippines (CCEAP)",
    logoUrl: "/generated_images/supporters/cceap.png",
    url: "https://www.cocacolaep.com/ph/",
    scale: 1.2,
  },
  {
    name: "Anghel Kape",
    logoUrl: "/generated_images/supporters/anghel.jpg",
    scale: 1.2,
  },
  {
    name: "Figaro Culinary Group",
    logoUrl: "/generated_images/supporters/figaro.jpg",
    url: "https://www.figaro.ph/",
    scale: 1.1,
  },
  {
    name: "Laguna Auto-Parts Manufacturing Corporation",
    logoUrl: "/generated_images/supporters/lamcor.jpeg",
    url: "http://www.lamcor.ph/",
    scale: 1.2,
  },
  {
    name: "Nature's Spring",
    logoUrl: "/generated_images/supporters/nature.png",
    url: "https://naturespring.com.ph/",
    scale: 1.3,
  },
  {
    name: "Century Properties Management, Inc.",
    logoUrl: "/generated_images/supporters/CENTURY%20PROPERTIES.png",
    url: "https://www.cpmi.com.ph",
    scale: 1.1,
  },
  {
    name: "Monde Nissin",
    logoUrl: "/generated_images/supporters/MONDE%20NISSIN.png",
    url: "https://mondenissin.com",
    scale: 1.4,
  },
  {
    name: "Skyline Hospital And Medical Center",
    logoUrl: "/generated_images/supporters/SKYLINE%20HOSPITAL.png",
    url: "https://www.skylinehospital.ph",
    scale: 1.3,
  },
  {
    name: "SteelAsia",
    logoUrl: "/generated_images/supporters/SteelAsia.png",
    url: "https://www.steelasia.com/",
    scale: 1.2,
  },
  {
    name: "Crystal Cold Storage",
    logoUrl: "/generated_images/supporters/CRYSTAL%20COLD%20STORAGE.png",
    url: "https://crystalcoldstorage.ph/",
    scale: 1.2,
  },
  {
    name: "Yakult",
    logoUrl: "/generated_images/supporters/YAKULT%20LOGO.JPG",
    url: "https://www.yakult.com.ph/",
    scale: 1.2,
  },
  {
    name: "Robinsons Hotel and Resorts",
    logoUrl: "/generated_images/supporters/RHR.png",
    url: "https://robinsonshotels.com/",
    scale: 1.2,
  },
  {
    name: "Peotraco Food Inc",
    logoUrl: "/generated_images/supporters/PEOTRACO.png",
    url: "https://www.peotraco.com/",
    scale: 1.2,
  },
  {
    name: "SLERS",
    logoUrl: "/generated_images/supporters/SLERS.png",
    url: "https://www.slers.com/",
    scale: 1.2,
  },
  {
    name: "Savills",
    logoUrl: "/generated_images/supporters/Savills%20(lyceum).png",
    url: "https://www.savills.com/",
    scale: 1.2,
  },
  {
    name: "CM Pancho Construction Inc.",
    logoUrl:
      "/generated_images/supporters/Logo-%20CM%20Pancho%20Construction%20Inc..jpg",
    url: "https://cmpancho.com/",
    scale: 1.3,
  },
  {
    name: "Polytechnic University of the Philippines",
    logoUrl: "/generated_images/supporters/PUP.png",
    url: "https://www.pup.edu.ph/",
    scale: 1.2,
  },
  {
    name: "PUPwired",
    logoUrl: "/generated_images/supporters/PUPwired.png",
    url: "https://www.facebook.com/pupwired/",
    scale: 1.2,
  },
  {
    name: "Race to Net Zero",
    logoUrl: "/generated_images/supporters/RaceToNetZero.png",
    url: "https://racetozeroph.com/",
    scale: 1.2,
  },
  {
    name: "School of International Hospitality Management",
    logoUrl: "/generated_images/supporters/sihm.png",
    scale: 1.2,
  },
  {
    name: "VITRO Data Center",
    logoUrl: "/generated_images/supporters/vitro.png",
    url: "  https://vitrodc.com/",
    scale: 1.3,
  },
  {
    name: "Eton Properties Philippines, Inc.",
    logoUrl: "/generated_images/supporters/eton.png",
    url: "https://eton.com.ph/",
    scale: 1.3,
  },
  {
    name: "Far Eastern University",
    logoUrl: "/generated_images/supporters/feu.png",
    url: "https://www.feu.edu.ph/",
    scale: 1.3,
  },
  {
    name: "First Atkins Holdings Corp.",
    logoUrl: "/generated_images/supporters/atkins.png",
    url: "https://atkinsimport.com.ph/",
    scale: 1.3,
  },
  {
    name: "Motolite Energy Solutions",
    logoUrl: "/generated_images/supporters/motolite.jpg",
    url: "https://www.motolite.com/",
    scale: 1.3,
  },
  {
    name: "Pro-Excel Property Managers, Inc.",
    logoUrl: "/generated_images/supporters/ppmi.png",
    scale: 1.1,
  },
  {
    name: "TAGUM AGRICULTURAL DEVELOPMENT COMPANY, INC. ",
    logoUrl: "/generated_images/supporters/tdc.png",
    url: "https://www.anflocor.com/tadeco",
    scale: 1.1,
  },
  {
    name: "University of Science and Technology of Southern Philippines",
    logoUrl: "/generated_images/supporters/ustp.png",
    url: "https://www.ustp.edu.ph/",
    scale: 1.3,
  },
  {
    name: "Eight-8-Ate Holdings, Inc.'s",
    logoUrl: "/generated_images/supporters/eight.png",
    url: "https://eight8ate.ph/",
    scale: 1.3,
    size: "large",
    ownRow: true,
  },
];

const mediaPartners: Supporter[] = [
  {
    name: "Power Philippines",
    logoUrl: "/generated_images/supporters/powerPh.png",
    url: "https://www.powerphilippines.com",
    scale: 1.2,
  },
  {
    name: "Keepital",
    logoUrl: "/generated_images/supporters/keepital.jpg",
    url: "https://keepital.com",
    scale: 1.4,
  },
  {
    name: "Inquirer",
    logoUrl: "/generated_images/supporters/inquirer.jpg",
    url: "https://www.inquirer.net/",
    scale: 1.3,
  },
  {
    name: "Daily Tribune",
    logoUrl: "/generated_images/supporters/DailyTribune.jpg",
    url: "https://tribune.net.ph/",
    scale: 1.2,
  },
  {
    name: "Business Mirror",
    logoUrl: "/generated_images/supporters/business.jpg",
    url: "https://businessmirror.com.ph/",
    scale: 1.2,
  },
  {
    name: "Philippines Graphic",
    logoUrl: "/generated_images/supporters/graphic.jpg",
    url: "https://philippinesgraphic.com.ph/",
    scale: 1.2,
  },
  {
    name: "The Manila Times",
    logoUrl: "/generated_images/supporters/TMT.png",
    url: "https://www.manilatimes.net/",
    scale: 1.2,
  },
  {
    name: "Philippine Daily Inquirer",
    logoUrl: "/generated_images/supporters/pdinq.png",
    url: "https://inquirer.com.ph",
    scale: 1.2,
  },
  {
    name: "Inquirer Business",
    logoUrl: "/generated_images/supporters/inqb.png",
    url: "https://business.inquirer.net",
    scale: 1.2,
  },
];

const supporterCategories: SupporterCategory[] = [
  { title: "Official Event Partners", supporters: partners },
  { title: "Official Event Supporters", supporters },
  { title: "Media Partner", supporters: mediaPartners, size: "large" },
];

function LogoCard({
  name,
  logoUrl,
  scale,
  url,
  size = "default",
}: Supporter & { size?: "default" | "large" }) {
  const sizeClasses =
    size === "large"
      ? "p-4 sm:p-6 md:p-8 h-28 sm:h-40 md:h-48 w-40 sm:w-64 md:w-80"
      : "p-2 sm:p-3 md:p-4 h-16 sm:h-24 md:h-28 w-24 sm:w-36 md:w-44";

  const cardContent = (
    <div
      className={`bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 overflow-hidden ${sizeClasses}`}
      title={name}
    >
      <img
        src={logoUrl}
        alt={name}
        loading="lazy"
        className="max-h-full max-w-full object-contain"
        style={scale ? { transform: `scale(${scale})` } : undefined}
      />
    </div>
  );

  if (!url) {
    return cardContent;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={"Visit " + name + " website"}
    >
      {cardContent}
    </a>
  );
}

export function ConfirmedEventSupporters() {
  return (
    <section id="supporters" className="pt-12 pb-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          />
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-[150px] bg-[#002b49]" />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-semibold text-foreground mb-6"
          >
            Official Event Partners
          </motion.h2>
        </div>

        {supporterCategories.map((category, index) => {
          const sizeOf = (supporter: Supporter) =>
            supporter.size ?? category.size ?? "default";

          // large logo, laging nasa taas, hiwalay na row
          const largeItems = category.supporters.filter(
            (supporter) => !supporter.ownRow && sizeOf(supporter) === "large",
          );
          // normal logo nasa ilalim ng latge, hindi  magtatabi
          const normalItems = category.supporters.filter(
            (supporter) => !supporter.ownRow && sizeOf(supporter) !== "large",
          );
          // ownRow, laging nasa pinakababa
          const ownRowItems = category.supporters.filter(
            (supporter) => supporter.ownRow,
          );

          const groups = [largeItems, normalItems, ownRowItems].filter(
            (items) => items.length > 0,
          );

          return (
            <div
              key={category.title}
              className={index > 0 ? "mt-16" : undefined}
            >
              {index > 0 && (
                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-2xl md:text-5xl font-display font-semibold text-foreground text-center mb-8"
                >
                  {category.title}
                </motion.h3>
              )}
              {groups.map((items, groupIndex) => (
                <motion.div
                  key={groupIndex}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto ${
                    groupIndex > 0 ? "mt-8 md:mt-12" : ""
                  }`}
                >
                  {items.map((supporter) => (
                    <LogoCard
                      key={supporter.logoUrl}
                      name={supporter.name}
                      logoUrl={supporter.logoUrl}
                      scale={supporter.scale}
                      url={supporter.url}
                      size={sizeOf(supporter)}
                    />
                  ))}
                </motion.div>
              ))}
            </div>
          );
        })}
      </div>
    </section>
  );
}
