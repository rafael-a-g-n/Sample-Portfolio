import { motion } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-featured online store with cart functionality, user authentication, and payment integration.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    links: { demo: "#", code: "#" },
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    title: "Task Management App",
    description: "A collaborative productivity tool with real-time updates and team workspace management.",
    tags: ["Next.js", "TypeScript", "Prisma", "Socket.io"],
    links: { demo: "#", code: "#" },
    gradient: "from-purple-500 to-pink-500"
  },
  {
    title: "Weather Dashboard",
    description: "Interactive weather application providing detailed forecasts and historical data visualization.",
    tags: ["React", "OpenWeatherMap", "Chart.js", "Tailwind"],
    links: { demo: "#", code: "#" },
    gradient: "from-orange-400 to-red-500"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
                <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                    A selection of my recent work displaying my expertise in full-stack development.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-card border border-border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                    >
                        <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                             <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                            <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                                {project.description}
                            </p>
                            <div className="flex flex-wrap gap-2 mb-6">
                                {project.tags.map((tag, idx) => (
                                    <span key={idx} className="text-xs font-medium px-2 py-1 bg-secondary rounded-md">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-border">
                                <a href={project.links.code} className="flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                                    <Github size={16} className="mr-1" /> Code
                                </a>
                                <a href={project.links.demo} className="flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors">
                                    <ExternalLink size={16} className="mr-1" /> Live Demo
                                </a>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
}
