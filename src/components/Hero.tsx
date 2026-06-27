import React, { useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, FileText, ChevronRight, Sparkles, Terminal } from "lucide-react";

// --- TYPEWRITER LOGIC ---
const Typewriter = ({ words }: { words: string[] }) => {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (subIndex === words[index].length + 1 && !reverse) {
      setTimeout(() => setReverse(true), 2000);
      return;
    }
    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 40 : 80);
    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span className="text-blue-400 font-mono italic">
      {words[index].substring(0, subIndex)}
      <span className="inline-block w-[2px] h-[0.8em] bg-blue-500 ml-1 animate-pulse" />
    </span>
  );
};

// --- GALAXY ELEMENTS (Optimized) ---
const StarField = () => {
  const stars = useMemo(() => [...Array(80)].map((_, i) => ({
    id: i,
    top: `${Math.random() * 100}%`,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 2 + 1,
  })), []);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      {stars.map((star) => (
        <div
          key={star.id}
          className="absolute bg-white rounded-full opacity-20"
          style={{
            top: star.top,
            left: star.left,
            width: star.size,
            height: star.size,
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  const phrases = [
    "Scalable Web Apps",
    "Cloud Architectures",
    "Modern UI/UX",
    "Firebase Logic"
  ];

  return (
    <section className="relative min-h-screen flex items-center bg-[#020617] text-white overflow-hidden selection:bg-blue-500/30">
      {/* 1. COSMIC BACKGROUND */}
      <StarField />
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="shooting-star" style={{ top: '20%', left: '80%', animationDelay: '0s' }} />
        <div className="shooting-star" style={{ top: '40%', left: '90%', animationDelay: '4s' }} />
        <div className="shooting-star" style={{ top: '10%', left: '30%', animationDelay: '7s' }} />
      </div>

      {/* Ambient Glows */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-900/20 rounded-full blur-[120px]" />

      <div className="container relative z-10 px-6 mx-auto mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* 2. ARCHITECTURAL NAME STYLE (Left Side) */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Decorative vertical line */}
              <div className="absolute -left-6 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-blue-500/50 to-transparent hidden md:block" />
              
              <div className="relative">
                {/* Background Shadow Text */}
                <span className="absolute -top-12 -left-4 text-7xl md:text-9xl font-bold text-white/[0.03] select-none whitespace-nowrap">
                  DEVELOPER
                </span>
                
                <h1 className="text-6xl md:text-[110px] leading-none font-black tracking-tighter">
                  <span className="block text-white drop-shadow-2xl">HIBA</span>
                  <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500 drop-shadow-sm">
                    AL MOSTAFA
                  </span>
                </h1>
                
                <div className="mt-6 flex items-center gap-4 text-slate-500 font-mono tracking-widest text-xs uppercase">
                  <Terminal size={14} className="text-blue-500" />
                  <span>Based in Lebanon // Full-Stack Engineer</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* 3. TYPEWRITER & ACTION (Right Side) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-8 bg-white/[0.02] border border-white/[0.05] p-8 md:p-10 rounded-3xl backdrop-blur-xl"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-tighter">
                  <Sparkles size={12} />
                  Available for Hire
                </div>
                
                <p className="text-xl md:text-2xl font-light text-slate-300 leading-relaxed">
                  I specialize in engineering <br />
                  <Typewriter words={phrases} />
                </p>
                
                <p className="text-slate-400 text-sm md:text-base leading-relaxed max-w-sm">
                  Merging precision code with fluid design to create high-performance digital products that scale.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl h-14 px-8 group">
                  Contact Me
                  <ChevronRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="icon" className="h-14 w-14 rounded-xl border-slate-800 bg-slate-900/50 hover:bg-blue-600 hover:text-white transition-colors">
                    <Github size={20} />
                  </Button>
                  <Button variant="outline" size="icon" className="h-14 w-14 rounded-xl border-slate-800 bg-slate-900/50 hover:bg-blue-600 hover:text-white transition-colors">
                    <FileText size={20} />
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* 4. HORIZONTAL STATS BAR (Lower) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-24 pt-8 border-t border-white/[0.05] grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { label: "Experience", value: "2+ Years" },
            { label: "Projects", value: "10+ Built" },
            { label: "Core Technologies", value: "React, .NET, & SQL" },
            { label: "Client Satisfaction", value: "100%" }
          ].map((stat, i) => (
            <div key={i} className="group cursor-default">
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-1 group-hover:text-blue-400 transition-colors">
                {stat.label}
              </p>
              <p className="text-lg font-bold text-slate-200">{stat.value}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .shooting-star {
          position: absolute;
          width: 2px;
          height: 2px;
          background: white;
          border-radius: 50%;
          box-shadow: 0 0 0 4px rgba(255,255,255,0.1), 0 0 0 8px rgba(255,255,255,0.1), 0 0 20px rgba(255,255,255,1);
          animation: animate 6s linear infinite;
        }
        .shooting-star::before {
          content: '';
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 300px;
          height: 1px;
          background: linear-gradient(90deg, #fff, transparent);
        }
        @keyframes animate {
          0% { transform: rotate(315deg) translateX(0); opacity: 0; }
          70% { opacity: 1; }
          100% { transform: rotate(315deg) translateX(-1000px); opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default Hero;