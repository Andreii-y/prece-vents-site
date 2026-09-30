import { motion } from "framer-motion";

interface Sponsor {
  name: string;
  logoUrl: string;
  url?: string;
  scale?: number;
}

const firstGenSponsor: Sponsor = {
  name: "First Gen",
  logoUrl: "/generated_images/sponsors/FGencopy.png",
  url: "https://www.firstgen.com.ph",
  scale: 1.2,
};

// Sponsors, laid out row by row
const sponsorRows: Sponsor[][] = [
  [
    {
      name: "Berde Renewables",
      logoUrl: "/generated_images/sponsors/BERDE.png",
      url: "https://berderenewables.com",
      scale: 1.2,
    },
    {
      name: "San Miguel Global Power",
      logoUrl: "/generated_images/sponsors/SMGP.png",
      url: "https://www.smcglobalpower.com.ph/?p=1",
    },
    {
      name: "Huawei",
      logoUrl: "/generated_images/sponsors/huawei.png",
      url: "https://www.huawei.com/en/",
      scale: 1.2,
    },
  ],
  [
    {
      name: "Buskowitz Energy",
      logoUrl: "/generated_images/sponsors/BUSKO.png",
      url: "https://www.buskowitz.com",
      scale: 1.3,
    },
    {
      name: "Peak Energy",
      logoUrl: "/generated_images/sponsors/peak.png",
      url: "https://www.peakenergy.asia/",
      scale: 1.1,
    },
    {
      name: "Jinko Solar",
      logoUrl: "/generated_images/sponsors/JINKO.jpeg",
      url: "https://www.jinkessolar.com/",
      scale: 2,
    },
  ],
  [
    {
      name: "The Lantau Group",
      logoUrl: "/generated_images/sponsors/TLG.jpg",
      url: "https://www.lantaugroup.com",
      scale: 1.1,
    },
    {
      name: "GEOINNOVATIVE",
      logoUrl: "/generated_images/sponsors/GeoInnovative.png",
      url: "https://www.geoinnovative.com/",
      scale: 1.6,
    },
    {
      name: "ALSONS POWER GROUP",
      logoUrl: "/generated_images/sponsors/alson.jpg",
      url: "https://alsonspower.com/",
      scale: 1.3,
    },
  ],
  [
    {
      name: "FDC Retail Electricity Sales Corporation",
      logoUrl: "/generated_images/sponsors/fdcre.png",
      url: "https://fdcutilities.com/core-business/retail-electricity-supply/",
      scale: 2.3,
    },
    {
      name: "FDC Green Energy Corp.",
      logoUrl: "/generated_images/sponsors/fdcge.png",
      url: "https://fdcutilities.com/",
      scale: 1.6,
    },
    { name: "Fluence", logoUrl: "/generated_images/supporters/FLUENCE.png", url: "https://fluenceenergy.com" },
  ],
  [
    { name: "Trees", 
      logoUrl: "/generated_images/supporters/TREES.png", 
      url: "https://trees-kaltimex.com.ph", 
      scale: 1.2,
    },
    { name: "GAC", 
      logoUrl: "/generated_images/supporters/GAC.png", 
      url: "https://www.gac.com/philippines",
      scale: 1.2,
    },
    { name: "Upgrade Energy Philippines", 
      logoUrl: "/generated_images/supporters/ugep.png", 
      url: "https://ugep-energy.com/", 
      scale: 1.1 },
  ],
  [
    { name: "ZNShine Solar", 
      logoUrl: "/generated_images/sponsors/ZNSHINE.jpeg", 
      url: "https://www.znshinesolar.com", 
      scale: 1.1 
    }
  ]
];

function LogoCard({
  name,
  logoUrl,
  url,
  scale,
  size = "default",
}: Sponsor & { size?: "default" | "large" }) {
  const cardContent = (
    <div
      className={
        size === "large"
          ? "bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-4 sm:p-6 md:p-8 h-28 sm:h-40 md:h-48 w-40 sm:w-64 md:w-80 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1"
          : "bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-2 sm:p-3 md:p-4 h-16 sm:h-24 md:h-28 w-24 sm:w-36 md:w-44 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1"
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

export function ConfirmedSponsors() {
  return (
    <section id="confirmed-sponsors" className="pt-24 pb-0 bg-background">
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
            Sponsors
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-col items-center gap-3 sm:gap-4 md:gap-6"
        >
          <div className="mb-4 md:mb-6">
            <LogoCard
              name={firstGenSponsor.name}
              logoUrl={firstGenSponsor.logoUrl}
              url={firstGenSponsor.url}
              scale={firstGenSponsor.scale}
              size="large"
            />
          </div>
          {sponsorRows.map((row, rowIndex) => (
            <div
              key={rowIndex}
              className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6"
            >
              {row.map((sponsor) => (
                <LogoCard
                  key={sponsor.logoUrl}
                  name={sponsor.name}
                  logoUrl={sponsor.logoUrl}
                  url={sponsor.url}
                  scale={sponsor.scale}
                />
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}