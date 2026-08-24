import { motion } from "framer-motion";
import aflow from "@assets/generated_images/supporters/AFLOW.png";
import asiab from "@assets/generated_images/supporters/AsiaBrewery.png";
import beeif from "@assets/generated_images/supporters/Beeinfotech.jpg";
import dataone from "@assets/generated_images/supporters/DataOne.PNG";
import fluence from "@assets/generated_images/supporters/FLUENCE.png";
import gac from "@assets/generated_images/supporters/GAC.png";
import jmprof from "@assets/generated_images/supporters/JMPROFREEZE.png";
import lac from "@assets/generated_images/supporters/LAC.png";
import megaworld from "@assets/generated_images/supporters/MEGAWORLD.png";
import pacific from "@assets/generated_images/supporters/PACIFIC.png";
import rfm from "@assets/generated_images/supporters/RFM.png";
import rockwell from "@assets/generated_images/supporters/Rockwell.png";
import trees from "@assets/generated_images/supporters/TREES.png";
import urc from "@assets/generated_images/supporters/URC.png";
import waltermart from "@assets/generated_images/supporters/WALTERMART.png";

interface Supporter {
  name: string;
  logoUrl: string;
  scale?: number;
}

const allSupporters: Supporter[] = [
  {
    name: "Aflow",
    logoUrl: aflow,
  },
  {
    name: "Asia Brewery",
    logoUrl: asiab,
  },
  {
    name: "Beeinfotech",
    logoUrl: beeif,
    scale: 1.6,
  },
  {
    name: "DataOne",
    logoUrl: dataone,
  },
  {
    name: "Fluence",
    logoUrl: fluence,
  },
  {
    name: "GAC",
    logoUrl: gac,
  },
  {
    name: "JM ProFreeze",
    logoUrl: jmprof,
  },
  {
    name: "LAC",
    logoUrl: lac,
  },
  {
    name: "Megaworld",
    logoUrl: megaworld,
  },
  {
    name: "Pacific",
    logoUrl: pacific,
  },
  {
    name: "RFM",
    logoUrl: rfm,
  },
  {
    name: "Rockwell",
    logoUrl: rockwell,
  },
  {
    name: "Trees",
    logoUrl: trees,
  },
  {
    name: "URC",
    logoUrl: urc,
  },
  {
    name: "WalterMart",
    logoUrl: waltermart,
  },
];

function LogoCard({
  name,
  logoUrl,
  size = "default",
  scale,
}: Supporter & { size?: "default" | "large" }) {
  return (
    <div
      className={
        size === "large"
          ? "bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-4 sm:p-6 md:p-8 h-28 sm:h-40 md:h-48 w-40 sm:w-64 md:w-80 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1"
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
}

export function Supporters() {
  return (
    <section id="supporters" className="py-24 bg-background">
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
            Confirmed Event Supporters
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          {allSupporters.map((supporter) => (
            <LogoCard
              key={supporter.logoUrl}
              name={supporter.name}
              logoUrl={supporter.logoUrl}
              scale={supporter.scale}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
