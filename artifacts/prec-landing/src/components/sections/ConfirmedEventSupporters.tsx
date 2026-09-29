import { motion } from "framer-motion";

interface Supporter {
  name: string;
  logoUrl: string;
  scale?: number;
  url?: string;
}

interface SupporterCategory {
  title: string;
  supporters: Supporter[];
  size?: "default" | "large";
}

const partners: Supporter[] = [
  {
    name: "PHILRECA",
    logoUrl: "/generated_images/supporters/philreca.png",
    url: "https://web.philreca.org/",
    scale: 1.3,
  },
  {
    name: "IEMOP",
    logoUrl: "/generated_images/supporters/IEMOP.png",
    url: "https://www.iemop.ph/",
    scale: 1.1,
  },
  {
    name: "CCI France Philippines",
    logoUrl: "/generated_images/supporters/cci.jpg",
    url: "https://ccifrance-philippines.org/",
    scale: 1.3,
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
    name: "Keepital",
    logoUrl: "/generated_images/supporters/keepital.jpg",
    url: "https://keepital.com",
    scale: 1.4,
  },
  {
    name: "Philippine Infrastructure & Construction Club",
    logoUrl: "/generated_images/supporters/picc.jpg",
    url: "https://picc.com.ph/",
    scale: 1.3,
  },
  {
    name: "TradeIL",
    logoUrl: "/generated_images/supporters/TradeIL.jpg",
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
    scale: 1.7,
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
    name: "DataOne",
    logoUrl: "/generated_images/supporters/DataOne.PNG",
    url: "https://www.data1asia.com",
  },
  {
    name: "JM ProFreeze",
    logoUrl: "/generated_images/supporters/JMPROFREEZE.png",
    url: "https://www.jmprofreeze.com.ph",
  },
  {
    name: "LAC",
    logoUrl: "/generated_images/supporters/LAC.png",
    url: "https://www.leonieagricorp.com",
    scale: 1.8,
  },
  {
    name: "Pacific",
    logoUrl: "/generated_images/supporters/PACIFIC.png",
    url: "https://pacificsynergyfb.com",
    scale: 1.2,
  },
  {
    name: "Nikkoshi",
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
  },
];

const mediaPartners: Supporter[] = [
  {
    name: "Power Philippines",
    logoUrl: "/generated_images/supporters/powerPh.png",
    url: "https://www.powerphilippines.com",
  },
  {
    name: "Daily Tribune",
    logoUrl: "/generated_images/supporters/DailyTribune.jpg",
    url: "https://tribune.net.ph/",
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
  const cardContent = (
    <div
      className={
        size === "large"
          ? "bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-4 sm:p-6 md:p-8 h-28 sm:h-40 md:h-48 w-40 sm:w-64 md:w-80 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 overflow-hidden"
          : "bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-2 sm:p-3 md:p-4 h-16 sm:h-24 md:h-28 w-24 sm:w-36 md:w-44 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 overflow-hidden"
      }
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

        {supporterCategories.map((category, index) => (
          <div key={category.title} className={index > 0 ? "mt-16" : undefined}>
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto"
            >
              {category.supporters.map((supporter) => (
                <LogoCard
                  key={supporter.logoUrl}
                  name={supporter.name}
                  logoUrl={supporter.logoUrl}
                  scale={supporter.scale}
                  url={supporter.url}
                  size={category.size}
                />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
