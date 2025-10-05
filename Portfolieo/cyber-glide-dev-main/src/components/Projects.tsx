import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Shopping-E_Commerce-Using-JDBC",
    description: "Full-stack e-commerce solution with advanced features like cart management, payment integration, and admin dashboard.",
    tech: ["Java", "Hibernate", "MySQL", "Advanced Java" ],
    github: "https://github.com/Bonkurideepak/Shopping-E_Commerce-Using-JDBC.git",
    
  },
  {
    title: "Bank-Application-using-java libraries",
    description: "Collaborative task management app with real-time updates, role-based access, and notification system.",
    tech: ["Java", "java libraries","Collection Frameworks"],
    github: "https://github.com/Bonkurideepak/Bank-Application-using-JDBC.git",
    
  },

    
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container px-4 mx-auto">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text">
            Featured Projects
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className="glass-panel p-6 hover:border-primary/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed min-h-[80px]">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full border border-primary/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button variant="outline-hero" size="sm" asChild>
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
