import { Github, Linkedin, Mail } from "lucide-react";

export const Footer = () => {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="py-12 border-t border-border/50 backdrop-blur-sm">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-primary">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    About
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("skills")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Skills
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("projects")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Projects
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("blog")}
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    Blog
                  </button>
                </li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h3 className="text-xl font-bold mb-4 text-secondary">Connect</h3>
              <div className="flex gap-4">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-background/50 hover:bg-primary/20 border border-primary/20 hover:border-primary transition-all"
                >
                  <Github className="h-5 w-5 text-primary" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full bg-background/50 hover:bg-secondary/20 border border-secondary/20 hover:border-secondary transition-all"
                >
                  <Linkedin className="h-5 w-5 text-secondary" />
                </a>
                <a
                  href="mailto:your.email@example.com"
                  className="p-2 rounded-full bg-background/50 hover:bg-accent/20 border border-accent/20 hover:border-accent transition-all"
                >
                  <Mail className="h-5 w-5 text-accent" />
                </a>
              </div>
            </div>

            {/* Info */}
            <div>
              <h3 className="text-xl font-bold mb-4 gradient-text">Bonkuri Deepak</h3>
              <p className="text-muted-foreground">
                Full-Stack Developer passionate about creating innovative solutions with modern technologies.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-border/50 text-center text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Bonkuri Deepak. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
