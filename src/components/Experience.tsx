import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Rocket, 
  Globe 
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Experience = () => {
  const containerRef = useRef(null);
  
  // Progress line scroll logic
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 20%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  const experiences = [
    {
      title: "Full-Stack Developer & UI/UX Designer",
      organization: "Freelance",
      period: "Jan 2026 - Present",
      location: "Remote",
      items: [
        "Manage end-to-end development lifecycle of web applications using React, .NET, and SQL.",
        "Collaborate directly with clients to deliver responsive, user-centered digital solutions.",
        "Implement responsive design structures and robust backend data integrations.",
        "Deliver tailored software solutions optimizing client operational workflows."
      ]
    },
    {
      title: "UI/UX Developer Intern",
      organization: "Oigetit",
      period: "Mar 2026 - Apr 2026",
      location: "USA / Remote",
      items: [
        "Designed interactive Figma prototypes aligned with modern design standards.",
        "Implemented responsive React components for enhanced application performance.",
        "Collaborated with cross-functional teams to translate wireframes into live products.",
        "Optimized interface structures to build highly user-centric web platforms."
      ]
    },
    {
      title: "ITC Academic Assistant",
      organization: "Arab Open University (AOU)",
      period: "Oct 2025 - Jan 2026",
      location: "Beirut, Lebanon",
      items: [
        "Supported daily academic operations by managing complex administrative datasets.",
        "Utilized advanced Excel formulas to process and integrity-check student records.",
        "Executed precise academic calculations ensuring data-handling precision.",
        "Assisted in maintaining technical database systems for academic staff."
      ]
    },
    {
      title: "Web Development Intern",
      organization: "Ogero",
      period: "Aug 2024 - Sept 2024",
      location: "Beirut, Lebanon",
      items: [
        "Gained hands-on experience in corporate data management and modern JavaScript.",
        "Worked alongside senior development teams to debug and refine web applications.",
        "Assisted in testing internal tools to identify and resolve software anomalies.",
        "Explored production-grade software development practices within telecom infrastructure."
      ]
    }
  ];

  const education = [
    {
      title: "Bachelor of Computer Science",
      organization: "Arab Open University",
      location: "Beirut, Lebanon",
      period: "2022-2026",
      gpa: "3.7 / 4.0",
      details: "Focusing on Software Engineering, Data Structures, and Website Development."
    }
  ];

  const certifications = [
    "IBM Front-End Development",
    "Advanced JavaScript Development",
    "Learn React from Zero to Hero",
    "Bug Bounty Workshop",
  ];

  return (
    <section id="experience" ref={containerRef} className="relative py-32 px-6 bg-[#030712] overflow-hidden">
      {/* Background Space Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[120px]" />
      </div>

      <div className="container max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-mono mb-4 tracking-widest">
            <Globe className="w-3 h-3 animate-spin-slow" />
            <span>CAREER_TRAJECTORY_V2</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
            Experience & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Credentials</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* LEFT: Experience with Progress Line (Span 8) */}
          <div className="lg:col-span-8 relative">
            <h3 className="flex items-center gap-3 text-white font-bold uppercase tracking-[0.2em] text-xs mb-12">
              <Briefcase className="text-blue-500 w-5 h-5" /> Professional Flight Log
            </h3>

            {/* Vertical Progress Line */}
            <div className="absolute left-[11px] top-16 bottom-0 w-[1px] bg-slate-800" />
            <motion.div 
              style={{ scaleY, originY: 0 }}
              className="absolute left-[11px] top-16 bottom-0 w-[1px] bg-gradient-to-b from-blue-500 via-cyan-400 to-purple-600 shadow-[0_0_10px_rgba(59,130,246,0.5)] z-10"
            />

            <div className="space-y-12 pl-10">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline Dot */}
                  <div className="absolute -left-[35px] top-2 w-3 h-3 rounded-full bg-slate-900 border border-blue-500 group-hover:bg-blue-500 transition-colors shadow-[0_0_10px_rgba(59,130,246,0.5)] z-20" />
                  
                  <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-2xl backdrop-blur-sm group-hover:border-blue-500/30 transition-all duration-500">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                      <div>
                        <h4 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">{exp.title}</h4>
                        <p className="text-blue-400 font-mono text-sm tracking-wide">{exp.organization}</p>
                      </div>
                      <div className="flex flex-col text-[10px] font-mono text-slate-500 space-y-1">
                        <span className="flex items-center gap-1.5"><Calendar size={12} className="text-blue-500" /> {exp.period}</span>
                        <span className="flex items-center gap-1.5"><MapPin size={12} /> {exp.location}</span>
                      </div>
                    </div>
                    
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {exp.items.map((item, i) => (
                        <li key={i} className="flex gap-3 text-slate-400 text-xs leading-relaxed group-hover:text-slate-300 transition-colors">
                          <span className="text-blue-500 font-mono mt-0.5">»</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: Education & Certs (Span 4) */}
          <div className="lg:col-span-4 space-y-12">
            
            {/* Education Module */}
            <div className="space-y-8">
              <h3 className="flex items-center gap-3 text-white font-bold uppercase tracking-[0.2em] text-xs">
                <GraduationCap className="text-purple-500 w-5 h-5" /> Academic Core
              </h3>
              {education.map((edu, index) => (
                <div key={index} className="relative group">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-10 group-hover:opacity-30 transition blur" />
                  <div className="relative bg-slate-900 border border-slate-800 p-6 rounded-2xl overflow-hidden">
                    <div className="flex justify-between items-start mb-4">
                      <Badge className="border border-blue-500/50 text-blue-400 font-mono text-[10px]">
                        GPA: {edu.gpa}
                      </Badge>
                      <Rocket className="text-slate-700 w-8 h-8 rotate-45" />
                    </div>
                    <h4 className="font-bold text-white text-lg mb-1">{edu.title}</h4>
                    <p className="text-purple-400 text-sm font-medium mb-2">{edu.organization}</p>
                    <p className="text-slate-500 text-[10px] font-mono mb-4">{edu.period}</p>
                    <div className="h-px bg-gradient-to-r from-slate-800 to-transparent mb-4" />
                    <p className="text-slate-400 text-xs leading-relaxed italic">
                      "{edu.details}"
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Certifications Module */}
            <div className="space-y-8">
              <h3 className="flex items-center gap-3 text-white font-bold uppercase tracking-[0.2em] text-xs">
                <Award className="text-cyan-500 w-5 h-5" /> Verified Clearances
              </h3>
              <div className="space-y-3">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 8 }}
                    className="group flex items-center justify-between p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:bg-blue-500/5 hover:border-blue-500/40 transition-all cursor-default"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-slate-800 rounded-lg group-hover:text-blue-400 transition-colors">
                        <ShieldCheck size={16} />
                      </div>
                      <span className="text-xs text-slate-300 font-medium group-hover:text-white transition-colors">{cert}</span>
                    </div>
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,1)]" />
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;