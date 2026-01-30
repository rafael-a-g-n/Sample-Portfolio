import { motion } from 'framer-motion';
import { Code, Palette, Terminal } from 'lucide-react';

export function About() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.5 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            I'm a passionate Full Stack Developer with a knack for creating seamless digital experiences.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
            >
                <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl transform rotate-6 scale-95 opacity-50 blur-lg"></div>
                    <div className="relative bg-card border border-border rounded-2xl p-8 shadow-xl">
                         <h3 className="text-2xl font-bold mb-4">Who I am</h3>
                         <p className="text-muted-foreground mb-4">
                            I specialize in building performant web applications using modern technologies. 
                            My journey started with a curiosity for how things work on the internet, which quickly turned into a passion for coding.
                         </p>
                         <p className="text-muted-foreground">
                            When I'm not coding, you can find me exploring new design trends, contributing to open source, or learning a new framework.
                         </p>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-6">
                 {[
                    { icon: Code, title: "Clean Code", desc: "I write clean, maintainable, and scalable code following best practices." },
                    { icon: Palette, title: "Modern Design", desc: "I implement pixel-perfect user interfaces with a focus on user experience." },
                    { icon: Terminal, title: "Full Stack", desc: "I handle both frontend and backend development to deliver complete solutions." },
                 ].map((item, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 + (index * 0.1) }}
                        viewport={{ once: true }}
                        className="flex items-start bg-card border border-border p-6 rounded-xl hover:shadow-md transition-shadow"
                    >
                        <div className="p-3 bg-primary/10 rounded-lg mr-4 text-primary">
                            <item.icon size={24} />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                    </motion.div>
                 ))}
            </div>
        </div>
      </div>
    </section>
  );
}
