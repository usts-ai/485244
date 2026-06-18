import React from "react";
import { motion } from "framer-motion";

const socialLinks = [
  { label: "LinkedIn", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Facebook", href: "#" },
];

const footerLinks = [
  {
    title: "Navigation",
    links: [
      { label: "Accueil", href: "#accueil" },
      { label: "Le Cabinet", href: "#cabinet" },
      { label: "Expertises", href: "#expertises" },
      { label: "Équipe", href: "#equipe" },
    ],
  },
  {
    title: "Expertises",
    links: [
      { label: "Droit des affaires", href: "#expertises" },
      { label: "Droit immobilier", href: "#expertises" },
      { label: "Droit de la famille", href: "#expertises" },
      { label: "Contentieux", href: "#expertises" },
    ],
  },
  {
    title: "Informations",
    links: [
      { label: "Mentions légales", href: "#" },
      { label: "Politique de confidentialité", href: "#" },
      { label: "CGU", href: "#" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

const Footer: React.FC = () => {
  const scrollTo = (href: string) => {
    if (href.startsWith("#") && href.length > 1) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#001a3d] text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00AEEF]/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-14">
          <div className="sm:col-span-2 lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00AEEF] to-[#002D62] flex items-center justify-center">
                  <span className="text-white font-bold text-sm">AA</span>
                </div>
                <div>
                  <span className="font-semibold text-lg block">Cabinet Adjam</span>
                  <span className="text-[#00AEEF] text-xs tracking-widest uppercase">
                    Avocats
                  </span>
                </div>
              </div>
              <p className="text-white/60 text-sm leading-relaxed max-w-sm">
                Cabinet d'avocats au service de particuliers et entreprises depuis
                plus de 25 ans. Excellence, intégrité et proximité au cœur de
                notre pratique.
              </p>
            </motion.div>

            <div className="flex gap-3">
              {socialLinks.map((social, i) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.15, backgroundColor: "#00AEEF" }}
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold transition-colors duration-300"
                  aria-label={social.label}
                >
                  {social.label.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1 }}
            >
              <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">
                {group.title}
              </h4>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith("#")) {
                          e.preventDefault();
                          scrollTo(link.href);
                        }
                      }}
                      className="text-white/50 text-sm hover:text-[#00AEEF] transition-colors duration-300 inline-block hover:translate-x-1 transform"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs sm:text-sm text-center sm:text-left">
            © 2026 Cabinet Avocat Adjam. Tous droits réservés.
          </p>
          <motion.div
            className="flex items-center gap-2 text-white/40 text-xs"
            whileHover={{ color: "#00AEEF" }}
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            Site sécurisé SSL
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
