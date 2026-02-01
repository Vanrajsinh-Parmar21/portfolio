import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, Shield, FileSearch, Code, Server, 
  ExternalLink, Mail, Linkedin, ChevronRight, Download, Cpu 
} from 'lucide-react';

// --- DATA FROM RESUME ---
const PORTFOLIO_DATA = {
  name: "Vanrajsinh Parmar",
  title: "Cybersecurity Analyst",
  tagline: "Securing the digital frontier through automated forensics & threat analysis.",
  about: "Entry-level Cybersecurity professional with expertise in Network Monitoring, Incident Response, and Threat Analysis. Adept at analyzing security incidents and composing executive-level reports. Experienced in risk assessment and firewall configuration.",
  contact: {
    email: "vanrajparmar91@gmail.com",
    phone: "+91-9512839312",
    linkedin: "https://www.linkedin.com/in/vanrajsinh-parmar-5055001a4/"
  },
  skills: [
    { category: "Digital Forensics", tools: ["Autopsy", "FTK Imager", "Volatility", "Windows Internals", "Android Forensics"] },
    { category: "SOC & IR", tools: ["Wireshark", "Nmap", "Log Analysis", "Traffic Analysis", "Sysinternals"] },
    { category: "Malware & Threat", tools: ["YARA", "Any.Run", "VirusTotal", "Static Analysis", "Risk Assessment"] }
  ],
  projects: [
    {
      id: 1,
      title: "BrahmaAstraX",
      subtitle: "Automated Android Forensic Framework",
      tech: ["Python", "ADB", "Static Analysis"],
      description: "Forensic automation logic for static APK analysis, reducing manual inspection time by 40%. Engineered logic to automatically flag 15+ types of Critical IOCs including dangerous permissions.",
      impact: "Reduced inspection time by 40% & validated accuracy using ADB."
    },
    {
      id: 2,
      title: "Windows Triage Sentinel",
      subtitle: "Incident Response Automation",
      tech: ["Python", "System Internals", "Live Forensics"],
      description: "Built a script to automate acquisition of 10+ critical Windows artifacts (Prefetch, Shimcache, Event Logs) in under 5 minutes with minimal system footprint (<50MB RAM).",
      impact: "Accelerated triage time by 90% while maintaining forensic integrity."
    },
    {
      id: 3,
      title: "Fake Social Media Detection",
      subtitle: "Threat Detection Model",
      tech: ["Machine Learning", "Metadata Analysis", "Python"],
      description: "Developed a threat detection model to identify fraudulent personas by analyzing metadata patterns across 5,000+ profiles. Flagged synthetic identities based on entropy.",
      impact: "Analyzed 5,000+ profiles to identify high-entropy synthetic users."
    }
  ],
  experience: [
    {
      role: "M.Sc. Digital Forensics & IT",
      org: "National Forensic Sciences University",
      date: "2024 - Present",
      desc: "Specializing in advanced forensic techniques and information security."
    },
    {
      role: "Ethical Hacking Program",
      org: "CDAC (Instructor-led)",
      date: "Apr 2025 - Jun 2025",
      desc: "Performed guided vulnerability assessment labs using Nmap/Wireshark. Analyzed SOC attack techniques."
    },
    {
      role: "B.Tech Computer Science (Cybersecurity)",
      org: "Rashtriya Raksha University",
      date: "2017 - 2023",
      desc: "Foundation in cybersecurity principles and computer science."
    }
  ]
};

const Section = ({ children, id, className = "" }) => (
  <section id={id} className={`py-20 px-6 md:px-20 max-w-6xl mx-auto ${className}`}>
    {children}
  </section>
);

