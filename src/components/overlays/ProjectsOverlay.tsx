import { motion } from 'framer-motion';

const experience = [
  { company: "Rapyder Cloud Solutions", role: "Motion Graphic Designer", period: "2024 - Present" },
  { company: "Impelsys", role: "Motion Graphic Designer", period: "2022 - 2024" },
  { company: "Buzzingheads", role: "Motion Graphic Artist", period: "2021 - 2022" },
  { company: "COXSWAIN TECHNOLOGIES", role: "Video Editor", period: "2020" }
];

export function ProjectsOverlay() {
  return (
    <section className="min-h-screen w-screen flex flex-col justify-center px-6 md:px-32 py-20 pointer-events-none">
      <div className="w-full max-w-6xl pointer-events-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-7xl font-black text-white mb-16 uppercase tracking-tighter italic"
        >
          Professional <span className="text-orange-500 underline decoration-orange-500/30 underline-offset-[12px]">Journey</span>
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {experience.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative backdrop-blur-2xl bg-white/[0.03] border border-white/10 p-10 rounded-[2rem] hover:bg-white/[0.06] transition-all duration-500 overflow-visible"
            >
              <div className="absolute top-0 right-10 h-1 w-20 bg-orange-500/0 group-hover:bg-orange-500 transition-all duration-500" />
              <h3 className="text-orange-500 font-bold mb-3 uppercase text-xs tracking-[0.4em]">{item.period}</h3>
              <p className="text-white text-2xl md:text-3xl font-black mb-3 italic tracking-tight">{item.company}</p>
              <p className="text-zinc-500 text-sm md:text-lg font-light tracking-wide">{item.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
