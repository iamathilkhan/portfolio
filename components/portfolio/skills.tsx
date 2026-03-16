"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Brain, Globe, Code, Wrench } from "lucide-react";

const skillCategories = [
  {
    icon: Brain,
    title: "ML / AI",
    skills: [
      "TensorFlow",
      "Keras",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "Hugging Face",
      "NLTK",
      "OpenAI API",
    ],
  },
  {
    icon: Globe,
    title: "Web Development",
    skills: [
      "React.js",
      "Node.js",
      "Express",
      "Flask",
      "REST APIs",
      "HTML5/CSS3",
      "Material UI",
      "Bootstrap",
    ],
  },
  {
    icon: Code,
    title: "Languages",
    skills: ["Python", "JavaScript", "Java", "C", "SQL"],
  },
  {
    icon: Wrench,
    title: "Deployment & Tools",
    skills: [
      "Docker",
      "Vercel",
      "MongoDB",
      "Git/GitHub",
      "Jupyter",
      "Google Colab",
      "Postman",
    ],
  },
];

export function Skills() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="skills" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
            Technical Skills
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className={cn(
                "bg-card rounded-xl p-8 border border-border/50 hover:border-gold/30 hover:shadow-sm transition-all duration-500",
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center">
                  <category.icon
                    className="text-navy"
                    size={24}
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-serif text-xl text-navy">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 text-sm rounded-full bg-muted text-charcoal hover:bg-gold/10 hover:text-navy transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div
          className={cn(
            "mt-12 text-center transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
          style={{ transitionDelay: "400ms" }}
        >
          <h3 className="font-serif text-xl text-navy mb-6">
            Core Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Deep Learning",
              "Model Optimization",
              "API Development",
              "Feature Engineering",
              "Full-Stack Development",
              "Agile Methodology",
            ].map((competency) => (
              <span
                key={competency}
                className="px-5 py-2 text-sm rounded-full border border-gold/30 text-olive hover:bg-gold/10 hover:text-navy hover:border-gold transition-all cursor-default"
              >
                {competency}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
