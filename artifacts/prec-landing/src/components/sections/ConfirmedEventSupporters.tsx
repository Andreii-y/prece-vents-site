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
import marcopolo from "@assets/generated_images/supporters/MarcoPolo.png";
import nikkoshi from "@assets/generated_images/supporters/Nikkoshi .png";
import packageworld from "@assets/generated_images/supporters/PackageWorld.png";
import smypc from "@assets/generated_images/supporters/SMYPC.jpg";

interface Supporter {
  name: string;
  logoUrl: string;
  scale?: number;
  url?: string;
}

const supporters: Supporter[] = [
  { name: "Aflow", logoUrl: aflow, url: "https://www.flowdigital.com/en/locations/philippines/ml1" },
  { name: "Asia Brewery", logoUrl: asiab, url: "https://asiabrewery.com" },
  { name: "Beeinfotech", logoUrl: beeif, scale: 1.6, url: "https://www.beeinfotech.ph" },
  { name: "DataOne", logoUrl: dataone, url:"https://www.data1asia.com" },
  { name: "Fluence", logoUrl: fluence, url:"https://fluenceenergy.com" },
  { name: "GAC", logoUrl: gac, url: "https://www.gac.com/philippines" },
  { name: "JM ProFreeze", logoUrl: jmprof, url: "https://www.jmprofreeze.com.ph" },
  { name: "LAC", logoUrl: lac, url: "https://www.leonieagricorp.com" },
  { name: "Megaworld", logoUrl: megaworld, url: "https://www.megaworldcorp.com" },
  { name: "Pacific", logoUrl: pacific, url: "https://pacificsynergyfb.com" },
  { name: "RFM", logoUrl: rfm, url: "https://www.rfmfoods.com/Home.aspx" },
  { name: "Rockwell", logoUrl: rockwell, url: "https://e-rockwell.com" },
  { name: "Trees", logoUrl: trees, url: "https://trees-kaltimex.com.ph" },
  { name: "URC", logoUrl: urc, url: "https://www.urc.com.ph" },
  { name: "WalterMart", logoUrl: waltermart, url: "https://www.waltermartdelivery.com.ph" },
  { name: "Marco Polo", logoUrl: marcopolo, url: "https://www.marcopolohotels.com/en/marco-polo-ortigas-manila" },
  { name: "Nikkoshi", logoUrl: nikkoshi, url: "https://nikkoshi.com.ph" },
  { name: "Package World", logoUrl: packageworld, url: "https://www.packageworldinc.com" },
  { name: "SMYPC", logoUrl: smypc, url: "https://smypc.com" }
];

function LogoCard({ name, logoUrl, scale, url }: Supporter) {
  const cardContent = (
    <div
      className="bg-white border border-border/60 shadow-sm rounded-xl flex items-center justify-center p-2 sm:p-3 md:p-4 h-16 sm:h-24 md:h-28 w-24 sm:w-36 md:w-44 transition-all duration-300 hover:shadow-md hover:border-primary/40 hover:-translate-y-1 overflow-hidden"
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
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={"Visit " + name + " website"}>
      {cardContent}
    </a>
  );
}



export function ConfirmedEventSupporters() {
  return (
    <section id="supporters" className="py-24 bg-background">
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
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Official Event Partners & Supporters
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 max-w-5xl mx-auto"
        >
          {supporters.map((supporter) => (
            <LogoCard
              key={supporter.logoUrl}
              name={supporter.name}
              logoUrl={supporter.logoUrl}
              scale={supporter.scale}
              url={supporter.url}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}