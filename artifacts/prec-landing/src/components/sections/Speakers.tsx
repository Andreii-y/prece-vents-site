import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

import speaker1 from "@assets/generated_images/speaker-1sherwin.jpg";
import speaker2 from "@assets/generated_images/speaker-2mylene.png";
import speaker3 from "@assets/generated_images/speaker-3brahim.jpg";
import speaker4 from "@assets/generated_images/speaker-1sherwin.jpg";
import speaker5 from "@assets/generated_images/speaker-5ruth.jpg";
import speaker6 from "@assets/generated_images/speaker-1sherwin.jpg";

const speakers = [
  {
    name: "Senator Win Gatchalian",
    title: "Chairman",
    company: "Senate Committee on Ways and Means",
    image: speaker1,
  },
  {
    name: "Usec. Mylene Celestino Capongcol",
    title: "Undersecretary",
    company: "Department of Energy",
    image: speaker2,
  },
  {
    name: "Minister Akmad A. Brahim",
    title: "Minister",
    company: "Ministry of Environment, Natural Resources and Energy (MENRE) - BARMM",
    image: speaker3,
  },
  {
    name: "Dir. Ruby B. De Guzman",
    title: "Assistant Director",
    company: "Department of Energy - Renewable Energy Management Bureau (DOE-REMB)",
    image: speaker4,
  },
  {
    name: "Ms. Ruth Yu-Owen",
    title: "Renewable Energy and Energy Efficiency Chairperson",
    company: "European Chmaber of the Philippines - ECCP",
    image: speaker5,
  },
  {
    name: "Ms. Liza V. Pangilinan",
    title: "Chief of the Technical Services Management Division",
    company: "Department of Energy - Renewable Energy Management Bureau (DOE-REMB)",
    image: speaker6,
  },
  {
    name: "Asec. Romeo Montenegro",
    title: "Director for Investment Promotion and Public Affairs Office",
    company: "Mindanao Development Authority",
    image: speaker6,
  },
  {
    name: "Dir. Ellen Joyce L. Suficienca",
    title: "Director of the Sustainability Office",
    company: "Bangko Sentral ng Pilipinas",
    image: speaker6,
  },
  {
    name: "Ms. Rose Marie O. Mendoza, PHD",
    title: "Acting Director, Manufacturing Industries Service",
    company: "Board of Investments",
    image: speaker6,
  },
  {
    name: "Atty. Jose M. Layug, JR.",
    title: "President",
    company: "Developers of Renewable Energy for AdvanceMent, Inc",
    image: speaker6,
  },
  {
    name: "Atty. Richie Avigale Ramos-Pilares",
    title: "Assistant Corporate Secretary and Board Trustee",
    company: "Developers of Renewable Energy for AdvanceMent, Inc",
    image: speaker6,
  },
  {
    name: "Mr. Dennis B. Jordan",
    title: "President ang Chief Executive Officer",
    company: "MGEN Renewable Energy, Inc. and Terra Solar Philippines, Inc.",
    image: speaker6,
  },
  {
    name: "Mr. Francis Giles B. Puno",
    title: "Director, Vice Chairman, President & Chief Operating Officer",
    company: "First Gen Corporation",
    image: speaker6,
  },
  {
    name: "Engr. Arjon B. Valencia",
    title: "Manager for Corporate Planning and Communications",
    company: "Independent Electricity Market Operator of the Philippines (IEMOP)",
    image: speaker6,
  },
  {
    name: "Mr. Eufemio C. Buluran, Jr.",
    title: "Manager, Regional Transmission Planning",
    company: "National Grid Corporation of the Philippines (NGCP)",
    image: speaker6,
  },
  {
    name: "Mr. Ryan Jayson E. Bragais",
    title: "Planning Standards and Studies Special Supervisor",
    company: "National Grid Corporation of the Philippines (NGCP)",
    image: speaker6,
  },
  {
    name: "Ar. Kristina Samantha Pobre",
    title: "Head of Sustainability",
    company: "Arthaland Corporation",
    image: speaker6,
  },
  {
    name: "Ms. Sheila Trance",
    title: "Business Development Manager",
    company: "Australian Trade and Investment Commission",
    image: speaker6,
  },
  {
    name: "Mr. Jose Uy III",
    title: "Head of Corporate Affairs",
    company: "Nestlé Philippines, Inc.",
    image: speaker6,
  },
  {
    name: "Mr. Mario Lawrence C. Suelto",
    title: "Technical Coordinator, PHILGBC and ANZ/PH Program Manager",
    company: "Philippine Green Building Council",
    image: speaker6,
  },
  {
    name: "Mr. Giancarlo Pocholo Enriquez",
    title: "Energy Program Lead",
    company: "The Climate Reality Project Philippines",
    image: speaker6,
  },
  {
    name: "Engr. Job Jacob Gonzales",
    title: "Board Member",
    company: "Center for Renewable Energy and Sustainable Technology (CREST)",
    image: speaker6,
  },
  {
    name: "Mr. Smitch C. Lim",
    title: "Energy Sector Leader; Partner, Strategy and Transactions",
    company: "SGV & Co.",
    image: speaker6,
  },
  {
    name: "Mr. Kin Yu Lam",
    title: "Regional Application Engineering Leader",
    company: "Cargill Asia Pacific Holdings",
    image: speaker6,
  },
  {
    name: "Mr. Andrew Koger",
    title: "Head of Business Development",
    company: "Green Tiger Markets",
    image: speaker6,
  },
  {
    name: "Mr. Andy Chiu",
    title: "Sales Manager",
    company: "AndSolar Technology Co., Ltd.",
    image: speaker6,
  },
];

export function Speakers() {
  return (
    <section id="speakers" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-12 h-[2px] bg-secondary"></div>
            <span className="text-secondary font-bold uppercase tracking-widest text-sm">
              Industry Leaders
            </span>
            <div className="w-12 h-[2px] bg-secondary"></div>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Previous Event Speakers
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Learn directly from the visionaries, policymakers, and technical
            experts driving the transition to clean energy in the region.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
          {speakers.map((speaker, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6 bg-muted">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />

                {/* Overlay gradient for text readability if we wanted text over image, 
                    but we're placing it below. We'll add a subtle overlay for the hover effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-teal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white text-dark-teal flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-white"
                    aria-label={`LinkedIn profile for ${speaker.name}`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              <div className="text-center px-4">
                <h3 className="text-xl font-display font-bold text-foreground mb-1">
                  {speaker.name}
                </h3>
                <p className="text-primary font-medium mb-1">{speaker.title}</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wide">
                  {speaker.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
