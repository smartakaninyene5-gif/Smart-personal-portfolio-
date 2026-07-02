import { motion } from 'motion/react';
import { Mail, Phone, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-100 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-electric-blue uppercase tracking-widest mb-2">Get In Touch</h2>
          <h3 className="text-3xl md:text-4xl font-bold">Contact Me</h3>
          <div className="w-16 h-1 bg-electric-blue mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 text-center"
            >
              <a href="mailto:smartakaninyene5@gmail.com" className="w-12 h-12 bg-electric-blue/10 text-electric-blue rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-electric-blue hover:text-slate-900 transition-colors cursor-pointer">
                <Mail size={24} />
              </a>
              <h4 className="font-bold mb-2">Email</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm">smartakaninyene5@gmail.com</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 text-center"
            >
              <a href="tel:09130911125" className="w-12 h-12 bg-electric-blue/10 text-electric-blue rounded-full flex items-center justify-center mx-auto mb-4 hover:bg-electric-blue hover:text-slate-900 transition-colors cursor-pointer">
                <Phone size={24} />
              </a>
              <h4 className="font-bold mb-2">Phone</h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm">09130911125</p>
            </motion.div>


          </div>

          {/* Contact Form & Map */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700"
            >
              <h4 className="text-2xl font-bold mb-6">Send Me A Message</h4>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Your Name</label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-electric-blue transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Your Email</label>
                    <input
                      type="email"
                      id="email"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-electric-blue transition-colors"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-electric-blue transition-colors"
                    placeholder="Project Inquiry"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-electric-blue transition-colors resize-none"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="px-8 py-3 bg-electric-blue text-slate-900 font-bold rounded-xl hover:bg-electric-blue-hover transition-colors flex items-center gap-2 group w-full justify-center md:w-auto"
                >
                  Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>


          </div>
        </div>
      </div>
    </section>
  );
}
