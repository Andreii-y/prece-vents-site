import { motion } from "framer-motion";

export function Introduction() {
  return (
    <section
      id="introduction"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-150 bg-[#002b49]"></div>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
            Introduction
          </h2>

          <p className="text-lg leading-8 text-muted-foreground">
            Introduction copy placeholder — final text pending review. This
            section will introduce the 4th Philippine Renewable Energy
            Conference & Exhibition 2026, its goals, and what attendees can
            expect.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
