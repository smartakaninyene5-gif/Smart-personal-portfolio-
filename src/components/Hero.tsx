import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, Twitter } from 'lucide-react';

const titles = [
  'Full-Stack Web Developer',
  'Frontend Developer',
  'AI Automation Developer',
  'UI/UX Enthusiast',
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100;
    const currentTitle = titles[titleIndex];

    const timer = setTimeout(() => {
      if (!isDeleting && text === currentTitle) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % titles.length);
      } else {
        setText((prev) =>
          isDeleting
            ? currentTitle.substring(0, prev.length - 1)
            : currentTitle.substring(0, prev.length + 1)
        );
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [text, isDeleting, titleIndex]);

  return (
    <section id="home" className="min-h-screen flex items-center pt-20 overflow-hidden relative">
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/10 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <h2 className="text-xl md:text-2xl font-medium text-slate-500 dark:text-slate-400 mb-4">
              Welcome to my world
            </h2>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Hi, I'm <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-purple-500">
                Akaninyene Smart
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-medium h-10 mb-6 text-slate-700 dark:text-slate-300">
              a {text}
              <span className="animate-pulse">|</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-lg mb-10 max-w-xl leading-relaxed">
              I build exceptional digital experiences combining modern full-stack web
              development with cutting-edge AI automation. Let's create something
              amazing together.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a
                href="/#contact"
                className="px-8 py-3 rounded-full bg-electric-blue text-slate-900 font-semibold hover:bg-electric-blue-hover hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2"
              >
                Hire Me <ArrowRight size={18} />
              </a>
              <a
                href="#"
                className="px-8 py-3 rounded-full border border-slate-300 dark:border-slate-700 hover:border-electric-blue dark:hover:border-electric-blue transition-all flex items-center gap-2"
              >
                Download CV <Download size={18} />
              </a>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-sm uppercase tracking-wider text-slate-500 font-medium">Find me on</span>
              <div className="flex gap-4">
                <a href="https://github.com/smartakaninyene5-gif" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-slate-900 rounded-full shadow-md hover:-translate-y-1 hover:text-electric-blue transition-all">
                  <Github size={20} />
                </a>
                <a href="https://www.linkedin.com/in/akan-smart-419307342?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-slate-900 rounded-full shadow-md hover:-translate-y-1 hover:text-electric-blue transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="https://x.com/Smartdgaf" target="_blank" rel="noopener noreferrer" className="p-3 bg-white dark:bg-slate-900 rounded-full shadow-md hover:-translate-y-1 hover:text-electric-blue transition-all">
                  <Twitter size={20} />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 bg-gradient-to-tr from-electric-blue to-purple-500 rounded-3xl rotate-6 opacity-20 blur-xl"></div>
              <div className="absolute inset-0 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
                <img
                  src="https://mdjehuatdhmkijxzeftk.supabase.co/storage/v1/object/public/Website%20photos/IMG-20260702-WA0002.jpg"
                  alt="Akaninyene Smart"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
