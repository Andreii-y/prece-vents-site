import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/analytics";

export function StrongCta() {
  return (
    <section className="py-20 bg-gradient-to-r from-[#002b49] via-[#174f68] to-[#3D7A8C] text-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-wide">
            BE PART OF THE ENERGY TRANSITION
          </h2>
          <p className="mt-5 text-lg leading-8 text-white/85">
            Connect with industry leaders. Discover new technologies. Explore
            business opportunities. Gain valuable insights for your
            organization&apos;s energy strategy.
          </p>
          <p className="mt-6 text-lg md:text-xl font-bold leading-8 text-gold">
            Join us at the 4th Philippine Renewable Energy Conference &amp;
            Exhibition 2026 and be part of the future of sustainable energy.
          </p>
          <Button
            asChild
            className="mt-8 bg-gold hover:bg-gold/90 hover:text-black text-black font-bold"
          >
            <Link
              href="/register"
              onClick={() =>
                trackEvent("registration_cta_clicked", {
                  edition: 2026,
                  location: "homepage_strong_cta",
                })
              }
            >
              JOIN NOW
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}