import { motion } from "framer-motion";
import { User } from "lucide-react";
import speaker1 from "@assets/generated_images/speaker-1sherwin.jpg";
import speaker2 from "@assets/generated_images/speaker-2mylene.png";
import speaker3 from "@assets/generated_images/speaker-3brahim.jpg";
import speaker5 from "@assets/generated_images/speaker-5ruth.jpg";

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
    company:
      "Ministry of Environment, Natural Resources and Energy (MENRE) - BARMM",
    image: speaker3,
  },
  {
    name: "Dir. Ruby B. De Guzman",
    title: "Assistant Director",
    company:
      "Department of Energy - Renewable Energy Management Bureau (DOE-REMB)",
    image: null,
  },
  {
    name: "Ms. Ruth Yu-Owen",
    title: "Renewable Energy and Energy Efficiency Chairperson",
    company: "European Chamber of Commerce of the Philippines (ECCP)",
    image: speaker5,
  },
  {
    name: "Ms. Liza V. Pangilinan",
    title: "Chief of the Technical Services Management Division",
    company:
      "Department of Energy - Renewable Energy Management Bureau (DOE-REMB)",
    image: null,
  },
  {
    name: "Asec. Romeo Montenegro",
    title: "Director for Investment Promotion and Public Affairs Office",
    company: "Mindanao Development Authority",
    image: null,
  },
  {
    name: "Dir. Ellen Joyce L. Suficienca",
    title: "Director of the Sustainability Office",
    company: "Bangko Sentral ng Pilipinas",
    image: null,
  },
  {
    name: "Ms. Rose Marie O. Mendoza, PHD",
    title: "Acting Director, Manufacturing Industries Service",
    company: "Board of Investments",
    image: null,
  },
  {
    name: "Atty. Jose M. Layug, JR.",
    title: "President",
    company: "Developers of Renewable Energy for AdvanceMent, Inc",
    image: null,
  },
  {
    name: "Atty. Richie Avigale Ramos-Pilares",
    title: "Assistant Corporate Secretary and Board Trustee",
    company: "Developers of Renewable Energy for Advancement, Inc.",
    image: null,
  },
  {
    name: "Mr. Dennis B. Jordan",
    title: "President and Chief Executive Officer",
    company: "MGEN Renewable Energy, Inc. and Terra Solar Philippines, Inc.",
    image: null,
  },
  {
    name: "Mr. Francis Giles B. Puno",
    title: "Director, Vice Chairman, President & Chief Operating Officer",
    company: "First Gen Corporation",
    image: null,
  },
  {
    name: "Engr. Arjon B. Valencia",
    title: "Manager for Corporate Planning and Communications",
    company:
      "Independent Electricity Market Operator of the Philippines (IEMOP)",
    image: null,
  },
  {
    name: "Mr. Eufemio C. Buluran, Jr.",
    title: "Manager, Regional Transmission Planning",
    company: "National Grid Corporation of the Philippines (NGCP)",
    image: null,
  },
  {
    name: "Mr. Ryan Jayson E. Bragais",
    title: "Planning Standards and Studies Special Supervisor",
    company: "National Grid Corporation of the Philippines (NGCP)",
    image: null,
  },
  {
    name: "Ar. Kristina Samantha Pobre",
    title: "Head of Sustainability",
    company: "Arthaland Corporation",
    image: null,
  },
  {
    name: "Ms. Sheila Trance",
    title: "Business Development Manager",
    company: "Australian Trade and Investment Commission",
    image: null,
  },
  {
    name: "Mr. Jose Uy III",
    title: "Head of Corporate Affairs",
    company: "Nestlé Philippines, Inc.",
    image: null,
  },
  {
    name: "Mr. Mario Lawrence C. Suelto",
    title: "Technical Coordinator, PHILGBC and ANZ/PH Program Manager",
    company: "Philippine Green Building Council",
    image: null,
  },
  {
    name: "Mr. Giancarlo Pocholo Enriquez",
    title: "Energy Program Lead",
    company: "The Climate Reality Project Philippines",
    image: null,
  },
  {
    name: "Engr. Job Jacob Gonzales",
    title: "Board Member",
    company: "Center for Renewable Energy and Sustainable Technology (CREST)",
    image: null,
  },
  {
    name: "Mr. Smitch C. Lim",
    title: "Energy Sector Leader; Partner, Strategy and Transactions",
    company: "SGV & Co.",
    image: null,
  },
  {
    name: "Mr. Kin Yu Lam",
    title: "Regional Application Engineering Leader",
    company: "Cargill Asia Pacific Holdings",
    image: null,
  },
  {
    name: "Mr. Andrew Koger",
    title: "Head of Business Development",
    company: "Green Tiger Markets",
    image: null,
  },
  {
    name: "Mr. Andy Chiu",
    title: "Sales Manager",
    company: "AndSolar Technology Co., Ltd.",
    image: null,
  },
];

export function Speakers() {
  return (
    <section id="speakers" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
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
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8 xl:gap-12">
          {speakers.map((speaker, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6 bg-slate-100 flex items-center justify-center border border-slate-200">
                {speaker.image ? (
                  <img
                    src={speaker.image}
                    alt={speaker.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-400">
                    <User className="w-24 h-24 stroke-[1.5]" />
                  </div>
                )}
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
