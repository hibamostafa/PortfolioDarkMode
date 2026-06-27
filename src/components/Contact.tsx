import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  Send, 
  MessageSquare, 
  Radio, 
  Sparkles,
  ArrowUpRight,
  Globe
} from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Secure Protocol",
      value: "hibamoustafa93@gmail.com",
      href: "mailto:hibamoustafa93@gmail.com",
      color: "group-hover:text-blue-400"
    },
    {
      icon: Phone,
      label: "Comms Frequency",
      value: "+961 70 793 988",
      href: "tel:+96170793988",
      color: "group-hover:text-cyan-400"
    },
    {
      icon: MapPin,
      label: "Base Coordinates",
      value: "Beirut, Lebanon",
      href: null,
      color: "group-hover:text-purple-400"
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      label: "Source Code",
      href: "https://github.com/hibamoustafa",
      sub: "github.io/hibamoustafa"
    },
    {
      icon: Linkedin,
      label: "Professional Link",
      href: "https://www.linkedin.com/in/hiba-al-mostafa-5a7a03230",
      sub: "linkedin.com/in/hiba"
    }
  ];

  return (
    <section id="contact" className="relative py-32 px-6 bg-[#030712] overflow-hidden">
      {/* --- Global Background Nebula --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px]" />
      </div>

      <div className="container max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-[10px] font-mono mb-4 tracking-widest uppercase">
            <Radio className="w-3 h-3 animate-pulse" />
            <span>Establishing Uplink...</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">Touch</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto font-mono text-sm uppercase tracking-[0.2em]">
            // Signal received. Ready for new mission parameters.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Side: Contact & Social Nodes (Span 4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="group relative bg-slate-900/40 border-white/5 hover:border-blue-500/50 backdrop-blur-xl transition-all duration-500 p-6 overflow-hidden">
                    <div className="flex items-center gap-5 relative z-10">
                      <div className="p-3 rounded-xl bg-slate-800 border border-slate-700 group-hover:bg-blue-600/20 group-hover:border-blue-500/50 transition-all duration-500">
                        <info.icon className={`w-5 h-5 text-slate-400 transition-colors ${info.color}`} />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">{info.label}</span>
                        {info.href ? (
                          <a href={info.href} className="text-white font-medium hover:text-blue-400 transition-colors truncate">
                            {info.value}
                          </a>
                        ) : (
                          <span className="text-white font-medium">{info.value}</span>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-1 gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="group flex items-center justify-between p-5 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-blue-500/30 hover:bg-blue-600/5 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-slate-800 text-slate-400 group-hover:text-white transition-colors">
                        <social.icon className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                       <span className="text-xs font-bold text-white tracking-wide">{social.label}</span>
                       <span className="text-[10px] text-slate-500 font-mono tracking-tight">{social.sub}</span>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-blue-400 transition-all" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Side: Central Hub CTA (Span 8) */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="relative overflow-hidden h-full p-8 md:p-16 rounded-[2.5rem] bg-[#0B1120]/60 border-white/5 backdrop-blur-2xl shadow-2xl group">
              
              {/* Inner Space Decor */}
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] animate-pulse" />
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px]" />
              
              {/* Starfield overlay inside the card */}
              <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
                   style={{ backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`, backgroundSize: '40px 40px' }} 
              />

              <div className="relative z-10 text-center py-4">
                {/* Animated Signal Icon */}
                <div className="w-24 h-24 rounded-3xl bg-slate-900 border border-blue-500/30 flex items-center justify-center mb-10 mx-auto relative group-hover:border-blue-400 transition-colors">
                  <div className="absolute inset-0 rounded-3xl bg-blue-500/20 animate-ping opacity-20" />
                  <div className="absolute -inset-2 bg-blue-500/10 rounded-3xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                  <MessageSquare className="w-10 h-10 text-blue-400" />
                </div>
                
                <h3 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tight">
                  Launch a <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-indigo-300">Project</span> Together?
                </h3>
                
                <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-xl mx-auto leading-relaxed">
                  I'm currently accepting new missions for modern web and mobile applications. 
                  Let's turn your vision into a <span className="text-blue-300">digital reality</span>.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                  <Button 
                    size="lg"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-12 py-8 rounded-2xl transition-all shadow-[0_0_30px_rgba(37,99,235,0.3)] group overflow-hidden relative border-none"
                    asChild
                  >
                    <a href="mailto:hibamoustafa93@gmail.com">
                      <span className="relative z-10 flex items-center">
                        <Send className="mr-3 h-6 w-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                        Initiate Uplink
                      </span>
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </a>
                  </Button>
                  
                  <div className="flex items-center gap-3 px-6 py-4 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl group/badge hover:bg-white/10 transition-colors">
                     <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                     <span className="text-xs font-mono text-slate-300 uppercase tracking-widest">Latency: Low // Active</span>
                  </div>
                </div>
              </div>

              {/* Decorative side text */}
              <div className="absolute bottom-8 right-12 opacity-5 pointer-events-none hidden lg:block">
                 <p className="text-[120px] font-black text-white select-none leading-none tracking-tighter uppercase italic">SIGNAL</p>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* --- Footer Component --- */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-32 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8"
        >
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-slate-500 font-mono text-[10px] tracking-[0.3em] uppercase">
              © 2024 Hiba Mostafa // System_Operational
            </p>
            <p className="text-[9px] text-slate-600 font-mono flex items-center gap-1 uppercase tracking-widest">
                Built with React <Globe className="w-2 h-2" /> Stardust Engine
            </p>
          </div>
          
          <div className="flex gap-4">
            {['ENCRYPTED', 'SECURE_CHANNEL', 'V_4.0'].map((tag) => (
              <span key={tag} className="text-[9px] font-mono text-blue-400/50 border border-blue-500/20 px-3 py-1 rounded-full bg-blue-500/5 hover:border-blue-400/50 hover:text-blue-300 transition-colors cursor-default">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;