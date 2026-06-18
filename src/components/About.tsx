import React from "react";
import { motion } from "framer-motion";
import { values } from "../data/mockData";

const About: React.FC = () => {
  return (
    <section id="cabinet" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80"
                alt="Bureau du cabinet Adjam"
                className="w-full h-[400px] md:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/60 to-transparent" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 -right-4 md:-right-8 bg-[#00AEEF] text-white p-6 md:p-8 rounded-2xl shadow-xl"
            >
              <span className="text-4xl md:text-5xl font-bold block">25+</span>
              <span className="text-sm md:text-base opacity-90">Années au service du droit</span>
            </motion.div>
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#00AEEF]/30 rounded-2xl -z-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-[#00AEEF] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Le Cabinet
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-6 leading-tight">
              Une vision du droit fondée sur la{" "}
              <span className="text-[#00AEEF]">confiance</span>
            </h2>
            <p className="text-[#333333]/80 text-base md:text-lg leading-relaxed mb-6">
              Fondé par Me Adjam Kouassi, le Cabinet Avocat Adjam s'est imposé comme
              une référence en conseil juridique et en contentieux. Notre équipe
              pluridisciplinaire accompagne particuliers et entreprises avec la même
              exigence d'excellence.
            </p>
            <p className="text-[#333333]/80 text-base md:text-lg leading-relaxed mb-10">
              Nous croyons que le droit doit être accessible, compréhensible et
              efficace. Chaque dossier est traité avec une attention personnalisée,
              une stratégie réfléchie et une transparence totale.
            </p>

            <div className="space-y-6">
              {values.map((value, i) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex gap-4 group"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-[#002D62]/5 flex items-center justify-center group-hover:bg-[#00AEEF] transition-colors duration-300">
                    <div className="w-3 h-3 rounded-full bg-[#00AEEF] group-hover:bg-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-[#002D62] font-semibold text-lg mb-1">
                      {value.title}
                    </h3>
                    <p className="text-[#333333]/70 text-sm md:text-base">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
