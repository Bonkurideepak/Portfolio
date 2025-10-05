import { useEffect, useRef, useState } from "react";

const skills = [
  { name: "Java", level: 90 },
  { name: "Advanced Java", level: 85 },
  { name: "Hibernate", level: 80 },
  { name: "JDBC", level: 85 },
  { name: "Exception Handling", level: 90 },
  { name: "Collection Frameworks", level: 88 },
  { name: "OOP", level: 92 },
  { name: "SQL", level: 85 },
  { name: "JavaScript", level: 88 },
  { name: "HTML/CSS", level: 90 },
  { name: "Git", level: 85 },
];

export const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-20 relative">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text">
            Skills & Technologies
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div
                key={skill.name}
                className="glass-panel p-6 hover:border-primary/50 transition-all duration-300"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex justify-between mb-3">
                  <span className="text-lg font-semibold text-foreground">{skill.name}</span>
                  <span className="text-primary font-bold">{skill.level}%</span>
                </div>
                
                <div className="h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary via-secondary to-accent rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: isVisible ? `${skill.level}%` : "0%",
                      boxShadow: "0 0 20px hsl(var(--neon-cyan) / 0.5)",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
