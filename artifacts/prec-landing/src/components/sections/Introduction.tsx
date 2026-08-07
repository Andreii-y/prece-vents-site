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
        >
          <h2 className="text-center whitespace-nowrap text-[clamp(0.85rem,3.4vw,2.25rem)] font-display font-bold text-[#3D7A8C] mb-10">
            EmPOWERing the Philippines Through Sustainable &amp; Reliable Power
          </h2>

          <div className="max-w-3xl mx-auto space-y-5 text-base leading-7 text-muted-foreground">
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
