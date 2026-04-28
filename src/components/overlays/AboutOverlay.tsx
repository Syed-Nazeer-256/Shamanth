import { motion } from 'framer-motion';

export function AboutOverlay() {
  return (
    <section className="h-screen w-screen flex flex-col justify-center items-center md:items-end px-6 md:px-32 pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, x: 20 }}
        whileInView={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-2xl pointer-events-auto backdrop-blur-3xl bg-black/40 border border-white/5 p-8 md:p-12 rounded-[2rem] md:rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-visible"
      >
        <div className="absolute -top-6 -left-6 w-20 h-20 border-t-4 border-l-4 border-orange-500 rounded-tl-3xl" />
        
        <h2 className="text-3xl md:text-5xl font-black text-white mb-8 uppercase tracking-tight italic">
          Expertise <span className="text-orange-500">Summary</span>
        </h2>
        
        <p className="text-zinc-300 text-lg md:text-xl leading-relaxed mb-10 font-light">
          Creative designer with over six years of experience working in Corporate and product-based companies. Proficient across multiple design disciplines, including <span className="text-white font-bold">Motion Graphic Design</span>, Branding, and Video Editing.
        </p>
        
        <div className="flex gap-12">
          <div className="flex flex-col">
            <span className="text-orange-500 font-black text-4xl block">6+</span>
            <span className="text-zinc-500 text-xs uppercase tracking-[0.3em] font-bold">Years Exp</span>
          </div>
          <div className="flex flex-col">
            <span className="text-orange-500 font-black text-4xl block">IN</span>
            <span className="text-zinc-500 text-xs uppercase tracking-[0.3em] font-bold">Based</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
