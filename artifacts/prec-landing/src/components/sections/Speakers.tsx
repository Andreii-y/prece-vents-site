import { motion } from "framer-motion";
import { User } from "lucide-react";
import winGatchalian from "@assets/Speakers_Images/1.-SENATOR-WIN-GATCHALIAN.png";
import myleneCapongcol from "@assets/Speakers_Images/2.-Usec.-Mylene-Celestino-Capongcol-Department-of-Energy.png";
import akmadBrahim from "@assets/Speakers_Images/3.-Minister-Akmad-A.-Brahim-Ministry-of-Environment-Natural-Resources-and-Energy-MENRE-BARMM.png";
import rubyDeGuzman from "@assets/Speakers_Images/4.-Dir.-Ruby-B.-De-Guzman-Department-of-Energy-REMB-Confirmed.png";
import ruthYuOwen from "@assets/Speakers_Images/5.-Ms.-Ruth-Yu-Owen-ECCP-European-Chamber-of-Commerce-of-The-Philippines.png";
import lizaPangilinan from "@assets/Speakers_Images/6.-Ms.-Liza-V.-Pangilinan-Department-of-Energy-REMB.png";
import romeoMontenegro from "@assets/Speakers_Images/7.-Asec.-Romeo-Montenegro-Mindanao-Development-Authority.png";
import ellenJoyceSuficiencia from "@assets/Speakers_Images/8.-Dir.-Ellen-Joyce-L.-Suficiencia-Bangko-Sentral-ng-Pilipinas.png";
import roseMarieMendoza from "@assets/Speakers_Images/9.-Dr.-Rose-Marie-Mendoza-Philippine-Board-of-Investments.png";
import joseLayug from "@assets/Speakers_Images/10.-Atty.-Jose-M.-Layug-Jr.-DREAM-Developers-Of-Renewable-Energy-For-Advancement.png";
import richieAvigaleRamosPilares from "@assets/Speakers_Images/11.-Atty.-Richie-Avigale-Ramos-Pilares-DREAM-Developers-Of-Renewable-Energy-For-Advancement.png";
import dennisJordan from "@assets/Speakers_Images/12.-Dennis-B.-Jordan-Meralco-PowerGen-Corporation.png";
import gilesPuno from "@assets/Speakers_Images/13.-Mr.-Giles-B.-Puno-First-Gen.png";
import arjonValencia from "@assets/Speakers_Images/14.-Engr.-Arjon-B.-Valencia-Independent-Electricity-Market-Operator-of-the-Philippines-Inc.-IEMOP.png";
import eufemioBuluran from "@assets/Speakers_Images/15.-Mr.-Eufemio-C.-Buluran-Jr.-National-Grid-Corporation-Of-The-Philippines-Confirmed.png";
import ryanBragais from "@assets/Speakers_Images/16.-Mr.-Ryan-Jayson-E.-Bragais-National-Grid-Corporation-of-The-Philippines.png";
import kristinaPobre from "@assets/Speakers_Images/17.-Ar.-Kristina-Samantha-Pobre-Arthaland-Corporation.png";
import sheilaTrance from "@assets/Speakers_Images/18.-Ms.-Sheila-Trance-Austrade-Australian-Embassy.png";
import joseUyIII from "@assets/Speakers_Images/19.-Mr.-Jose-Uy-III-Nestle-Philippines.png";
import marioSuelto from "@assets/Speakers_Images/20.-Mr.-Mario-Lawrence-C-Suelto-Philippine-Green-Building-Council.png";
import giancarloEnriquez from "@assets/Speakers_Images/21.-Mr.-Giancarlo-Pocholo-Enriquez-The-Climate-Reality-Project-Philippines.png";
import jobJacobGonzales from "@assets/Speakers_Images/22.-Engr.-Job-Jacob-JJ-Gonzales-Center-for-Renewable-Energy-and-Sustainable-Technology-CREST.png";
import smithLim from "@assets/Speakers_Images/23.-Mr.-Smith-C.-Lim-SGV-Co.png";
import kinYuLam from "@assets/Speakers_Images/24.-Mr.-Kin-Yu-Lam-Cargill-Bioindustrial.png";
import andrewKoger from "@assets/Speakers_Images/25.-Mr.-Andrew-Koger-Green-Tiger-Markets.png";
import andyChiu from "@assets/Speakers_Images/26.-Mr.-Andy-Chiu-AndSolar-Technology-Co.-Ltd.png";

const speakers = [
  {
    image: winGatchalian,
  },
  {
    image: myleneCapongcol,
  },
  {
    image: akmadBrahim,
  },
  {
    image: rubyDeGuzman,
  },
  {
    image: ruthYuOwen,
  },
  {
    image: lizaPangilinan,
  },
  {
    image: romeoMontenegro,
  },
  {
    image: ellenJoyceSuficiencia,
  },
  {
    image: roseMarieMendoza,
  },
  {
    image: joseLayug,
  },
  {
    image: richieAvigaleRamosPilares,
  },
  {
    image: dennisJordan,
  },
  {
    image: gilesPuno,
  },
  {
    image: arjonValencia,
  },
  {
    image: eufemioBuluran,
  },
  {
    image: ryanBragais,
  },
  {
    image: kristinaPobre,
  },
  {
    image: sheilaTrance,
  },
  {
    image: joseUyIII,
  },
  {
    image: marioSuelto,
  },
  {
    image: giancarloEnriquez,
  },
  {
    image: jobJacobGonzales,
  },
  {
    image: smithLim,
  },
  {
    image: kinYuLam,
  },
  {
    image: andrewKoger,
  },
  {
    image: andyChiu,
  },
];
export function Speakers() {
  return (
    <section id="speakers" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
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
            Previous Event Speakers
          </motion.h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.image}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
                {speaker.image ? (
                  <img
                    src={speaker.image}
                    alt={`Previous event speaker ${index + 1}`}
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full aspect-square flex flex-col items-center justify-center text-slate-400">
                    <User className="w-24 h-24 stroke-[1.5]" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
