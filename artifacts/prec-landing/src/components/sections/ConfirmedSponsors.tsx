import { motion } from "framer-motion";

interface Sponsor {
  name: string;
  logoUrl: string;
  url?: string;
  scale?: number;
}

type CardSize = "default" | "medium" | "large" | "xl";

// TIER 1 — extra large, alone on the first row
const firstGenSponsor: Sponsor = {
  name: "First Gen",
  logoUrl: "/generated_images/sponsors/FGencopy.png",
  url: "https://www.firstgen.com.ph",
  scale: 1.2,
};

// TIER 2 — large, 2nd row (only these two)
const largeSponsors: Sponsor[] = [
  {
    name: "San Miguel Global Power",
    logoUrl: "/generated_images/sponsors/SMGP.png",
    url: "https://www.smcglobalpower.com.ph/?p=1",
    scale: 1.1,
  },
  {
    name: "Berde Renewables",
    logoUrl: "/generated_images/sponsors/BERDE.png",
    url: "https://berderenewables.com",
    scale: 1.2,
  },
  {
    name: "Tata Consultancy Services",
    logoUrl: "/generated_images/sponsors/tata.jpg",
    url: "https://www.tcs.com",
    scale: 1.2,
  },
];

// TIER 3 — medium, 3rd row
const mediumSponsors: Sponsor[] = [
  {
    name: "Buskowitz Energy",
    logoUrl: "/generated_images/sponsors/BUSKO.png",
    url: "https://www.buskowitz.com",
    scale: 1.5,
  },
  {
    name: "Peak Energy",
    logoUrl: "/generated_images/sponsors/peak.png",
    url: "https://www.peakenergy.asia/",
    scale: 1.2,
  },
  {
    name: "Total Energies",
    logoUrl: "/generated_images/sponsors/totalenergy.webp",
    url: "https://totalenergies.com",
    scale: 1.5,
  },
];

// TIER 4 — everyone else (standard size). Just keep adding sponsors to this
// flat list; they are automatically split into rows of REMAINING_PER_ROW.
const REMAINING_PER_ROW = 5;

const remainingSponsors: Sponsor[] = [
  {
    name: "Huawei",
    logoUrl: "/generated_images/sponsors/huawei.png",
    url: "https://www.huawei.com/en/",
    scale: 1.2,
  },
  {
    name: "Jinko Solar",
    logoUrl: "/generated_images/sponsors/JINKO.jpeg",
    url: "https://www.jinkessolar.com/",
    scale: 2.2,
  },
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
  {
    name: "Upgrade Energy Philippines",
    logoUrl: "/generated_images/supporters/ugep.png",
    url: "https://ugep-energy.com/",
    scale: 1.1,
  },
  {
    name: "ZNShine Solar",
    logoUrl: "/generated_images/sponsors/ZNSHINE.jpeg",
    url: "https://www.znshinesolar.com",
    scale: 1.1,
  },
  {
    name: "EA Drone",
    logoUrl: "/generated_images/sponsors/EA.jpg",
    url: "https://www.facebook.com/share/1GyW1gKHLe/",
    scale: 1.3,
  },
  {
    name: "Chomar Unitrade Services Co. Ltd.",
    logoUrl: "/generated_images/sponsors/chomar.png",
    url: "https://chomarunitrade.com/",
    scale: 1.2,
  },
  {
    name: "Fluke",
    logoUrl: "/generated_images/sponsors/fluke.png",
    url: "https://www.fluke.com/",
    scale: 1.1,
  },
  {
    name: "TCL",
    logoUrl: "/generated_images/sponsors/TCL.png",
    scale: 1.1,
  },
  {
    name: "Presidium",
    logoUrl: "/generated_images/sponsors/presidium.png",
    scale: 1.4,
  },
  {
    name: "Xcel",
    logoUrl: "/generated_images/sponsors/xcel.png",
    scale: 2.2,
  },
  {
    name: "Fluence",
    logoUrl: "/generated_images/supporters/FLUENCE.png",
    url: "https://fluenceenergy.com",
  },
  {
    name: "Trees",
    logoUrl: "/generated_images/supporters/TREES.png",
    url: "https://trees-kaltimex.com.ph",
    scale: 1.2,
  },
  {
    name: "GAC",
    logoUrl: "/generated_images/supporters/GAC.png",
    url: "https://www.gac.com/philippines",
    scale: 1.2,
  },
];

function chunk<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

const remainingRows: Sponsor[][] = chunk(remainingSponsors, REMAINING_PER_ROW);

const CARD_SIZE_CLASSES: Record<CardSize, string> = {
  // Tier 1: First Gen
  xl: "p-4 sm:p-6 md:p-8 h-28 sm:h-40 md:h-48 w-40 sm:w-64 md:w-80",
  // Tier 2: SMGP, Berde
  large: "p-3 sm:p-4 md:p-6 h-20 sm:h-32 md:h-36 w-32 sm:w-48 md:w-60",
  // Tier 3: Buskowitz, Peak, TotalEnergies (halfway between default and large)
  medium:
    "p-2.5 sm:p-3.5 md:p-5 h-[4.5rem] sm:h-28 md:h-32 w-28 sm:w-[10.5rem] md:w-52",
  // Tier 4: everyone else (standard size)
  default: "p-2 sm:p-3 md:p-4 h-16 sm:h-24 md:h-28 w-24 sm:w-36 md:w-44",
};

function LogoCard({
  name,
  logoUrl,
  url,
  scale,
  size = "default",
}: Sponsor & { size?: CardSize }) {
  const cardContent = (
    <div
      className={`bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 ${CARD_SIZE_CLASSES[size]}`}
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

function SponsorRow({
  sponsors,
  size = "default",
}: {
  sponsors: Sponsor[];
  size?: CardSize;
}) {
  return (
    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6">
      {sponsors.map((sponsor) => (
        <LogoCard
          key={sponsor.logoUrl}
          name={sponsor.name}
          logoUrl={sponsor.logoUrl}
          url={sponsor.url}
          scale={sponsor.scale}
          size={size}
        />
      ))}
    </div>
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
          {/* Tier 1: First Gen (xl) */}
          <div className="mb-4 md:mb-6">
            <LogoCard
              name={firstGenSponsor.name}
              logoUrl={firstGenSponsor.logoUrl}
              url={firstGenSponsor.url}
              scale={firstGenSponsor.scale}
              size="xl"
            />
          </div>

          {/* Tier 2: SMGP, Berde, TCS (large) */}
          <SponsorRow sponsors={largeSponsors} size="large" />

          {/* Tier 3: Buskowitz, Peak Energy, TotalEnergies (medium) */}
          <SponsorRow sponsors={mediumSponsors} size="medium" />

          {/* Tier 4: everyone else (default / standard), 5 per row */}
          {remainingRows.map((row, rowIndex) => (
            <SponsorRow key={rowIndex} sponsors={row} size="default" />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
