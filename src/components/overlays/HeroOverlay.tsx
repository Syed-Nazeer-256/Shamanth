import { motion } from 'framer-motion';

export function HeroOverlay() {
  return (
    <section className="h-screen w-screen flex flex-col justify-center px-12 md:px-24 pointer-events-none">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        viewport={{ once: false }}
        className="max-w-5xl pointer-events-auto"
      >
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-orange-500 font-bold tracking-[0.4em] uppercase text-xs md:text-sm mb-6 block"
        >
          Motion Graphic Designer
        </motion.span>
        
        <h1 className="text-[14vw] md:text-[8vw] font-black text-white uppercase tracking-tighter mb-8 leading-[1.0] md:leading-[1.1] italic flex flex-col">
          <span className="block overflow-visible py-1">SHAMANTH</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-yellow-400 block overflow-visible py-1">
            KUMAR
          </span>
        </h1>
        
        <div className="h-[2px] w-32 bg-orange-500 mb-10 shadow-[0_0_15px_rgba(249,115,22,0.6)]" />
        
        <p className="text-lg md:text-2xl text-zinc-400 font-light max-w-2xl leading-relaxed">
          Crafting <span className="text-white font-medium">high-octane</span> motion graphics and immersive digital experiences with over 6 years of industry expertise.
        </p>
      </motion.div>
    </section>
  );
}
