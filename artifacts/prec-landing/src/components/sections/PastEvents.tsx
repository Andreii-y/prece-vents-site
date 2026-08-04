import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const events = [
  {
    name: "The Smart City Convention Philippines 2026",
    date: "June 1–2, 2026",
    url: "https://e-vents.ph/the-smart-city-convention-philippines-2026/",
  },
  {
    name: "The 3rd Philippine Renewable Energy Conference",
    date: "2025",
    url: "https://e-vents.ph/the-3rd-philippine-renewable-energy-conference-2025/",
  },
  {
    name: "The 2nd Philippine Renewable Energy Virtual Conference",
    date: null,
    url: "https://e-vents.ph/the-2nd-philippine-renewable-energy-virtual-conference/",
  },
  {
    name: "The Road to Economic Recovery Virtual Conference",
    date: "July 1, 2021",
    url: "https://e-vents.ph/the-road-to-economic-recovery-virtual-conference/",
  },
  {
    name: "The Philippine Renewable Energy Conference",
    date: "November 18–19, 2021",
    url: "https://e-vents.ph/the-philippine-renewable-energy-virtual-conference/",
  },
  {
    name: "The Philippine Smart Buildings Virtual Conference",
    date: "April 2022",
    url: "https://e-vents.ph/the-philippine-smart-buildings-virtual-conference/",
  },
];

export function PastEvents() {
  return (
    <section id="past-events" className="py-24 bg-dark-teal relative text-white">
      {/* Hex pattern overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'103.92304845413263\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M30 103.92304845413263L0 86.60254037844386L0 51.96152422706631L30 34.64101615137755L60 51.96152422706631L60 86.60254037844386Z\' fill=\'none\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3Cpath d=\'M30 51.96152422706631L0 34.64101615137755L0 0L30 -17.32050807568877L60 0L60 34.64101615137755Z\' fill=\'none\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3C/svg%3E')]" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-12 h-[2px] bg-gold" />
            <span className="text-gold font-bold uppercase tracking-widest text-sm">e-vents Philippines</span>
            <div className="w-12 h-[2px] bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold mb-4"
          >
            Past Events
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg"
          >
            A look at previous conferences and exhibitions hosted by e-vents Philippines.
          </motion.p>
        </div>

        {/* Event cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {events.map((event, idx) => (
            <motion.a
              key={event.url}
              href={event.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07 }}
              className="group flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 p-5 cursor-pointer"
            >
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-white text-base leading-snug mb-1 group-hover:text-gold transition-colors duration-200">
                  {event.name}
                </p>
                {event.date && (
                  <p className="text-sm text-white/50">{event.date}</p>
                )}
              </div>
              <div className="shrink-0 mt-1 flex items-center gap-1.5 text-sm font-semibold text-gold/80 group-hover:text-gold transition-colors duration-200 whitespace-nowrap">
                View Event
                <ExternalLink className="w-4 h-4" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
