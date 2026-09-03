import { motion } from "framer-motion";

export function DirectInsights() {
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
              Direct Insights into Key Energy Topics
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted-foreground">
              Get straight to what matters. Hear focused updates on the
              renewable energy topics shaping the Philippines today — from
              solar, wind, and battery storage adoption, to financing
              structures, government policy shifts, and power purchase
              agreements. No filler, just the insights decision-makers actually
              need.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}