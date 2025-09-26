import { motion } from 'framer-motion';
import { Instagram, Linkedin, Mail, Zap, Lightbulb, TrendingUp } from 'lucide-react';

export function AboutSection() {
  const socialLinks = [
    { icon: <Instagram size={24} />, href: '#', hoverBg: 'bg-gradient-to-br from-purple-500 to-pink-500' },
    { icon: <Linkedin size={24} />, href: '#', hoverBg: 'bg-gradient-to-br from-blue-500 to-sky-500' },
    { icon: <Mail size={24} />, href: '#', hoverBg: 'bg-gradient-to-br from-red-500 to-orange-500' },
  ];

  const valueProps = [
    { icon: <Zap size={22} />, title: "Empower" },
    { icon: <Lightbulb size={22} />, title: "Innovate" },
    { icon: <TrendingUp size={22} />, title: "Inspire" },
  ];

  return (
    <section className="relative py-20 px-4 bg-gray-100/60 backdrop-blur-sm rounded-3xl shadow-lg overflow-hidden m-4 md:m-8 border border-gray-200">
      {/* Decorative Background Lines (subtler version) */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute top-1/4 left-1/4 w-px h-40 bg-gray-300 rotate-45"></div>
        <div className="absolute top-3/4 right-1/4 w-px h-32 bg-gray-300 -rotate-45"></div>
        <div className="absolute bottom-1/4 left-1/3 w-px h-24 bg-gray-300 rotate-12"></div>
      </div>

      <div className="relative max-w-5xl mx-auto text-center z-10">
        {/* Main Header */}
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold text-gray-800 mb-4 tracking-tight leading-tight drop-shadow-sm"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          ABOUT VIT E-CELL
        </motion.h2>

        <motion.p
          className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed mb-8 font-medium"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Empowering the next generation of entrepreneurs through innovation, collaboration, and strategic growth initiatives.
        </motion.p>

        {/* Value Propositions (Empower, Innovate, Inspire) */}
        <motion.div
          className="flex justify-center gap-8 md:gap-12 mb-12 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          {valueProps.map((item, index) => (
            <div key={index} className="flex flex-col items-center group">
              <span className="p-3 rounded-full bg-gray-200 text-gray-600 transition-all duration-300 group-hover:bg-gray-300 group-hover:text-gray-800">
                {item.icon}
              </span>
              <p className="mt-3 text-lg font-semibold text-gray-700 group-hover:text-gray-900 transition-colors duration-300">{item.title}</p>
            </div>
          ))}
        </motion.div>

        {/* Connect and Notify Section (Side-by-side but concise) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Connect Us on Social Media */}
          <motion.div
            className="flex flex-col items-center p-6 bg-white/70 rounded-xl shadow-md border border-gray-200 backdrop-blur-md"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-700 mb-5">Connect With Us!</h3>
            <p className="text-md text-gray-600 leading-relaxed mb-6">
              Stay updated with our events & news.
            </p>
            <div className="flex justify-center gap-6">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  // Apply specific gradient on hover for each icon
                  className={`p-3 rounded-full bg-gray-200 text-gray-600 transition-all duration-300 hover:text-white ${link.hoverBg}`}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Get Notified Section */}
          <motion.div
            className="flex flex-col items-center p-6 bg-white/70 rounded-xl shadow-md border border-gray-200 backdrop-blur-md"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-700 mb-5">Get Notified First!</h3>
            <p className="text-md text-gray-600 leading-relaxed mb-6">
              Exclusive updates on events & opportunities.
            </p>
            <form className="w-full max-w-sm">
              <div className="flex flex-col gap-4">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="w-full px-4 py-2 rounded-lg bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-500 focus:ring-2 focus:ring-blue-400 focus:border-transparent outline-none transition-all duration-300 text-base"
                  aria-label="Email for notifications"
                />
                <motion.button
                  type="submit"
                  className="w-full bg-blue-500 text-white font-bold py-2.5 px-6 rounded-lg shadow-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-gray-100 transition-all duration-300 text-base"
                  whileHover={{ scale: 1.03, boxShadow: "0 6px 12px rgba(59, 130, 246, 0.3)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Subscribe
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}