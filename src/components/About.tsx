import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-100 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-electric-blue uppercase tracking-widest mb-2">About Me</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Discover My Journey</h3>
          <div className="w-16 h-1 bg-electric-blue mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-2xl font-bold mb-4">
              I'm a passionate developer building the future of web and AI.
            </h4>
            <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
              With a deep-rooted passion for technology and innovation, I specialize in architecting scalable web applications and integrating intelligent AI automations. My journey started with front-end web development, and over the years, I've evolved into a full-stack engineer and AI enthusiast.
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
              I believe in clean code, user-centric design, and continuous learning. When I'm not coding, I'm exploring the latest trends in artificial intelligence, contributing to open-source projects, or sharing my knowledge with the developer community.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <p className="font-semibold mb-1">Name:</p>
                <p className="text-slate-600 dark:text-slate-400">Akaninyene Smart</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Email:</p>
                <p className="text-slate-600 dark:text-slate-400">smartakaninyene5@gmail.com</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Location:</p>
                <p className="text-slate-600 dark:text-slate-400">Global (Remote)</p>
              </div>
              <div>
                <p className="font-semibold mb-1">Availability:</p>
                <p className="text-electric-blue font-medium">Open for work</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
