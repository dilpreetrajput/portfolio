import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Play, Zap, Palette, BarChart3, Shield } from 'lucide-react';

export default function App() {
  const [videoOpacity, setVideoOpacity] = useState(1);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [glows, setGlows] = useState<Array<{ id: number; x: number; y: number }>>([]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const { currentTime, duration } = video;
      const fadeOutStart = duration - 0.5;

      if (currentTime < 0.5) {
        setVideoOpacity(currentTime / 0.5);
      } else if (currentTime > fadeOutStart) {
        setVideoOpacity((duration - currentTime) / 0.5);
      } else {
        setVideoOpacity(1);
      }
    };

    const handleEnded = () => {
      setVideoOpacity(0);
      setTimeout(() => {
        if (video) {
          video.currentTime = 0;
          video.play().catch(() => {});
        }
      }, 100);
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  // Click glow effect
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const newGlow = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };
      setGlows((prev) => [...prev, newGlow]);

      // Remove glow after animation
      setTimeout(() => {
        setGlows((prev) => prev.filter((g) => g.id !== newGlow.id));
      }, 800);
    };

    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="bg-black">
      {/* Click Glow Effects */}
      {glows.map((glow) => (
        <div
          key={glow.id}
          className="glow-effect"
          style={{
            left: `${glow.x}px`,
            top: `${glow.y}px`,
          }}
        />
      ))}
      {/* Navbar */}
      <nav className="fixed top-4 left-0 right-0 z-50 px-8 lg:px-16 py-3 flex justify-between items-center">
        <div className="text-white font-heading text-xl italic">
          <span>💻 Dilpreet</span>
        </div>

        <div className="hidden md:flex items-center liquid-glass rounded-full px-1.5 py-1">
          {['Home', 'Projects', 'Skills', 'Experience', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="px-3 py-2 text-sm font-medium text-white/90 font-body hover:text-white transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <a href="mailto:dilpreetrajput992@gmail.com" className="hidden md:flex items-center gap-2 bg-white text-black rounded-full px-3.5 py-1.5 text-sm font-body font-medium hover:bg-gray-200 transition-colors">
          Contact
          <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-visible h-[1000px]">
        <video
          ref={videoRef}
          autoPlay
          loop={false}
          muted
          playsInline
          className="absolute left-0 w-full h-auto object-contain z-0"
          style={{
            top: '20%',
            opacity: videoOpacity,
            transition: 'opacity 0.1s ease-out'
          }}
          poster="/images/hero_bg.jpeg"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" type="video/mp4" />
        </video>

        {/* Overlays */}
        <div className="absolute inset-0 bg-black/5 z-0" />
        <div className="absolute bottom-0 h-[300px] bg-gradient-to-b from-transparent to-black z-1 pointer-events-none" />

        {/* Hero Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6" style={{ paddingTop: '150px' }}>
          {/* Badge */}
          <motion.div
            className="liquid-glass rounded-full px-1 py-1 mb-8 inline-flex items-center gap-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white text-black rounded-full px-3 py-1 text-xs font-semibold font-body">
              2025
            </div>
            <span className="text-white text-sm font-body">Full-Stack Developer & CS Graduate</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-2xl tracking-[-4px] mb-6"
            initial={{ opacity: 0, y: 50, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            I'm Dilpreet
          </motion.h1>

          {/* Subtext */}
          <motion.p
            className="text-sm md:text-base text-white font-body font-light leading-tight max-w-xl mb-8"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            A full-stack developer building elegant solutions. Secure architecture. Accessible design. Beautiful, performant applications built to last.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex gap-4 mb-auto mt-12 flex-wrap justify-center"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 1.1 }}
          >
            <a href="#projects" className="liquid-glass-strong rounded-full px-5 py-2.5 text-white font-body text-sm font-medium flex items-center gap-2 hover:bg-white/20 transition-all">
              View My Work
              <ArrowUpRight size={16} />
            </a>
            <a href="mailto:dilpreetrajput992@gmail.com" className="text-white font-body text-sm font-medium flex items-center gap-2 hover:text-gray-300 transition-colors">
              <Play size={16} />
              Get in Touch
            </a>
          </motion.div>

          {/* Tech Stack */}
          <div className="mt-auto pb-8 pt-16">
            <p className="text-white/40 text-xs font-body mb-4">Technologies I work with</p>
            <div className="flex gap-12 md:gap-16 flex-wrap justify-center items-center">
              {['React', 'Python', 'Java', 'Docker', 'Flask'].map((tech) => (
                <span key={tech} className="text-2xl md:text-3xl font-heading italic text-white">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Start Section - How It Works */}
      <section className="relative py-32 px-8 lg:px-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 h-[200px] bg-gradient-to-b from-black to-transparent pointer-events-none z-10" />
          <div className="absolute bottom-0 h-[200px] bg-gradient-to-t from-black to-transparent pointer-events-none z-10" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center min-h-[500px] flex flex-col items-center justify-center">
          <motion.div
            className="liquid-glass rounded-full px-3.5 py-1 inline-flex items-center gap-2 mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-white text-xs font-body">🎯 My Approach</span>
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9] mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Code that matters.
          </motion.h2>

          <motion.p
            className="text-white/60 font-body font-light text-sm md:text-base mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            I focus on creating software that is secure, accessible, and maintainable. Every line of code is written with purpose and precision.
          </motion.p>

          <motion.a
            href="mailto:dilpreetrajput992@gmail.com?subject=Let's%20Collaborate"
            className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body text-sm font-medium hover:bg-white/20 transition-all inline-block"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Get Started
          </motion.a>
        </div>
      </section>

      {/* Features Chess */}
      <section className="relative py-32 px-8 lg:px-16 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 inline-flex items-center gap-2 mb-8">
              <span className="text-white text-xs font-body">📁 Featured Projects</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
              Real work. Real impact.
            </h2>
          </motion.div>

          {/* Feature Row 1 */}
          <motion.div
            className="flex flex-col lg:flex-row items-center gap-12 mb-24"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex-1">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white mb-4">
                SDG Collaboration Platform
              </h3>
              <p className="text-white/60 font-body font-light text-sm md:text-base mb-6">
                Built a React application designed for sustainable development goal collaboration. Implemented WCAG accessibility standards to ensure inclusive design. Focused on creating an intuitive interface for global partnerships and impact tracking.
              </p>
              <a href="mailto:dilpreetrajput992@gmail.com?subject=SDG%20Platform%20Project" className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body text-sm inline-block">
                View project
              </a>
            </div>
            <div className="flex-1 liquid-glass rounded-2xl overflow-hidden h-[400px] bg-gradient-to-br from-white/5 to-white/0 flex items-center justify-center">
              <span className="text-white/40">Sept - Dec 2025</span>
            </div>
          </motion.div>

          {/* Feature Row 2 */}
          <motion.div
            className="flex flex-col lg:flex-row-reverse items-center gap-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex-1">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white mb-4">
                Restaurant Digital Menu System
              </h3>
              <p className="text-white/60 font-body font-light text-sm md:text-base mb-6">
                Developed a comprehensive point-of-sale system using Java and JavaFX with secure database architecture. Integrated payment processing, inventory management, and order tracking. Achieved grade A for excellent architecture and user experience design.
              </p>
              <a href="mailto:dilpreetrajput992@gmail.com?subject=Restaurant%20POS%20System%20Project" className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body text-sm inline-block">
                View project
              </a>
            </div>
            <div className="flex-1 liquid-glass rounded-2xl overflow-hidden h-[400px] bg-gradient-to-br from-white/5 to-white/0 flex items-center justify-center">
              <span className="text-white/40">Dec 2024 - Feb 2025</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative py-32 px-8 lg:px-16 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 inline-flex items-center gap-2 mb-8">
              <span className="text-white text-xs font-body">⚙️ Technical Skills</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
              Built with modern tools.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Zap, title: 'Frontend', desc: 'React, TypeScript, HTML/CSS, Bootstrap, Responsive Design' },
              { icon: Palette, title: 'Backend', desc: 'Python Flask, Java, SQL, RESTful APIs, Authentication' },
              { icon: BarChart3, title: 'DevOps', desc: 'Docker, GitHub Actions, CI/CD, Deployment, Git' },
              { icon: Shield, title: 'Security', desc: 'RBAC, JWT, Cybersecurity, WCAG/ARIA Accessibility' }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={i}
                  className="liquid-glass rounded-2xl p-6"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <div className="liquid-glass-strong rounded-full w-10 h-10 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-white" />
                  </div>
                  <h3 className="text-lg font-heading italic text-white mb-2">{feature.title}</h3>
                  <p className="text-white/60 font-body font-light text-sm">{feature.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-32 px-8 lg:px-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black to-transparent z-0" />

        <motion.div
          className="relative z-10 max-w-4xl mx-auto liquid-glass rounded-3xl p-12 md:p-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '3+', label: 'Production Apps' },
              { value: '100%', label: 'Code Quality' },
              { value: '5+', label: 'Tech Stacks' },
              { value: '24/7', label: 'Commitment' }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white mb-2">
                  {stat.value}
                </div>
                <p className="text-white/60 font-body font-light text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Testimonials */}
      <section className="relative py-32 px-8 lg:px-16 bg-black">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <div className="liquid-glass rounded-full px-3.5 py-1 inline-flex items-center gap-2 mb-8">
              <span className="text-white text-xs font-body">🏆 Project Highlights</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
              Results that speak.
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { quote: "TaskFlow DevOps Pipeline: Automated CI/CD deployment with Docker, reducing build time by 60%. Containerized Python Flask backend for seamless scaling.", author: "TaskFlow", role: "Jun - Jul 2025" },
              { quote: "Restaurant POS System: Developed secure Java application with robust database architecture. Integrated payment processing and inventory management. Grade A.", author: "Digital Menu System", role: "Dec 2024 - Feb 2025" },
              { quote: "SDG Collaboration Platform: Built inclusive React application with WCAG accessibility standards. Designed for global partnerships and impact tracking across regions.", author: "SDG Platform", role: "Sept - Dec 2025" }
            ].map((testimonial, i) => (
              <motion.div
                key={i}
                className="liquid-glass rounded-2xl p-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
              >
                <p className="text-white/80 font-body font-light text-sm italic mb-6">{testimonial.quote}</p>
                <p className="text-white font-body font-medium text-sm">{testimonial.author}</p>
                <p className="text-white/50 font-body font-light text-xs">{testimonial.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + Footer */}
      <section className="relative py-32 px-8 lg:px-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black to-black z-0" />

        <motion.div
          className="relative z-10 max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading italic text-white leading-[0.85] mb-6">
            Let's build something great.
          </h2>
          <p className="text-white/60 font-body font-light text-sm md:text-base mb-12">
            I'm open to exciting opportunities, collaborations, and challenging projects. Reach out if you want to discuss your next idea.
          </p>

          <div className="flex gap-4 justify-center flex-wrap mb-12">
            <a href="mailto:dilpreetrajput992@gmail.com" className="liquid-glass-strong rounded-full px-6 py-3 text-white font-body text-sm font-medium hover:bg-white/20 transition-all">
              Get in Touch
            </a>
            <a href="#" className="bg-white text-black rounded-full px-6 py-3 text-sm font-body font-medium hover:bg-gray-200 transition-all">
              View Resume
            </a>
          </div>

          {/* Footer */}
          <div className="mt-32 pt-8 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <p className="text-white/40 text-xs font-body">© 2026 Dilpreet Singh. All rights reserved.</p>
              <div className="flex gap-8">
                <a href="https://github.com/dilpreetrajput" target="_blank" rel="noopener noreferrer" className="text-white/40 text-xs font-body hover:text-white transition-colors">GitHub</a>
                <a href="https://www.linkedin.com/in/dilpreet-rajput-7a1350196" target="_blank" rel="noopener noreferrer" className="text-white/40 text-xs font-body hover:text-white transition-colors">LinkedIn</a>
                <a href="mailto:dilpreetrajput992@gmail.com" className="text-white/40 text-xs font-body hover:text-white transition-colors">Email</a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
