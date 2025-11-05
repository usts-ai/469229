import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', icon: 'L' },
    { name: 'Twitter', icon: 'T' },
    { name: 'Facebook', icon: 'F' },
    { name: 'Instagram', icon: 'I' },
  ];

  const footerLinks = [
    {
      title: 'Plateforme',
      links: ['Tableau de bord', 'Performances', 'Optimisations', 'Rapports'],
    },
    {
      title: 'Entreprise',
      links: ['? propos', '?quipe', 'Carri?res', 'Contact'],
    },
    {
      title: 'Ressources',
      links: ['Documentation', 'Blog', 'Support', 'FAQ'],
    },
    {
      title: 'L?gal',
      links: ['Mentions l?gales', 'Confidentialit?', 'CGU', 'Cookies'],
    },
  ];

  return (
    <footer className="bg-gradient-to-b from-[#002D62] to-[#001a3a] text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-[#002D62] font-bold text-xl">OP</span>
                </div>
                <span className="text-xl font-bold">OptiPlatform</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Optimisez vos performances avec notre plateforme innovante de gestion et d&apos;analyse.
              </p>
            </motion.div>

            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-10 h-10 bg-[#00AEEF] rounded-full flex items-center justify-center hover:bg-white hover:text-[#002D62] transition-colors duration-300"
                >
                  <span className="font-bold">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((section, sectionIndex) => (
            <motion.div
              key={sectionIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
            >
              <h3 className="text-lg font-bold mb-4 text-[#00AEEF]">
                {section.title}
              </h3>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 5 }}
                      className="text-gray-300 hover:text-white transition-all duration-300 text-sm inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="border-t border-gray-700 pt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm text-center md:text-left">
              ? 2025 OptiPlatform. Tous droits r?serv?s.
            </p>
            <div className="flex flex-wrap justify-center md:justify-end gap-6 text-sm">
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Politique de confidentialit?
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Conditions d&apos;utilisation
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.05 }}
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookies
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
