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
  { image: winGatchalian, name: "Sen. Win Gatchalian" },
  {
    image: myleneCapongcol,
    name: "Usec. Mylene Celestino Capongcol — Department of Energy",
  },
  {
    image: akmadBrahim,
    name: "Minister Akmad A. Brahim — Ministry of Environment, Natural Resources and Energy (MENRE-BARMM)",
  },
  {
    image: rubyDeGuzman,
    name: "Dir. Ruby B. De Guzman — Department of Energy (REMB)",
  },
  {
    image: ruthYuOwen,
    name: "Ms. Ruth Yu-Owen — ECCP (European Chamber of Commerce of the Philippines)",
  },
  {
    image: lizaPangilinan,
    name: "Ms. Liza V. Pangilinan — Department of Energy (REMB)",
  },
  {
    image: romeoMontenegro,
    name: "Asec. Romeo Montenegro — Mindanao Development Authority",
  },
  {
    image: ellenJoyceSuficiencia,
    name: "Dir. Ellen Joyce L. Suficiencia — Bangko Sentral ng Pilipinas",
  },
  {
    image: roseMarieMendoza,
    name: "Dr. Rose Marie Mendoza — Philippine Board of Investments",
  },
  {
    image: joseLayug,
    name: "Atty. Jose M. Layug Jr. — DREAM (Developers of Renewable Energy for Advancement)",
  },
  {
    image: richieAvigaleRamosPilares,
    name: "Atty. Richie Avigale Ramos Pilares — DREAM",
  },
  {
    image: dennisJordan,
    name: "Dennis B. Jordan — Meralco PowerGen Corporation",
  },
  { image: gilesPuno, name: "Mr. Giles B. Puno — First Gen" },
  {
    image: arjonValencia,
    name: "Engr. Arjon B. Valencia — Independent Electricity Market Operator of the Philippines, Inc. (IEMOP)",
  },
  {
    image: eufemioBuluran,
    name: "Mr. Eufemio C. Buluran Jr. — National Grid Corporation of the Philippines",
  },
  {
    image: ryanBragais,
    name: "Mr. Ryan Jayson E. Bragais — National Grid Corporation of the Philippines",
  },
  {
    image: kristinaPobre,
    name: "Ar. Kristina Samantha Pobre — Arthaland Corporation",
  },
  {
    image: sheilaTrance,
    name: "Ms. Sheila Trance — Austrade (Australian Embassy)",
  },
  { image: joseUyIII, name: "Mr. Jose Uy III — Nestlé Philippines" },
  {
    image: marioSuelto,
    name: "Mr. Mario Lawrence C. Suelto — Philippine Green Building Council",
  },
  {
    image: giancarloEnriquez,
    name: "Mr. Giancarlo Pocholo Enriquez — The Climate Reality Project Philippines",
  },
  {
    image: jobJacobGonzales,
    name: 'Engr. Job Jacob "JJ" Gonzales — Center for Renewable Energy and Sustainable Technology (CREST)',
  },
  { image: smithLim, name: "Mr. Smith C. Lim — SGV & Co." },
  { image: kinYuLam, name: "Mr. Kin Yu Lam — Cargill Bioindustrial" },
  { image: andrewKoger, name: "Mr. Andrew Koger — Green Tiger Markets" },
  { image: andyChiu, name: "Mr. Andy Chiu — AndSolar Technology Co., Ltd." },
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
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-8">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.image}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group flex-none basis-[calc(50%-8px)] sm:basis-[calc(50%-12px)] md:basis-[calc(33.333%-21.33px)] lg:basis-[calc(25%-24px)]"
            >
              <div className="relative aspect-square overflow-hidden rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
                {speaker.image ? (
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    width="400"
                    height="400"
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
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
