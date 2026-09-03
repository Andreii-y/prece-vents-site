import { motion } from "framer-motion";
import {
  Handshake,
  LockKeyhole,
  MessagesSquare,
  Presentation,
  Store,
  type LucideIcon,
} from "lucide-react";

const experiences: Array<{
  label: string;
  description: string;
  icon: LucideIcon;
}> = [
  {
    label: "Exclusivity",
    description:
      "Be one of the chosen few to filter quality information from like-minded people.",
    icon: LockKeyhole,
  },
  {
    label: "Presentation and Product Demonstration",
    description:
      "Introduce and demonstrate your products and services to high level industry leaders and decision-makers.",
    icon: Presentation,
  },
  {
    label: "Panel Discussions",
    description:
      "Be informed and inspired as you listen to industry experts, leaders, and company decision-makers talk about relevant material.",
    icon: MessagesSquare,
  },
  {
    label: "Booths",
    description:
      "Showcase your products, solutions, and services to high-level industry leaders and decision-makers.",
    icon: Store,
  },
  {
    label: "Networking and Business Meetings",
    description:
      "Form business relationships; recognize, create, or act upon business opportunities, share information and seek potential partners for ventures.",
    icon: Handshake,
  },
];

export function ExperienceMore() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <div className="h-1 w-[120px] bg-[#002b49] mx-auto mb-6" />
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
            Experience More Than a Conference
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            The conference offers opportunities to learn, connect, discover new
            technologies, and build valuable business relationships.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 max-w-7xl mx-auto">
          {experiences.map((experience, index) => {
            const Icon = experience.icon;
            return (
              <motion.article
                key={experience.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="text-center"
              >
                <div className="w-20 h-20 mx-auto rounded-full bg-[#002b49] text-white flex items-center justify-center shadow-lg">
                  <Icon className="w-9 h-9" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 text-lg font-display font-bold text-foreground">
                  {experience.label}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {experience.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}