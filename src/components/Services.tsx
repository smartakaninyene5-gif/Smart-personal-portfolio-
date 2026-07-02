import { motion } from 'motion/react';
import { MonitorSmartphone, LayoutTemplate, Briefcase, UserRound, Blocks, Bot, Webhook, Zap, ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Website Development',
    description: 'Custom, responsive websites built from scratch using modern technologies to establish your online presence.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Landing Pages',
    description: 'High-converting, visually stunning landing pages designed to capture leads and drive sales.',
    icon: LayoutTemplate,
  },
  {
    title: 'Business Websites',
    description: 'Professional corporate websites that communicate your brand value and engage your target audience.',
    icon: Briefcase,
  },
  {
    title: 'Portfolio Websites',
    description: 'Elegant personal portfolios to showcase your work, skills, and experience to potential clients.',
    icon: UserRound,
  },
  {
    title: 'Web Applications',
    description: 'Complex, interactive web apps with robust functionality, databases, and seamless user experiences.',
    icon: Blocks,
  },
  {
    title: 'AI-Powered Solutions',
    description: 'Integrating intelligent AI features like chatbots, automated workflows, and smart data processing.',
    icon: Bot,
  },
  {
    title: 'API Integration',
    description: 'Connecting your applications with third-party services and APIs to extend functionality.',
    icon: Webhook,
  },
  {
    title: 'Website Optimization',
    description: 'Improving performance, speed, and SEO to ensure your website ranks well and loads instantly.',
    icon: Zap,
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-slate-100 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-electric-blue uppercase tracking-widest mb-2">What I Do</h2>
          <h3 className="text-3xl md:text-4xl font-bold">My Services</h3>
          <div className="w-16 h-1 bg-electric-blue mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 hover:shadow-xl hover:border-electric-blue/50 dark:hover:border-electric-blue/50 transition-all group"
            >
              <div className="w-14 h-14 bg-slate-100 dark:bg-slate-700 text-electric-blue rounded-xl flex items-center justify-center mb-6 group-hover:bg-electric-blue group-hover:text-slate-900 transition-colors">
                <service.icon size={28} />
              </div>
              <h4 className="text-xl font-bold mb-3">{service.title}</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              <a href="/#contact" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-white group-hover:text-electric-blue transition-colors">
                Learn More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