const App = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="min-h-screen font-sans selection:bg-cyber-green selection:text-cyber-navy">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full backdrop-blur-md bg-cyber-navy/80 z-50 border-b border-cyber-light/10">
        <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto">
          <div className="text-cyber-green font-mono font-bold text-xl">VP.</div>
          <div className="hidden md:flex gap-8 text-sm font-mono text-cyber-light">
            {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-cyber-green transition-colors">
                <span className="text-cyber-green mr-1">0{['About', 'Skills', 'Projects', 'Experience', 'Contact'].indexOf(item) + 1}.</span> 
                {item}
              </a>
            ))}
          </div>
          <a href="/resume.pdf" className="border border-cyber-green text-cyber-green px-4 py-2 rounded font-mono text-sm hover:bg-cyber-green/10 transition-all flex items-center gap-2">
            <Download size={16} /> Resume
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <Section id="about" className="pt-40 min-h-screen flex flex-col justify-center">
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="text-cyber-green font-mono mb-4"
        >
          Hi, my name is
        </motion.p>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold text-gray-100 mb-4"
        >
          {PORTFOLIO_DATA.name}.
        </motion.h1>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl font-bold text-cyber-slate mb-6"
        >
          I analyze digital footprints.
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="max-w-xl text-cyber-slate text-lg leading-relaxed mb-10"
        >
          I am a {PORTFOLIO_DATA.title} specializing in <span className="text-cyber-green">DFIR</span>, <span className="text-cyber-green">SOC Operations</span>, and <span className="text-cyber-green">Threat Intelligence</span>. 
          Currently focused on building automated triage tools and reducing incident response times.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        >
          <a href="#projects" className="inline-block py-4 px-8 border border-cyber-green text-cyber-green rounded hover:bg-cyber-green/10 transition-all font-mono">
            Check out my work
          </a>
        </motion.div>
      </Section>

      {/* --- SKILLS SECTION --- */}
      <Section id="skills">
        <div className="flex items-center gap-4 mb-10">
          <span className="text-cyber-green font-mono text-xl">02.</span>
          <h2 className="text-2xl font-bold text-gray-100">Technical Arsenal</h2>
          <div className="h-[1px] bg-cyber-slate/30 w-60"></div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {PORTFOLIO_DATA.skills.map((skillGroup, idx) => (
            <div key={idx} className="bg-cyber-light/5 p-6 rounded hover:-translate-y-2 transition-transform duration-300 border border-transparent hover:border-cyber-green/30">
              <div className="text-cyber-green mb-4">
                {idx === 0 ? <FileSearch size={32}/> : idx === 1 ? <Shield size={32}/> : <Cpu size={32}/>}
              </div>
              <h3 className="text-xl font-bold text-gray-100 mb-4">{skillGroup.category}</h3>
              <ul className="space-y-2">
                {skillGroup.tools.map(tool => (
                  <li key={tool} className="flex items-center gap-2 text-cyber-slate font-mono text-sm">
                    <span className="text-cyber-green">▹</span> {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* --- PROJECTS SECTION --- */}
      <Section id="projects">
        <div className="flex items-center gap-4 mb-10">
          <span className="text-cyber-green font-mono text-xl">03.</span>
          <h2 className="text-2xl font-bold text-gray-100">Evidence Locker (Projects)</h2>
          <div className="h-[1px] bg-cyber-slate/30 w-40"></div>
        </div>

        <div className="grid gap-12">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <div key={project.id} className="group relative grid md:grid-cols-12 gap-4 items-center">
              {/* Content Side */}
              <div className={`md:col-span-7 ${idx % 2 === 0 ? 'md:order-1' : 'md:order-2 md:text-right'} z-10`}>
                <p className="font-mono text-cyber-green text-sm mb-2">Featured Project</p>
                <h3 className="text-2xl font-bold text-gray-100 mb-4 group-hover:text-cyber-green transition-colors cursor-pointer" onClick={() => setActiveProject(project)}>
                  {project.title}
                </h3>
                <div className="bg-cyber-light/10 p-6 rounded text-cyber-slate mb-4 shadow-xl backdrop-blur-sm">
                  <p>{project.description}</p>
                </div>
                <ul className={`flex flex-wrap gap-4 text-sm font-mono text-cyber-slate mb-6 ${idx % 2 !== 0 && 'md:justify-end'}`}>
                  {project.tech.map(t => <li key={t}>{t}</li>)}
                </ul>
                <div className={`flex gap-4 ${idx % 2 !== 0 && 'md:justify-end'}`}>
                  <button onClick={() => setActiveProject(project)} className="text-gray-100 hover:text-cyber-green">
                    <ExternalLink size={20} />
                  </button>
                  <button className="text-gray-100 hover:text-cyber-green">
                    <Code size={20} />
                  </button>
                </div>
              </div>

              {/* Decorative "Folder" Side */}
              <div className={`hidden md:block md:col-span-5 ${idx % 2 === 0 ? 'md:order-2' : 'md:order-1'} relative`}>
                <div className="w-full h-64 bg-cyber-light/10 rounded border border-cyber-green/20 hover:border-cyber-green/50 transition-colors flex items-center justify-center cursor-pointer" onClick={() => setActiveProject(project)}>
                  <Terminal size={64} className="text-cyber-green/40 group-hover:text-cyber-green transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* --- EXPERIENCE SECTION --- */}
      <Section id="experience" className="max-w-2xl">
        <div className="flex items-center gap-4 mb-10">
          <span className="text-cyber-green font-mono text-xl">04.</span>
          <h2 className="text-2xl font-bold text-gray-100">Timeline</h2>
          <div className="h-[1px] bg-cyber-slate/30 w-40"></div>
        </div>
        
        <div className="border-l-2 border-cyber-light/20 ml-3 space-y-12">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <div key={idx} className="relative pl-8">
              <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyber-navy border-2 border-cyber-green"></span>
              <h3 className="text-xl font-bold text-gray-100">{exp.role}</h3>
              <p className="font-mono text-cyber-green text-sm mb-2">{exp.org} | {exp.date}</p>
              <p className="text-cyber-slate">{exp.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* --- CONTACT SECTION --- */}
      <Section id="contact" className="text-center py-40">
        <span className="text-cyber-green font-mono text-xl mb-4 block">05. What's Next?</span>
        <h2 className="text-5xl font-bold text-gray-100 mb-6">Get In Touch</h2>
        <p className="text-cyber-slate text-lg max-w-xl mx-auto mb-10">
          I am currently looking for entry-level opportunities in Digital Forensics and SOC operations. 
          My inbox is always open for inquiries.
        </p>
        <a href={`mailto:${PORTFOLIO_DATA.contact.email}`} className="inline-block py-4 px-10 border border-cyber-green text-cyber-green rounded hover:bg-cyber-green/10 transition-all font-mono font-bold">
          Say Hello
        </a>
      </Section>

      {/* --- FOOTER --- */}
      <footer className="text-center py-6 text-cyber-slate text-sm font-mono">
        <div className="flex justify-center gap-6 mb-4">
          <a href={PORTFOLIO_DATA.contact.linkedin} className="hover:text-cyber-green"><Linkedin size={20} /></a>
          <a href={`mailto:${PORTFOLIO_DATA.contact.email}`} className="hover:text-cyber-green"><Mail size={20} /></a>
        </div>
        <p>Designed & Built by {PORTFOLIO_DATA.name}</p>
      </footer>

      {/* --- MODAL --- */}
      <AnimatePresence>
        {activeProject && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-cyber-navy/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setActiveProject(null)}
          >
            <motion.div 
              initial={{ y: 50 }} animate={{ y: 0 }} exit={{ y: 50 }}
              className="bg-[#112240] p-8 rounded-lg max-w-2xl w-full border border-cyber-light/10 shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setActiveProject(null)} className="absolute top-4 right-4 text-cyber-slate hover:text-cyber-green">✕</button>
              <h3 className="text-2xl font-bold text-gray-100 mb-2">{activeProject.title}</h3>
              <p className="text-cyber-green font-mono text-sm mb-6">{activeProject.subtitle}</p>
              
              <div className="space-y-4 text-cyber-slate">
                <div>
                  <h4 className="text-gray-100 font-bold mb-1">The Challenge:</h4>
                  <p>{activeProject.description}</p>
                </div>
                <div>
                  <h4 className="text-gray-100 font-bold mb-1">The Impact:</h4>
                  <p>{activeProject.impact}</p>
                </div>
                <div>
                  <h4 className="text-gray-100 font-bold mb-1">Tech Stack:</h4>
                  <ul className="flex gap-2 flex-wrap mt-2">
                    {activeProject.tech.map(t => (
                      <span key={t} className="bg-cyber-green/10 text-cyber-green text-xs px-2 py-1 rounded font-mono">{t}</span>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;