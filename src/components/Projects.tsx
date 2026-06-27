import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Rocket, Sparkles, HelpCircle } from "lucide-react";

const Projects = () => {
  const projects: {
    title: string;
    description: string;
    tags: string[];
    glow: string;
    accent: string;
    isPlaceholder?: boolean;
  }[] = [
    {
      title: "Aura E-Commerce",
      description: "Engineered a modern e-commerce application for apparel, integrating an intuitive administrative dashboard with full CRUD capabilities that enables store owners to dynamically manage, add, and update clothing inventory.",
      tags: ["React", ".NET", "SQL", "Tailwind CSS"],
      glow: "shadow-pink-500/20",
      accent: "text-pink-400"
    },
    {
      title: "StudyHub & StudentCareer",
      description: "Conceived and built a comprehensive web application for academic and career support, integrating the Gemini API to deliver intelligent, real-time study assistance while utilizing Firebase for secure authentication and live data storage.",
      tags: ["React", "Firebase", "Gemini API", "AI Integration"],
      glow: "shadow-blue-500/20",
      accent: "text-blue-400"
    },
    {
      title: "Interior Design Portfolio",
      description: "Designed and developed a dynamic portfolio website for interior design, featuring a custom administrative dashboard that empowers the client to seamlessly add, edit, or delete design projects and media assets in real time.",
      tags: ["React", ".NET", "SQL", "Tailwind CSS"],
      glow: "shadow-amber-500/20",
      accent: "text-amber-400"
    },
    {
      title: "Oigetit News (AI News App)",
      description: "Designed and developed an AI-driven news credibility platform, leading UI/UX design and front-end engineering to translate complex reliability scores into intuitive, responsive user components.",
      tags: ["React", "Tailwind CSS", "Figma", "UX Design"],
      glow: "shadow-purple-500/20",
      accent: "text-purple-400"
    },
    {
      title: "Personal Brand Portfolios",
      description: "Developed a series of responsive portfolio websites featuring custom aesthetic themes and highly interactive UI elements driven by React state and hooks, supported by a structured .NET back-end.",
      tags: ["React", ".NET", "CSS3", "Responsive UI"],
      glow: "shadow-emerald-500/20",
      accent: "text-emerald-400"
    },
  {
  title: "HR Management Platform",
  description: "Developed a comprehensive HR platform that manages employee records, collaboration, assets, and locations with an intuitive interface and real-time updates.",
  tags: ["React", "HR System", "Dashboard", "Collaboration", "Frontend"],
  glow: "shadow-purple-500/20",
  accent: "text-purple-400"
},
{
  title: "ElectroHub E-Commerce",
  description: "Built a full-featured e-commerce platform for tech products including laptops, smartphones, and accessories with product listings, filtering, and responsive UI.",
  tags: ["React", "E-Commerce", "Tech Store", "UI/UX", "Frontend"],
  glow: "shadow-blue-500/20",
  accent: "text-blue-400"
},
    {
      title: "CRUD TABLE",
      description: "Implemented a dynamic data grid supporting search, sort, pagination, and editable rows with high performance.",
      tags: ["React", "CRUD", "Data Management", "Frontend"],
      glow: "shadow-cyan-500/20",
      accent: "text-cyan-400"
    },
    {
      title: "Unity Academy",
      description: "Modern and responsive school website featuring academic plans, programs, and integrated location map.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      glow: "shadow-indigo-500/20",
      accent: "text-indigo-400"
    },
    {
      title: "JobLine",
      description: "Frontend job finder website designed to help users explore job opportunities through a clean interface.",
      tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
      glow: "shadow-emerald-500/20",
      accent: "text-emerald-400"
    }
  ];

  return (
    <section id="projects" className="relative py-24 px-6 bg-[#030712] overflow-hidden">
      {/* --- Space Background Elements --- */}
      <div className="absolute inset-0 z-0">
        {/* Animated Nebula Glows */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Stars Overlay */}
        <div className="absolute inset-0 opacity-30" 
             style={{ 
               backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`, 
               backgroundSize: '50px 50px' 
             }} 
        />
      </div>

      <div className="container max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-medium mb-6">
            <Rocket className="w-4 h-4" />
            <span>Portfolio</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">SpaceCrafts</span>
          </h2>
          
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Exploring the digital frontier through modern web technologies. 
            Each project represents a focused effort to bridge functional backend systems with intuitive client experiences.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={project.isPlaceholder ? {} : { y: -10 }}
            >
              <Card className={`group relative h-full bg-slate-900/40 backdrop-blur-xl transition-all duration-500 flex flex-col overflow-hidden shadow-2xl ${
                project.isPlaceholder 
                  ? 'border-dashed border-slate-800' 
                  : `border-slate-800 hover:border-blue-500/50 ${project.glow}`
              }`}>
                {/* Neon Top Border Effect (Hidden on placeholder) */}
                {!project.isPlaceholder && (
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                )}
                
                <div className="p-8 flex flex-col h-full relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`p-3 rounded-2xl bg-slate-800/50 border transition-all duration-500 ${
                      project.isPlaceholder 
                        ? 'border-slate-800 text-slate-600' 
                        : 'border-slate-700 group-hover:border-blue-500/50 group-hover:bg-blue-500/10'
                    }`}>
                      {project.isPlaceholder ? (
                        <HelpCircle className="w-6 h-6" />
                      ) : (
                        <Sparkles className={`w-6 h-6 ${project.accent}`} />
                      )}
                    </div>
                    {!project.isPlaceholder && (
                      <motion.div 
                        whileHover={{ rotate: 45 }}
                        className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </motion.div>
                    )}
                  </div>
                  
                  <h3 className={`text-2xl font-bold mb-3 transition-colors duration-300 ${
                    project.isPlaceholder ? 'text-slate-500' : 'text-white group-hover:text-blue-400'
                  }`}>
                    {project.title}
                  </h3>
                  
                  <p className={`mb-8 leading-relaxed flex-grow text-sm md:text-base ${
                    project.isPlaceholder ? 'text-slate-600' : 'text-slate-400'
                  }`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex} 
                        variant="secondary"
                        className={`border transition-colors duration-300 ${
                          project.isPlaceholder
                            ? 'bg-slate-900/50 text-slate-600 border-slate-800/80'
                            : 'bg-blue-500/5 text-blue-300 border-blue-500/20 group-hover:bg-blue-500/20'
                        }`}
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Subtle Grid Background for Card */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none group-hover:opacity-[0.07] transition-opacity duration-500" 
                     style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: '20px 20px' }} 
                />
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;