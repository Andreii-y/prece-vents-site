import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

export function EventHighlights() {
  return (
    <section
      id="highlights"
      className="py-24 bg-muted/30 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="max-w-6xl mx-auto"
        >
          {/* Decorative Divider */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-150 bg-[#002b49]"></div>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-foreground mb-12">
            Event Highlights
          </h2>

          {/* Intro Text */}
          <div className="max-w-4xl mx-auto text-center mb-10">
            <p className="text-lg text-muted-foreground leading-8">
              Watch our official recap video of the 3rd Philippine Renewable
              Energy Conference, highlighting key discussions, expert insights,
              and the latest innovations driving the country's clean energy
              future.
            </p>
          </div>

          {/* Placeholder Video */}
          <div className="mb-12">
            <div className="aspect-video w-full rounded-2xl border border-border bg-white shadow-lg flex flex-col items-center justify-center">
              <PlayCircle className="w-20 h-20 text-primary mb-4" />
              <p className="text-lg font-semibold text-foreground">
                Official Recap Video
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Placeholder — Recap video will be available after the
                conference.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
