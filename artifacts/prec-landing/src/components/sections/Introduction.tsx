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
          className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16"
        >
          {/* Title - Left */}
          <div className="lg:col-span-1">
            <h2 className="lg:sticky lg:top-24 text-left text-2xl md:text-3xl font-display font-bold text-[#3D7A8C] leading-tight">
              Em
              <span className="text-[#4CAF50]">POWER</span>
              ing the Philippines Through Sustainable &amp; Reliable Power
            </h2>
          </div>

          {/* Divider */}
          <div className="hidden lg:block absolute left-[35%] top-15 bottom-15 w-[3px] bg-gradient-to-b from-[#3D7A8C] to-[#1B5E20]" />

          {/* Body - Right */}
          <div className="lg:col-span-2 space-y-5 text-base text-justify leading-7 text-muted-foreground">
            <p>
              The Philippines is experiencing record-high demand for energy,
              driven by rapid urbanization, industrial growth, and expanding
              digital infrastructure. To address these challenges, renewable
              energy has become central to the country's energy strategy
              delivering not only cleaner power but also long-term economic
              resilience and energy security.
            </p>
            <p>
              The government has outlined ambitious renewable energy targets,
              aiming to increase the share of renewables in the power generation
              mix to 35% by 2030 and 50% by 2040. Through supportive policies,
              investment incentives, and infrastructure programs, the
              Philippines is opening the door for both local and global players
              to participate in building a cleaner energy future.
            </p>
            <p>
              <span className="font-semibold text-foreground">
                The 4th Philippine Renewable Energy Conference &amp; Exhibition
              </span>{" "}
              returns to the spotlight, bringing together the Philippines' and
              world's most influential energy leaders, policymakers, and
              innovators to accelerate the country's clean energy
              transformation. As power demand surges across commercial,
              industrial, and residential sectors, this year's conference takes
              on a bold mission to drive the nation's transition toward a
              sustainable, reliable, and future-ready energy landscape.
            </p>
            <p>
              More than just a conference, this is where ideas ignite action and
              opportunities turn into impact. Experience two days of high-level
              discussions, groundbreaking technologies, and powerful
              collaborations all focused on meeting the Philippines' growing
              energy needs through construction, innovation, investment, and
              renewable solutions that deliver real results.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
