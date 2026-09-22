import { motion } from "framer-motion";
import aflow from "@assets/generated_images/supporters/AFLOW.png";
import asiab from "@assets/generated_images/supporters/AsiaBrewery.png";
import beeif from "@assets/generated_images/supporters/Beeinfotech.jpg";
import dataone from "@assets/generated_images/supporters/DataOne.PNG";
import fluence from "@assets/generated_images/supporters/FLUENCE.png";
import gac from "@assets/generated_images/supporters/GAC.png";
import jmprof from "@assets/generated_images/supporters/JMPROFREEZE.png";
import lac from "@assets/generated_images/supporters/LAC-384.webp";
import megaworld from "@assets/generated_images/supporters/MEGAWORLD.png";
import pacific from "@assets/generated_images/supporters/PACIFIC.png";
import rfm192Avif from "@assets/generated_images/supporters/RFM-192.avif";
import rfm384Avif from "@assets/generated_images/supporters/RFM-384.avif";
import rfm192Webp from "@assets/generated_images/supporters/RFM-192.webp";
import rfm384Webp from "@assets/generated_images/supporters/RFM-384.webp";
import rockwell from "@assets/generated_images/supporters/Rockwell.png";
import trees from "@assets/generated_images/supporters/TREES.png";
import urc from "@assets/generated_images/supporters/URC.png";
import waltermart from "@assets/generated_images/supporters/WALTERMART.png";
import marcopolo from "@assets/generated_images/supporters/MarcoPolo.png";
import nikkoshi from "@assets/generated_images/supporters/Nikkoshi .png";
import packageworld from "@assets/generated_images/supporters/PackageWorld-384.webp";
import smypc from "@assets/generated_images/supporters/SMYPC.jpg";
import keepital from "@assets/generated_images/supporters/keepital.jpg";
import power from "@assets/generated_images/supporters/powerPh.png";
import fessia from "@assets/generated_images/supporters/fessia.png";
import philreca from "@assets/generated_images/supporters/philreca-384.webp";
import iemop from "@assets/generated_images/supporters/IEMOP.png";
import cci from "@assets/generated_images/supporters/cci.jpg";
import proptech from "@assets/generated_images/supporters/proptech.jpg";
import jollibeegroup from "@assets/generated_images/supporters/Jollibee Group logo-384.webp";
import picc from "@assets/generated_images/supporters/picc.jpg";
import smfi from "@assets/generated_images/supporters/smfi.gif";
import ugep from "@assets/generated_images/supporters/ugep.png";

interface Supporter {
  name: string;
  logoUrl: string;
  scale?: number;
  url?: string;
  logoSrcSet?: string;
  logoAvifSrcSet?: string;
}

interface SupporterCategory {
  title: string;
  supporters: Supporter[];
  size?: "default" | "large" ;
}
const partners: Supporter[] = [
  { name: "PHILRECA", logoUrl: philreca, url: "https://web.philreca.org/", scale: 1.3 },
  { name: "IEMOP", logoUrl: iemop, url: "https://www.iemop.ph/", scale: 1.1 },
  { name: "CCI France Philippines", logoUrl: cci, url: "https://ccifrance-philippines.org/", scale: 1.3 },
  { name: "FESSIA", logoUrl: fessia, url: "https://fessia.org/" },
  { name: "PropTech Consortium of the Philippines", logoUrl: proptech, url: "https://www.proptech.ph/", scale: 1.2 },
  { name: "Keepital", logoUrl: keepital, url: "https://keepital.com", scale: 1.4 },
  { name: "Philippine Infrastructure & Construction Club", logoUrl: picc, url: "https://picc.com.ph/", scale: 1.3 },
];


