import { motion } from "framer-motion";

export function Introduction() {
  return (
    <section
      id="introduction"
      className="py-24 bg-background relative overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-14 rounded-2xl border border-[#3D7A8C]/20 bg-[#3D7A8C]/5 p-6 md:p-10"
        >
          <h3 className="text-2xl md:text-3xl font-display font-bold text-[#3D7A8C]">
            Be Part of the Country&apos;s Leading Energy Event
          </h3>
          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Be part of the 5th Philippine Renewable Energy Conference &amp;
            Exhibition 2027—the country&apos;s leading renewable energy event,
            bringing together industry leaders, businesses, policymakers,
            investors, and technology providers.
          </p>
          <p className="mt-5 text-base leading-8 text-muted-foreground">
            <span className="font-semibold text-foreground">Why attend?</span>{" "}
            Gain practical insights on{" "}
            <strong className="font-semibold text-foreground">
              solar, wind, battery storage, energy efficiency, financing and
              investment opportunities, government policies, and PPAs
            </strong>
            . Learn from real-world success stories and{" "}
            <strong className="font-semibold text-foreground">
              discover the latest energy solutions from leading companies
            </strong>
            .
          </p>
          <p className="mt-5 text-base font-semibold leading-8 text-[#3D7A8C]">
            Connect. Learn. Discover. Lead the energy transition.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-start"
        >
          {/* Title - Left */}
          <div className="lg:w-1/3">
            <h2 className="text-left text-2xl md:text-3xl font-display font-bold text-[#3D7A8C] leading-tight">
              Em
              <span className="text-[#4CAF50]">POWER</span>
              ing the Philippines Through Sustainable &amp; Reliable Power
            </h2>
          </div>

          {/* Divider */}
          <div className="hidden lg:block w-[3px] flex-shrink-0 self-stretch bg-gradient-to-b from-[#3D7A8C] to-[#1B5E20]" />

          {/* Body - Right */}
          <div className="lg:flex-1 space-y-5 text-base text-justify leading-7 text-muted-foreground">
            <p>
              The Philippines is experiencing record-high demand for energy,
              driven by rapid urbanization, industrial growth, and expanding
              digital infrastructure. To address these challenges, renewable
              energy has become central to the country&apos;s energy strategy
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
                The 5th Philippine Renewable Energy Conference &amp; Exhibition
                2027
              </span>{" "}
              returns to the spotlight, bringing together the Philippines&apos;
              and world&apos;s most influential energy leaders, policymakers,
              and innovators to accelerate the country&apos;s clean energy
              transformation. As power demand surges across commercial,
              industrial, and residential sectors, this year&apos;s conference
              takes on a bold mission to drive the nation&apos;s transition
              toward a sustainable, reliable, and future-ready energy landscape.
            </p>
            <p>
              More than just a conference, this is where ideas ignite action and
              opportunities turn into impact. Experience two days of high-level
              discussions, groundbreaking technologies, and powerful
              collaborations all focused on meeting the Philippines&apos;
              growing energy needs through construction, innovation, investment,
              and renewable solutions that deliver real results.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
