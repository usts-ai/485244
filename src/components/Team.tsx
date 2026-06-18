import React from "react";
import { motion } from "framer-motion";
import { team, testimonials } from "../data/mockData";

const Team: React.FC = () => {
  return (
    <section id="equipe" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <span className="text-[#00AEEF] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Notre équipe
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#002D62] mb-4">
            Des avocats passionnés et engagés
          </h2>
          <p className="text-[#333333]/70 text-base md:text-lg max-w-2xl mx-auto">
            Une équipe soudée, experte et dévouée, prête à vous accompagner
            à chaque étape de votre parcours juridique.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20 md:mb-28">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-72 md:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#002D62] via-[#002D62]/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-white font-bold text-lg md:text-xl mb-1">
                    {member.name}
                  </h3>
                  <p className="text-[#00AEEF] text-sm font-medium mb-1">
                    {member.role}
                  </p>
                  <p className="text-white/70 text-xs md:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {member.specialty}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-[#00AEEF] text-sm font-semibold tracking-widest uppercase mb-4 block">
            Témoignages
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#002D62]">
            Ce que nos clients disent de nous
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8 }}
              className="bg-[#F5F7FA] rounded-2xl p-6 md:p-8 relative group hover:shadow-xl hover:shadow-[#002D62]/5 transition-shadow duration-300"
            >
              <div className="text-[#00AEEF] text-5xl font-serif leading-none mb-4 opacity-40 group-hover:opacity-70 transition-opacity">
                "
              </div>
              <p className="text-[#333333]/80 text-sm md:text-base leading-relaxed mb-6 italic">
                {t.quote}
              </p>
              <div className="border-t border-[#002D62]/10 pt-4">
                <p className="text-[#002D62] font-semibold text-sm md:text-base">
                  {t.author}
                </p>
                <p className="text-[#333333]/60 text-xs md:text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
