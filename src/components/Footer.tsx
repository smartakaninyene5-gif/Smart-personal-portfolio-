import { ArrowUp, Github, Linkedin, Twitter, Dribbble } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 py-12 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <Link to="/" className="text-2xl font-bold tracking-tighter text-white mb-4 inline-block">
              Smart<span className="text-electric-blue">.</span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm mb-6">
              A passionate Full-Stack Web Developer and AI Automation Developer building modern, scalable, and intelligent digital experiences.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/smartakaninyene5-gif" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-electric-blue hover:text-slate-900 transition-colors">
                <Github size={18} />
              </a>
              <a href="https://www.linkedin.com/in/akan-smart-419307342?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-electric-blue hover:text-slate-900 transition-colors">
                <Linkedin size={18} />
              </a>
              <a href="https://x.com/Smartdgaf" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-electric-blue hover:text-slate-900 transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-electric-blue hover:text-slate-900 transition-colors">
                <Dribbble size={18} />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/#about" className="hover:text-electric-blue transition-colors">About Me</a></li>
              <li><Link to="/services" className="hover:text-electric-blue transition-colors">Services</Link></li>
              <li><Link to="/projects" className="hover:text-electric-blue transition-colors">Projects</Link></li>
              <li><a href="/#contact" className="hover:text-electric-blue transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-electric-blue transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-electric-blue transition-colors">AI Automation</a></li>
              <li><a href="#" className="hover:text-electric-blue transition-colors">UI/UX Design</a></li>
              <li><a href="#" className="hover:text-electric-blue transition-colors">Consulting</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500">
            &copy; {new Date().getFullYear()} Akaninyene Smart. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-electric-blue text-slate-900 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:-translate-y-2 transition-transform"
      >
        <ArrowUp size={24} />
      </button>
    </footer>
  );
}