const supporters: Supporter[] = [
  { name: "Jollibee Group", logoUrl: jollibeegroup, url: "https://www.jollibeegroup.com/", scale: 1.25 },
  { name: "San Miguel Foods", logoUrl: smfi, url: "https://www.sanmiguelfoods.com/", scale: 1.2 },
  { name: "Megaworld", logoUrl: megaworld, url: "https://www.megaworldcorp.com" },
  { name: "Rockwell", logoUrl: rockwell, url: "https://e-rockwell.com", scale: 1.5 },
  { name: "URC", logoUrl: urc, url: "https://www.urc.com.ph", scale: 1.7 },
  { name: "Asia Brewery", logoUrl: asiab, url: "https://asiabrewery.com", scale: 1.6 },
  {
    name: "RFM",
    logoUrl: rfm384Webp,
    logoSrcSet: `${rfm192Webp} 192w, ${rfm384Webp} 384w`,
    logoAvifSrcSet: `${rfm192Avif} 192w, ${rfm384Avif} 384w`,
    url: "https://www.rfmfoods.com/Home.aspx",
  },
  {
    name: "Marco Polo",
    logoUrl: marcopolo,
    url: "https://www.marcopolohotels.com/en/marco-polo-ortigas-manila",
  },
  { name: "WalterMart", logoUrl: waltermart, url: "https://www.waltermartdelivery.com.ph" },
  { name: "Fluence", logoUrl: fluence, url: "https://fluenceenergy.com" },
  { name: "GAC", logoUrl: gac, url: "https://www.gac.com/philippines" },
  { name: "Aflow", logoUrl: aflow, url: "https://www.flowdigital.com/en/locations/philippines/ml1" },
  { name: "Beeinfotech", logoUrl: beeif, url: "https://www.beeinfotech.ph", scale: 2.4 },
  { name: "DataOne", logoUrl: dataone, url: "https://www.data1asia.com" },
  { name: "JM ProFreeze", logoUrl: jmprof, url: "https://www.jmprofreeze.com.ph" },
  { name: "LAC", logoUrl: lac, url: "https://www.leonieagricorp.com", scale: 1.8 },
  { name: "Pacific", logoUrl: pacific, url: "https://pacificsynergyfb.com", scale: 1.2 },
  { name: "Trees", logoUrl: trees, url: "https://trees-kaltimex.com.ph", scale: 1.2 },
  { name: "Nikkoshi", logoUrl: nikkoshi, url: "https://nikkoshi.com.ph", scale: 1.2 },
  { name: "Package World", logoUrl: packageworld, url: "https://www.packageworldinc.com", scale: 1.2 },
  { name: "SMYPC", logoUrl: smypc, url: "https://smypc.com" },
  { name: "Upgrade Energy Philippines", logoUrl: ugep, url: "https://ugep-energy.com/", scale: 1.1 },
];

