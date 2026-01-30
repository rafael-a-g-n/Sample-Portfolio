import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="space-y-8"
            >
                <div>
                    <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                    <p className="text-muted-foreground mb-8">
                        I'm currently responsible for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                    
                    <div className="space-y-6">
                        <div className="flex items-start">
                            <div className="p-3 bg-primary/10 rounded-lg mr-4 text-primary">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold">Email</h4>
                                <a href="mailto:hello@example.com" className="text-muted-foreground hover:text-primary transition-colors">
                                    hello@example.com
                                </a>
                            </div>
                        </div>
                        
                        <div className="flex items-start">
                            <div className="p-3 bg-primary/10 rounded-lg mr-4 text-primary">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h4 className="text-lg font-bold">Location</h4>
                                <p className="text-muted-foreground">
                                    San Francisco, CA
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                viewport={{ once: true }}
                className="bg-card border border-border rounded-xl p-8 shadow-sm"
            >
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                            <input 
                                type="text" 
                                id="name" 
                                className="w-full px-4 py-3 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="John Doe"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                            <input 
                                type="email" 
                                id="email" 
                                className="w-full px-4 py-3 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                        <input 
                            type="text" 
                            id="subject" 
                            className="w-full px-4 py-3 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                            placeholder="Project Inquiry"
                        />
                    </div>
                    
                    <div>
                        <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                        <textarea 
                            id="message" 
                            rows={4} 
                            className="w-full px-4 py-3 rounded-lg bg-background border border-input focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                            placeholder="Tell me about your project..."
                        ></textarea>
                    </div>
                    
                    <button 
                        type="submit" 
                        className="w-full py-3 px-6 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                    >
                        Send Message
                        <Send size={18} />
                    </button>
                </form>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
