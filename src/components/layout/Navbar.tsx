import { motion } from 'framer-motion';

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-[100] px-6 py-8 pointer-events-none"
    >
      <div className="max-w-[1400px] mx-auto flex justify-between items-center pointer-events-auto">
        {/* Designer Brand */}
        <div className="flex flex-col">
          <motion.div 
            whileHover={{ x: 5 }}
            className="flex items-center gap-4 cursor-pointer group"
          >
            <div className="text-white font-black text-xl md:text-2xl tracking-tighter uppercase italic leading-none">
              Shamanth <span className="text-orange-500">Kumar</span>
            </div>
          </motion.div>
          <div className="h-[1px] w-full bg-gradient-to-r from-orange-500 to-transparent mt-1" />
          <span className="hidden xs:block text-[8px] md:text-[10px] text-zinc-600 uppercase tracking-[0.4em] md:tracking-[0.5em] mt-1 font-bold">Motion Graphic Designer</span>
        </div>

        {/* Floating Menu */}
        <div className="hidden md:flex items-center gap-1 bg-black/20 backdrop-blur-2xl border border-white/5 p-1 rounded-full shadow-2xl">
          {['About', 'Experience', 'Contact'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              className="text-zinc-400 hover:text-white px-6 py-2 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold transition-all duration-300"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Action Button */}
        <motion.button
          whileHover={{ scale: 1.02, backgroundColor: '#fff', color: '#000' }}
          whileTap={{ scale: 0.98 }}
          className="border border-white/20 text-white px-8 py-3 rounded-full text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-500 hover:border-white"
        >
          Hire Me
        </motion.button>
      </div>
    </motion.nav>
  );
}