const mediaPartners: Supporter[] = [
  {
    name: "Power Philippines",
    logoUrl: power,
    url: "https://www.powerphilippines.com",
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
  logoSrcSet,
  logoAvifSrcSet,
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
      <picture className="flex h-full w-full items-center justify-center">
        {logoAvifSrcSet && (
          <source type="image/avif" srcSet={logoAvifSrcSet} sizes="176px" />
        )}
        <img
          src={logoUrl}
          srcSet={logoSrcSet}
          sizes={size === "large" ? "320px" : "176px"}
          alt={name}
          width="384"
          height="192"
          loading="lazy"
          decoding="async"
          className="max-h-full max-w-full object-contain"
          style={scale ? { transform: `scale(${scale})` } : undefined}
        />
      </picture>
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
                  logoSrcSet={supporter.logoSrcSet}
                  logoAvifSrcSet={supporter.logoAvifSrcSet}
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
/*
 * Duplicate component copy accidentally appended by an interrupted edit.
 * Kept inert temporarily so the valid implementation above remains unchanged.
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
import keepital from "@assets/generated_images/supporters/keepital.jpg";
import power from "@assets/generated_images/supporters/powerPh.png";
import fessia from "@assets/generated_images/supporters/fessia.png";
import philreca from "@assets/generated_images/supporters/philreca.png";
import iemop from "@assets/generated_images/supporters/IEMOP.png";
import cci from "@assets/generated_images/supporters/cci.jpg";
import proptech from "@assets/generated_images/supporters/proptech.jpg";
import jollibeegroup from "@assets/generated_images/supporters/Jollibee Group logo.png";
import picc from "@assets/generated_images/supporters/picc.jpg";
import smfi from "@assets/generated_images/supporters/smfi.gif";
import ugep from "@assets/generated_images/supporters/ugep.png";

interface Supporter {
  name: string;
  logoUrl: string;
  scale?: number;
  url?: string;
}

interface SupporterCategory {
  title: string;
  supporters: Supporter[];
  size?: "default" | "large" ;
}
const partners: Supporter[] = [
  { name: "PHILRECA", logoUrl: philreca, url: "https://web.philreca.org/", scale: 1.3 },
  { name: "IEMOP", logoUrl: iemop, url: "https://www.iemop.ph/", scale: 1.1 },
  { name: "CCI France Philippines", logoUrl: cci, url: "https://ccifrance-philippines.org/", scale: 1.3 },
  { name: "FESSIA", logoUrl: fessia, url: "https://fessia.org/" },
  { name: "PropTech Consortium of the Philippines", logoUrl: proptech, url: "https://www.proptech.ph/", scale: 1.2 },
  { name: "Keepital", logoUrl: keepital, url: "https://keepital.com", scale: 1.4 },
  { name: "Philippine Infrastructure & Construction Club", logoUrl: picc, url: "https://picc.com.ph/", scale: 1.3 },
];


const supporters: Supporter[] = [
  { name: "Jollibee Group", logoUrl: jollibeegroup, url: "https://www.jollibeegroup.com/", scale: 1.25 },
  { name: "San Miguel Foods", logoUrl: smfi, url: "https://www.sanmiguelfoods.com/", scale: 1.2 },
  { name: "Megaworld", logoUrl: megaworld, url: "https://www.megaworldcorp.com" },
  { name: "Rockwell", logoUrl: rockwell, url: "https://e-rockwell.com", scale: 1.5 },
  { name: "URC", logoUrl: urc, url: "https://www.urc.com.ph", scale: 1.7 },
  { name: "Asia Brewery", logoUrl: asiab, url: "https://asiabrewery.com", scale: 1.6 },
  { name: "RFM", logoUrl: rfm, url: "https://www.rfmfoods.com/Home.aspx" },
  {
    name: "Marco Polo",
    logoUrl: marcopolo,
    url: "https://www.marcopolohotels.com/en/marco-polo-ortigas-manila",
  },
  { name: "WalterMart", logoUrl: waltermart, url: "https://www.waltermartdelivery.com.ph" },
  { name: "Fluence", logoUrl: fluence, url: "https://fluenceenergy.com" },
  { name: "GAC", logoUrl: gac, url: "https://www.gac.com/philippines" },
  { name: "Aflow", logoUrl: aflow, url: "https://www.flowdigital.com/en/locations/philippines/ml1" },
  { name: "Beeinfotech", logoUrl: beeif, url: "https://www.beeinfotech.ph", scale: 2.4 },
  { name: "DataOne", logoUrl: dataone, url: "https://www.data1asia.com" },
  { name: "JM ProFreeze", logoUrl: jmprof, url: "https://www.jmprofreeze.com.ph" },
  { name: "LAC", logoUrl: lac, url: "https://www.leonieagricorp.com", scale: 1.8 },
  { name: "Pacific", logoUrl: pacific, url: "https://pacificsynergyfb.com", scale: 1.2 },
  { name: "Trees", logoUrl: trees, url: "https://trees-kaltimex.com.ph", scale: 1.2 },
  { name: "Nikkoshi", logoUrl: nikkoshi, url: "https://nikkoshi.com.ph", scale: 1.2 },
  { name: "Package World", logoUrl: packageworld, url: "https://www.packageworldinc.com", scale: 1.2 },
  { name: "SMYPC", logoUrl: smypc, url: "https://smypc.com" },
  { name: "Upgrade Energy Philippines", logoUrl: ugep, url: "https://ugep-energy.com/", scale: 1.1 },
];

const mediaPartners: Supporter[] = [
  {
    name: "Power Philippines",
    logoUrl: power,
    url: "https://www.powerphilippines.com",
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
*/