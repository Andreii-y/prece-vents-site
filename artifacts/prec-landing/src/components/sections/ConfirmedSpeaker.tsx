import { motion } from "framer-motion";
import philipRoxas from "@assets/Speakers_Images/27.-Mr.-Philip-Roxas-Berde-Renewables.jpg";

export function ConfirmedSpeaker() {
  return (
    <section id="confirmed-speaker" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          />
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-1 w-[150px] bg-[#002b49]" />
          </div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Confirmed Speaker
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="max-w-5xl mx-auto grid md:grid-cols-[minmax(220px,300px)_1fr] gap-8 md:gap-12 items-center"
        >
          <div className="bg-white border border-border/60 shadow-sm rounded-2xl p-3 sm:p-4 mx-auto w-full max-w-[300px]">
            <img
              src={philipRoxas}
              alt="Philip Roxas, Commercial Director at Berde Renewables"
              width="660"
              height="990"
              loading="lazy"
              decoding="async"
              className="w-full aspect-[2/3] object-cover rounded-xl"
            />
          </div>

          <div className="text-center md:text-left">
            <p className="text-2xl md:text-3xl text-primary text-center font-bold uppercase tracking-widest text-sm mb-3">
              Philip Roxas
            </p>
            <h3 className="text-2xl font-display font-bold text-center text-foreground mb-5">
              Commercial Director,{" "}  
              <span className="text-[#4CAF50]">Berde</span>
              {" "} Renewables
            </h3>
            <div className="space-y-4 text-muted-foreground text-justify leading-relaxed">
              <p>
                Philip Roxas is the Commercial Director at Berde Renewables,
                one of the fastest-growing renewable energy leaders in the
                Philippines, Thailand, and across Southeast Asia.
              </p>
              <p>
                He leads the company&apos;s commercial strategy and business
                development, delivering large-scale C&amp;I solar projects
                that accelerate the Philippines&apos; clean energy transition.
                With over 30 years of sales and marketing experience, he has
                held senior leadership roles at Miescor Infrastructure
                Development Corporation and Meralco Energy Inc.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}