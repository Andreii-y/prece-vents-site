import { motion } from "framer-motion";

export function ExhibitionShowcase() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-4xl mx-auto rounded-2xl border border-border bg-white p-8 md:p-12 shadow-sm"
        >
          <span className="absolute right-5 top-5 rounded-full bg-amber-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-800">
            Draft Copy — Pending Client Approval
          </span>
          <div className="pt-8 md:pt-4">
            <div className="h-1 w-[120px] bg-[#002b49] mb-6" />
            <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground">
              Exhibition &amp; Technology Showcase
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Walk the floor and see the technology firsthand. Leading
              companies will showcase live product demonstrations, emerging
              renewable energy solutions, and the tools driving the
              Philippines&apos; clean energy transition — all in one exhibition
              space.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}