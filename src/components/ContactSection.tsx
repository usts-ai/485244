import React from "react";
import { motion } from "framer-motion";

const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 bg-[#002D62] relative overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1505664194775-8bed9f63841b?w=1920&q=80"
          alt="Bureau juridique"
          className="w-full h-full object-cover opacity-10"
        />
      </div>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00AEEF]/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#00AEEF] text-sm font-semibold tracking-widest uppercase mb-4 block">
              Contact
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Parlons de votre{" "}
              <span className="text-[#00AEEF]">situation</span>
            </h2>
            <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10">
              Prenez contact avec notre cabinet pour une première consultation.
              Notre équipe vous répondra dans les plus brefs délais.
            </p>

            <div className="space-y-6">
              {[
                {
                  label: "Adresse",
                  value: "12 Avenue de la Justice, 75008 Paris",
                },
                { label: "Téléphone", value: "+33 1 42 00 00 00" },
                { label: "Email", value: "contact@cabinet-adjam.fr" },
                { label: "Horaires", value: "Lun - Ven : 9h00 - 18h30" },
              ].map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#00AEEF]/20 flex items-center justify-center flex-shrink-0 group-hover:bg-[#00AEEF] transition-colors duration-300">
                    <div className="w-2 h-2 rounded-full bg-[#00AEEF] group-hover:bg-white transition-colors duration-300" />
                  </div>
                  <div>
                    <p className="text-white/50 text-xs uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="text-white text-sm md:text-base font-medium">
                      {item.value}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-white rounded-2xl p-6 md:p-10 shadow-2xl"
          >
            <h3 className="text-[#002D62] text-xl md:text-2xl font-bold mb-2">
              Demande de consultation
            </h3>
            <p className="text-[#333333]/60 text-sm mb-8">
              Remplissez le formulaire ci-dessous, nous vous recontacterons rapidement.
            </p>

            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-[#333333] text-sm font-medium mb-2 block">
                    Prénom
                  </label>
                  <input
                    type="text"
                    placeholder="Jean"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 outline-none transition-all text-[#333333] text-sm"
                    readOnly
                  />
                </div>
                <div>
                  <label className="text-[#333333] text-sm font-medium mb-2 block">
                    Nom
                  </label>
                  <input
                    type="text"
                    placeholder="Dupont"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 outline-none transition-all text-[#333333] text-sm"
                    readOnly
                  />
                </div>
              </div>
              <div>
                <label className="text-[#333333] text-sm font-medium mb-2 block">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="jean.dupont@email.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 outline-none transition-all text-[#333333] text-sm"
                  readOnly
                />
              </div>
              <div>
                <label className="text-[#333333] text-sm font-medium mb-2 block">
                  Domaine juridique
                </label>
                <select
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 outline-none transition-all text-[#333333] text-sm bg-white"
                  defaultValue=""
                  disabled
                >
                  <option value="">Sélectionnez un domaine</option>
                  <option value="affaires">Droit des affaires</option>
                  <option value="immobilier">Droit immobilier</option>
                  <option value="famille">Droit de la famille</option>
                  <option value="contentieux">Contentieux</option>
                </select>
              </div>
              <div>
                <label className="text-[#333333] text-sm font-medium mb-2 block">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Décrivez brièvement votre situation..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00AEEF] focus:ring-2 focus:ring-[#00AEEF]/20 outline-none transition-all text-[#333333] text-sm resize-none"
                  readOnly
                />
              </div>
              <motion.button
                type="button"
                className="w-full py-4 bg-[#002D62] text-white font-semibold rounded-xl hover:bg-[#00AEEF] transition-colors duration-300 shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Envoyer ma demande
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
