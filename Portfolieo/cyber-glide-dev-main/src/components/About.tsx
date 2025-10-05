import { User } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="glass-panel p-8 md:p-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Avatar */}
              <div className="relative group">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary via-secondary to-accent p-1 animate-pulse-glow">
                  <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden">
                    <User className="w-24 h-24 text-primary" />
                  </div>
                </div>
                <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl group-hover:bg-primary/30 transition-all"></div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold gradient-text">
                  About Me
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  I'm a passionate Full-Stack Developer with expertise in building scalable web applications. 
                  With a strong foundation in both frontend and backend technologies, I create seamless user 
                  experiences backed by robust server-side solutions. Always learning, always innovating.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
