import { motion } from 'framer-motion';
import { Linkedin } from 'lucide-react';

import speaker1 from '@assets/generated_images/speaker-1.jpg';
import speaker2 from '@assets/generated_images/speaker-2.jpg';
import speaker3 from '@assets/generated_images/speaker-3.jpg';
import speaker4 from '@assets/generated_images/speaker-4.jpg';
import speaker5 from '@assets/generated_images/speaker-5.jpg';
import speaker6 from '@assets/generated_images/speaker-6.jpg';

const speakers = [
  {
    name: 'Dr. Maria Santos',
    title: 'Director of Energy Policy',
    company: 'DOE Philippines',
    image: speaker1,
  },
  {
    name: 'Engr. James Lim',
    title: 'Chief Executive Officer',
    company: 'SolarPH Innovations',
    image: speaker2,
  },
  {
    name: 'Isabella Reyes',
    title: 'VP of Sustainability',
    company: 'GridTech Southeast Asia',
    image: speaker3,
  },
  {
    name: 'Carlos Mendoza',
    title: 'Head of Wind Operations',
    company: 'AeroPower Renewables',
    image: speaker4,
  },
  {
    name: 'Atty. Grace Tan',
    title: 'Lead Energy Counsel',
    company: 'Green Future Ventures',
    image: speaker5,
  },
  {
    name: 'David Ocampo',
    title: 'Chief Technology Officer',
    company: 'Nexus Grid Solutions',
    image: speaker6,
  },
];

export function Speakers() {
  return (
    <section id="speakers" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-12 h-[2px] bg-secondary"></div>
            <span className="text-secondary font-bold uppercase tracking-widest text-sm">Industry Leaders</span>
            <div className="w-12 h-[2px] bg-secondary"></div>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Featured Speakers
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            Learn directly from the visionaries, policymakers, and technical experts driving the transition to clean energy in the region.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12">
          {speakers.map((speaker, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl aspect-[4/5] mb-6 bg-muted">
                <img 
                  src={speaker.image} 
                  alt={speaker.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                
                {/* Overlay gradient for text readability if we wanted text over image, 
                    but we're placing it below. We'll add a subtle overlay for the hover effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark-teal/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <a 
                    href="#" 
                    className="w-10 h-10 rounded-full bg-white text-dark-teal flex items-center justify-center transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-white"
                    aria-label={`LinkedIn profile for ${speaker.name}`}
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className="text-center px-4">
                <h3 className="text-xl font-display font-bold text-foreground mb-1">{speaker.name}</h3>
                <p className="text-primary font-medium mb-1">{speaker.title}</p>
                <p className="text-sm text-muted-foreground uppercase tracking-wide">{speaker.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
