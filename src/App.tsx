/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Cpu, 
  ShieldCheck, 
  Terminal, 
  Code2, 
  Hammer, 
  Briefcase, 
  Award, 
  FileText, 
  Send,
  ChevronRight,
  Monitor,
  Menu,
  X
} from 'lucide-react';

// --- Components ---

const MatrixBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
    const fontSize = 14;
    const columns = width / fontSize;
    const drops: number[] = [];

    for (let i = 0; i < columns; i++) {
      drops[i] = 1;
    }

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 10, 15, 0.05)';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = '#00ff8822'; // Subtle green
      ctx.font = `${fontSize}px Share Tech Mono`;

      for (let i = 0; i < drops.length; i++) {
        const text = characters.charAt(Math.floor(Math.random() * characters.length));
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="canvas-bg opacity-30" />;
};

const SectionHeading = ({ children, icon: Icon }: { children: ReactNode; icon: any }) => (
  <div className="flex items-center gap-3 mb-8">
    <div className="p-2 bg-neon-cyan/10 rounded-lg border border-neon-cyan/30">
      <Icon className="w-6 h-6 text-neon-cyan" />
    </div>
    <h2 className="text-3xl font-display font-bold text-white uppercase tracking-wider">
      {children}
    </h2>
    <div className="flex-grow h-[1px] bg-gradient-to-r from-neon-cyan/50 to-transparent ml-4" />
  </div>
);

const ProgressBar = ({ label, value, colorClass }: { label: string; value: number; colorClass: string }) => (
  <div className="mb-4">
    <div className="flex justify-between mb-1">
      <span className="text-sm font-mono text-gray-400 uppercase tracking-tighter">{label}</span>
      <span className="text-sm font-mono text-neon-cyan">{value}%</span>
    </div>
    <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${value}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`h-full ${colorClass}`}
      />
    </div>
  </div>
);

