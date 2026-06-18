import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { expertises } from "../data/mockData";

const Expertises: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <section id="expertises" className="py-20 md:py-28 bg-[#F5F7FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="text-[#00AEEF] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Domaines d'intervention
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Nos expertises juridiques
          </h2>
          <p className="text-[#333333]/70 text-base md:text-lg max-w-2xl mx-auto">
            Des compétences reconnues dans les principaux domaines du droit,
            au service de vos ambitions personnelles et professionnelles.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="space-y-3">
            {expertises.map((exp, i) => (
              <motion.button
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setActive(i)}
                className={`w-full text-left p-5 md:p-6 rounded-2xl transition-all duration-500 group ${
                  active === i
                    ? "bg-[#002D62] text-white shadow-xl shadow-[#002D62]/20"
                    : "bg-white text-[#333333] hover:bg-white hover:shadow-lg"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <span
                      className={`text-xs font-semibold tracking-widest uppercase mb-1 block ${
                        active === i ? "text-[#00AEEF]" : "text-[#00AEEF]"
                      }`}
                    >
                      0{exp.id}
                    </span>
                    <h3 className="text-lg md:text-xl font-bold">{exp.title}</h3>
                  </div>
                  <motion.div
                    animate={{ rotate: active === i ? 45 : 0 }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ml-4 ${
                      active === i ? "bg-[#00AEEF]" : "bg-[#002D62]/5"
                    }`}
                  >
                    <span
                      className={`text-xl leading-none ${
                        active === i ? "text-white" : "text-[#002D62]"
                      }`}
                    >
                      +
                    </span>
                  </motion.div>
                </div>
                <AnimatePresence>
                  {active === i && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-3 text-sm md:text-base leading-relaxed text-white/80"
                    >
                      {exp.description}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.button>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden shadow-2xl h-[350px] md:h-[500px] lg:sticky lg:top-28"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={expertises[active].image}
                alt={expertises[active].title}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-[#002D62]/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <motion.h3
                key={`title-${active}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-white text-2xl md:text-3xl font-bold"
              >
                {expertises[active].title}
              </motion.h3>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Expertises;
