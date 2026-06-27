import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { 
  Cpu, 
  Layers, 
  Binary, 
  Palette, 
  Globe, 
  Layout,
  Sparkles,
  CheckCircle2
} from "lucide-react";

// --- Types ---
interface Skill {
  name: string;
  level: number;
}

interface Category {
  title: string;
  icon: React.ReactNode;
  skills: Skill[];
  color: string;
  tagline: string;
}

const SkillCard = ({ category, index }: { category: Category, index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group h-full"
    >
      {/* Background Glow */}
      <div className={`absolute -inset-1 bg-gradient-to-r ${category.color} rounded-2xl opacity-0 group-hover:opacity-20 transition duration-500 blur-xl`} />
      
      <div className="relative h-full bg-slate-900/50 border border-white/10 backdrop-blur-xl rounded-2xl p-6 overflow-hidden flex flex-col justify-between">
        <div>
          {/* Module Header */}
          <div className="flex justify-between items-start mb-4">
            <div className={`p-2.5 rounded-lg bg-gradient-to-br ${category.color} bg-opacity-10 border border-white/10 shadow-lg`}>
              {React.cloneElement(category.icon as React.ReactElement, { className: "w-5 h-5 text-white" })}
            </div>
            <span className="font-mono text-[10px] text-blue-400 tracking-tighter">MOD_{index + 1}</span>
          </div>

          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-blue-300 transition-colors">{category.title}</h3>
          <p className="text-slate-500 text-[10px] font-mono mb-6 uppercase tracking-widest">{category.tagline}</p>
        </div>

        {/* Skill Bars */}
        <div className="space-y-4">
          {category.skills.map((skill, sIdx) => (
            <div key={sIdx}>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-300 font-medium">{skill.name}</span>
                <span className="text-blue-400 font-mono">{skill.level}%</span>
              </div>
              <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 + (sIdx * 0.1) }}
                  className={`h-full bg-gradient-to-r ${category.color} relative`}
                >
                  <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/30 blur-sm" />
                </motion.div>
              </div>
            </div>
          ))}
        </div>

        {/* Decorative scanning line */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 400, damping: 90 });

  const categories: Category[] = [
    {
      title: "Programming Languages",
      icon: <Binary />,
      tagline: "Core Logic & Syntax",
      color: "from-blue-600 to-cyan-400",
      skills: [
        { name: "JavaScript", level: 95 },
        { name: "TypeScript", level: 90 },
        { name: "Java & Python", level: 85 }
      ]
    },
    {
      title: "Web Development",
      icon: <Layers />,
      tagline: "Modern UI Architectures",
      color: "from-cyan-500 to-blue-400",
      skills: [
        { name: "React", level: 95 },
        { name: "HTML5", level: 94 },
        { name: "CSS3", level: 90 }
      ]
    },
    {
      title: "Back-End & Databases",
      icon: <Cpu />,
      tagline: "Data Handling & Engines",
      color: "from-indigo-600 to-purple-400",
      skills: [
        { name: ".NET Framework", level: 85 },
        { name: "SQL & MongoDB", level: 88 },
        { name: "Firebase & JSON", level: 92 }
      ]
    },
    {
      title: "UI/UX Design",
      icon: <Palette />,
      tagline: "Visual Strategy & Layout",
      color: "from-rose-500 to-pink-400",
      skills: [
        { name: "Figma Mastery", level: 92 },
        { name: "Wireframing & Prototyping", level: 88 },
        { name: "Responsive Design", level: 94 }
      ]
    },
    {
      title: "Tools & Practices",
      icon: <Globe />,
      tagline: "Workflows & Protocols",
      color: "from-emerald-500 to-teal-400",
      skills: [
        { name: "Git & GitHub", level: 92 },
        { name: "REST APIs", level: 94 }
      ]
    },
    {
      title: "Core Concepts",
      icon: <Layout />,
      tagline: "Theoretical Architectures",
      color: "from-orange-500 to-yellow-400",
      skills: [
        { name: "Data Structures & Algos", level: 88 },
        { name: "Object-Oriented Programming", level: 92 }
      ]
    }
  ];

  const softSkills = [
    "Cross-Functional Collaboration",
    "International Teamwork",
    "Problem Solving",
    "Analytical Thinking",
    "Interpersonal Skills",
    "Attention to Detail",
    "Adaptability & Initiative",
    "Time Management",
    "Public Speaking & Communication",
    "Reliability & Organization"
  ];

  return (
    <section id="skills" ref={containerRef} className="relative py-32 px-6 bg-[#030712] overflow-hidden">
      {/* Space Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/20 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/20 blur-[120px]" />
      </div>

      <div className="container max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center mb-24 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-mono mb-4"
          >
            <Cpu className="w-3 h-3 animate-pulse" />
            <span>INTELLIGENCE_LAYER_ACTIVE</span>
          </motion.div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Superiority</span>
          </h2>
          <p className="text-slate-400 max-w-2xl font-mono text-sm uppercase tracking-widest">
            // Mapping the intersection of logic, layout development, and database architecture
          </p>
        </div>

        <div className="relative mb-24">
          {/* PROGRESS LINE: Neural Circuit SVG */}
          <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-full max-w-4xl hidden lg:block pointer-events-none z-0">
            <svg width="100%" height="100%" viewBox="0 0 800 1000" fill="none" className="opacity-20">
              <motion.path
                d="M400 0V100C400 150 100 150 100 200V300C100 350 700 350 700 400V500C700 550 400 550 400 600V1000"
                stroke="url(#lineGradient)"
                strokeWidth="2"
                style={{ pathLength }}
              />
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {categories.map((cat, i) => (
              <SkillCard key={i} category={cat} index={i} />
            ))}
          </div>
        </div>

        {/* Soft Skills Section */}
        <div className="relative z-10 max-w-5xl mx-auto border border-white/5 bg-slate-900/30 rounded-3xl p-8 backdrop-blur-md">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400 border border-purple-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Collaborative Framework</h3>
              <p className="text-xs font-mono text-slate-500 uppercase tracking-wider">Human Interaction Layer & Adaptability</p>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3">
            {softSkills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800/40 border border-slate-700/50 hover:border-blue-500/30 hover:bg-slate-800/80 transition-all group cursor-default"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 group-hover:text-cyan-400 transition-colors" />
                <span className="text-xs text-slate-300 font-medium group-hover:text-white transition-colors">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Status Bar */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 flex flex-wrap justify-center gap-8 border-t border-white/5 pt-10"
        >
          {['LATENCY: 12ms', 'CORE: STABLE', 'UPTIME: 99.9%', 'ENV: PRODUCTION'].map((status) => (
            <div key={status} className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-blue-500 animate-ping" />
              <span className="text-[10px] font-mono text-slate-500">{status}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;