const ProjectCard = ({ title, desc, tags, github, demo }: { title: string; desc: string; tags: string[]; github: string; demo: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="neon-border bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl group"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-neon-cyan/10 rounded-lg">
        <Monitor className="w-5 h-5 text-neon-cyan" />
      </div>
      <div className="flex gap-2">
        <a href={github} className="p-2 hover:text-neon-cyan transition-colors"><Github className="w-5 h-5" /></a>
        <a href={demo} className="p-2 hover:text-neon-cyan transition-colors"><ExternalLink className="w-5 h-5" /></a>
      </div>
    </div>
    <h3 className="text-xl font-display font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors uppercase tracking-tight">
      {title}
    </h3>
    <p className="text-gray-400 mb-4 font-body leading-relaxed">
      {desc}
    </p>
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => (
        <span key={tag} className="text-[10px] font-mono px-2 py-1 bg-gray-800 text-neon-green/80 border border-neon-green/20 rounded uppercase">
          {tag}
        </span>
      ))}
    </div>
  </motion.div>
);

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <MatrixBackground />
      
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-neon-cyan z-50 origin-left"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 bg-cyber-black/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-display text-xl font-bold text-white tracking-widest flex items-center gap-2">
            <span className="text-neon-cyan">&lt;</span>
            VIKRAM
            <span className="text-neon-cyan">/&gt;</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-8">
            {navLinks.map(link => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-mono uppercase tracking-widest text-gray-400 hover:text-neon-cyan transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden p-2 text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-cyber-black border-t border-white/5 overflow-hidden"
            >
              <div className="flex flex-col p-6 gap-4">
                {navLinks.map(link => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-lg font-mono uppercase tracking-widest text-gray-400 hover:text-neon-cyan transition-colors"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        
        {/* 1. Hero Section */}
        <section className="min-h-[85vh] flex flex-col justify-center items-center text-center py-20">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mb-8"
          >
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-neon-cyan via-cyber-black to-neon-green p-1 relative z-10">
              <div className="w-full h-full rounded-full bg-cyber-black flex items-center justify-center overflow-hidden">
                <span className="text-5xl font-display font-bold text-white tracking-tighter">TV</span>
              </div>
            </div>
            <div className="absolute inset-0 bg-neon-cyan/20 blur-3xl rounded-full" />
          </motion.div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tighter italic glitch-text cursor-default"
          >
            THIRUVIKRAM
          </motion.h1>

          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl font-body text-neon-cyan mb-10 max-w-2xl font-medium tracking-wide"
          >
            Aspiring AI Engineer | Building Smart & Secure Systems
          </motion.p>

          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#projects" 
              className="px-8 py-4 bg-neon-cyan text-cyber-black font-display font-bold uppercase tracking-widest rounded-lg hover:bg-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(0,245,255,0.3)]"
            >
              View Projects
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-neon-cyan text-neon-cyan font-display font-bold uppercase tracking-widest rounded-lg hover:bg-neon-cyan/10 transition-all hover:scale-105 active:scale-95"
            >
              Contact Me
            </a>
          </motion.div>
        </section>

        {/* 2. About Me Section */}
        <section id="about" className="py-24 scroll-mt-16">
          <SectionHeading icon={Terminal}>About Me</SectionHeading>
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div className="border-l-4 border-neon-cyan pl-8 py-4">
              <p className="text-xl text-gray-300 leading-relaxed font-body">
                I'm a 2nd year Computer Science student passionate about Artificial Intelligence and Cyber Security. 
                I love building real-world projects that solve meaningful problems. 
                Currently focused on machine learning models and building secure systems.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                <h4 className="text-neon-cyan font-mono text-sm mb-2 uppercase">Core Interest</h4>
                <p className="text-white font-display font-medium">Neural Networks</p>
              </div>
              <div className="bg-gray-900/50 p-6 rounded-xl border border-white/5">
                <h4 className="text-neon-cyan font-mono text-sm mb-2 uppercase">Security Path</h4>
                <p className="text-white font-display font-medium">Network Forensics</p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 3. Skills Section */}
        <section id="skills" className="py-24 scroll-mt-16">
          <SectionHeading icon={Code2}>Skills & Tools</SectionHeading>
          <div className="grid md:grid-cols-2 gap-16">
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-8 flex items-center gap-2">
                <Cpu className="w-5 h-5 text-neon-green" />
                Technical Skills
              </h3>
              <ProgressBar label="Python" value={95} colorClass="bg-neon-green shadow-[0_0_10px_#00ff88]" />
              <ProgressBar label="Machine Learning" value={85} colorClass="bg-neon-cyan shadow-[0_0_10px_#00f5ff]" />
              <ProgressBar label="Deep Learning" value={70} colorClass="bg-neon-green shadow-[0_0_10px_#00ff88]" />
              <ProgressBar label="Cyber Security" value={80} colorClass="bg-neon-cyan shadow-[0_0_10px_#00f5ff]" />
              <ProgressBar label="HTML/CSS" value={90} colorClass="bg-neon-green shadow-[0_0_10px_#00ff88]" />
            </div>
            <div>
              <h3 className="text-xl font-display font-bold text-white mb-8 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-neon-green" />
                Tools & Platforms
              </h3>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: 'GitHub', color: 'bg-gray-800' },
                  { name: 'VS Code', color: 'bg-gray-800' },
                  { name: 'Google Colab', color: 'bg-gray-800' },
                  { name: 'TensorFlow', color: 'bg-gray-800' }
                ].map(tool => (
                  <motion.div 
                    key={tool.name}
                    whileHover={{ scale: 1.05, borderColor: '#00f5ff' }}
                    className={`px-6 py-3 ${tool.color} rounded-lg border border-white/10 flex items-center gap-3 group cursor-default`}
                  >
                    <span className="font-mono text-sm tracking-widest text-gray-300 group-hover:text-neon-cyan transition-colors">{tool.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. Projects Section */}
        <section id="projects" className="py-24 scroll-mt-16">
          <SectionHeading icon={Briefcase}>Projects</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard 
              title="Smart Identity Protection"
              desc="AI-based user verification using face recognition and behavior tracking. Prevents unauthorized access with real-time alerts."
              tags={['Python', 'OpenCV', 'ML']}
              github="#"
              demo="#"
            />
            <ProjectCard 
              title="Cyber Threat Dashboard"
              desc="Machine learning model that classifies network traffic anomalies. Visual dashboard showing threat levels in real time."
              tags={['Python', 'Scikit-learn', 'Flask']}
              github="#"
              demo="#"
            />
            <ProjectCard 
              title="Secure Chat App"
              desc="End-to-end encrypted messaging app. AES encryption with user authentication and secure handshake protocols."
              tags={['Python', 'Cryptography', 'Flask']}
              github="#"
              demo="#"
            />
          </div>
        </section>

        {/* 5. Achievements Section */}
        <section id="achievements" className="py-24 scroll-mt-16">
          <SectionHeading icon={Award}>Achievements & Activities</SectionHeading>
          <div className="bg-gray-900/40 backdrop-blur-md rounded-2xl p-8 border border-white/5">
            <div className="space-y-6">
              {[
                { text: "Preparing for Smart India Hackathon 2025", icon: "🏆", highlight: true },
                { text: "Completed Python for Everybody – Coursera", icon: "📜" },
                { text: "Introduction to Cyber Security – Cisco NetAcad", icon: "📜" },
                { text: "Built 3+ AI projects independently", icon: "💡" },
                { text: "Active member of college coding club", icon: "🎯" },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-center gap-4 group"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className={`text-lg font-body ${item.highlight ? 'text-neon-cyan font-bold underline decoration-neon-cyan/30 underline-offset-4' : 'text-gray-300'}`}>
                    {item.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Resume Section */}
        <section className="py-24 text-center">
          <div className="relative inline-block px-12 py-16 rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-neon-cyan/5 group-hover:bg-neon-cyan/10 transition-colors" />
            <div className="absolute inset-0 border border-neon-cyan/20 rounded-3xl" />
            <h2 className="text-4xl font-display font-bold text-white mb-4 italic">RESUME</h2>
            <p className="text-gray-400 mb-8 font-body max-w-sm mx-auto">
              Want to know more about my experience and education? Download my technical resume below.
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-transparent border-2 border-neon-cyan text-neon-cyan font-display font-bold uppercase tracking-widest rounded-xl hover:bg-neon-cyan hover:text-cyber-black transition-all shadow-[0_0_20px_rgba(0,245,255,0.2)] flex items-center gap-3 mx-auto"
            >
              <FileText className="w-5 h-5" />
              Download Resume
            </motion.button>
          </div>
        </section>

        {/* 7. Contact Section */}
        <section id="contact" className="py-24 scroll-mt-16">
          <SectionHeading icon={Mail}>Contact Me</SectionHeading>
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-xl text-gray-400 mb-10 font-body">
                Feel free to reach out for collaborations, internships, or just a chat! 
                I'm always open to discussing new technology and security projects.
              </p>
              
              <div className="space-y-6">
                {[
                  { name: 'Email', value: 'yourname@email.com', icon: Mail, href: 'mailto:yourname@email.com' },
                  { name: 'LinkedIn', value: 'linkedin.com/in/yourname', icon: Linkedin, href: '#' },
                  { name: 'GitHub', value: 'github.com/yourname', icon: Github, href: '#' }
                ].map((social) => (
                  <a 
                    key={social.name}
                    href={social.href}
                    className="flex items-center gap-6 p-6 bg-gray-900/50 rounded-xl border border-white/5 hover:border-neon-cyan/30 transition-all group"
                  >
                    <div className="p-3 bg-neon-cyan/10 rounded-lg group-hover:bg-neon-cyan group-hover:text-cyber-black transition-all">
                      <social.icon className="w-6 h-6 " />
                    </div>
                    <div>
                      <h4 className="text-xs font-mono text-neon-cyan uppercase mb-1">{social.name}</h4>
                      <p className="text-lg font-display text-white">{social.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-gray-900/50 p-8 rounded-2xl border border-white/5">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-mono text-neon-cyan uppercase mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-cyber-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-cyan outline-none transition-colors font-body"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neon-cyan uppercase mb-2">Email Identity</label>
                  <input 
                    type="email" 
                    className="w-full bg-cyber-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-cyan outline-none transition-colors font-body"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-neon-cyan uppercase mb-2">Encrypted Message</label>
                  <textarea 
                    rows={4}
                    className="w-full bg-cyber-black border border-white/10 rounded-lg px-4 py-3 text-white focus:border-neon-cyan outline-none transition-colors font-body resize-none"
                    placeholder="Write your message here..."
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-4 bg-neon-cyan text-cyber-black font-display font-bold uppercase tracking-widest rounded-lg hover:bg-white shadow-[0_0_15px_rgba(0,245,255,0.2)] transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Initiate Connection
                </button>
              </form>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-white/5 text-center">
        <p className="text-gray-500 font-mono text-sm uppercase tracking-tighter">
          &copy; 2026 CoreCore System. All Access Logged.
        </p>
      </footer>
    </div>
  );
}

