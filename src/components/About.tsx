import { Code2, Laptop, Zap, Terminal, Database, ShieldCheck, Layers } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const highlights = [
    {
      icon: Laptop,
      title: "Core Engineering",
      tag: "v3.0",
      description: "Building responsive cross-platform architectures with React & TypeScript."
    },
    {
      icon: Code2,
      title: "Clean Architecture",
      tag: "Scalable",
      description: "Delivering maintainable .NET backends and robust database schemas."
    },
    {
      icon: Zap,
      title: "Creative Solutions",
      tag: "Modern",
      description: "Transforming complex business logic into fluid, intuitive user experiences."
    }
  ];

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="relative py-32 px-6 bg-[#020617] overflow-hidden border-t border-white/[0.05]"
    >
      {/* 1. COSMIC BACKGROUND ELEMENTS */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[20%] left-[-10%] w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px]" />
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      <div className="container max-w-7xl mx-auto relative z-10">
        
        {/* 2. SECTION HEADER (Architectural Style) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-2"
          >
            <div className="flex items-center gap-2 text-blue-500 font-mono text-sm tracking-[0.3em] uppercase">
              <Terminal size={16} />
              <span>System.Initialize(Biography)</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">
              ABOUT <span className="text-blue-600/80">ME.</span>
            </h2>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="hidden md:block text-right text-slate-500 font-mono text-xs uppercase tracking-widest leading-relaxed"
          >
            Full-Stack Operations // Lebanon<br />
            Specializing in Dual-System Architectures
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* 3. BIOGRAPHY - LEFT (The "Terminal" look) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="relative group">
              {/* Glass Terminal Effect */}
              <div className="absolute -inset-4 bg-gradient-to-br from-blue-500/10 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative space-y-6 text-slate-300 text-lg md:text-xl leading-relaxed font-light">
                <p>
                  I am a <span className="text-white font-medium border-b-2 border-blue-600/30">Full-Stack Engineer</span> specializing in the architecture of complex digital ecosystems. With 3+ years of experience, I bridge the gap between high-end design and industrial-grade performance.
                </p>

                {/* Highlight Box for Dual Systems */}
                <div className="bg-white/[0.03] border border-white/[0.08] p-6 rounded-2xl backdrop-blur-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-20"><Layers size={40} /></div>
                  <h4 className="text-blue-400 font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
                    <ShieldCheck size={16} /> Specialist Focus
                  </h4>
                  <p className="text-base text-slate-400">
                    I excel in developing <span className="text-white italic">Standalone Ecosystems</span>—engineering synchronized <strong>User</strong> and <strong>Admin</strong> environments powered by Firebase Realtime data and .NET backends.
                  </p>
                </div>

                <p className="text-base md:text-lg">
                  Currently refining my craft through a B.S. in Computer Science at <span className="text-blue-400">Arab Open University</span>, my mission is to transform fragmented problems into seamless, unified digital solutions.
                </p>
              </div>
            </div>

            {/* Micro Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              {[["Stack", "React/.NET"], ["Focus", "Scalability"], ["Code", "Clean/Dry"]].map(([label, val], i) => (
                <div key={i} className="border-l border-blue-600/30 pl-4">
                  <div className="text-[10px] uppercase tracking-tighter text-slate-500">{label}</div>
                  <div className="text-sm font-bold text-white uppercase">{val}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* 4. HIGHLIGHT CARDS - RIGHT (Floating Insight Modules) */}
          <motion.div style={{ y }} className="lg:col-span-5 space-y-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-6 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-blue-500/40 transition-all duration-500 backdrop-blur-md"
              >
                {/* Background Number Accent */}
                <span className="absolute top-4 right-6 text-4xl font-black text-white/[0.02] group-hover:text-blue-500/[0.05] transition-colors">
                  0{index + 1}
                </span>

                <div className="flex gap-5">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-lg shadow-blue-500/0 group-hover:shadow-blue-500/20">
                      <item.icon size={28} />
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="font-bold text-white text-lg tracking-tight">{item.title}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.05] text-slate-500 font-mono uppercase tracking-widest group-hover:text-blue-400 group-hover:bg-blue-400/10 transition-colors">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Decorative Bottom Bar */}
                <div className="absolute bottom-0 left-6 right-6 h-[1px] bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/50 transition-all duration-700" />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>

      {/* 5. DECORATIVE ASSET: Vertical Scroll Line */}
      <div className="absolute right-10 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-white/[0.05] to-transparent hidden xl:block" />
    </section>
  );
};

export default About;