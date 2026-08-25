import { motion } from "framer-motion";
import smgp from "@assets/generated_images/sponsors/SMGP.png";
import berde from "@assets/generated_images/sponsors/BERDE.png";
import tlg from "@assets/generated_images/sponsors/TLG.jpg";

interface Sponsor {
  name: string;
  logoUrl: string;
}

const confirmedSponsors: Sponsor[] = [
  { name: "San Miguel Global Power", logoUrl: smgp },
  { name: "Berde Renewables", logoUrl: berde },
  { name: "The Lantau Group", logoUrl: tlg },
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

export function ConfirmedSponsors() {
  return (
    <section id="confirmed-sponsors" className="py-24 bg-background">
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
            Confirmed Sponsors
          </motion.h2>
        </div>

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
      </div>
    </section>
  );
}