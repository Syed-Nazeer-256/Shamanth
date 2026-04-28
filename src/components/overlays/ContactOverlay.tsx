import { motion } from 'framer-motion';

export function ContactOverlay() {
  return (
    <section className="h-screen w-screen flex flex-col justify-center items-center px-12 md:px-32 pointer-events-none text-center">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="max-w-3xl pointer-events-auto"
      >
        <h2 className="text-7xl font-black text-white mb-8 tracking-tighter uppercase leading-none">
          Ready to <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600 italic">Collaborate?</span>
        </h2>
        <p className="text-zinc-400 text-xl font-light mb-12 max-w-xl mx-auto">
          Currently based in Bengaluru, Karnataka. Let's create something extraordinary together.
        </p>
        
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <a 
            href="mailto:shamanthshammi8@gmail.com" 
            className="px-10 py-4 bg-orange-500 text-white font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(249,115,22,0.4)]"
          >
            Email Me
          </a>
          <a 
            href="https://www.linkedin.com/in/shamanthkumar2297" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all duration-300 backdrop-blur-md border border-white/10"
          >
            LinkedIn Profile
          </a>
        </div>
        
        <div className="mt-16 text-zinc-600 text-sm tracking-[0.3em] uppercase font-bold">
          Shamanth Kumar × Designer Portfolio
        </div>
      </motion.div>
    </section>
  );
}
