"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "ZeroMind AI",
    subtitle: "Interactive Code Mentor Platform",
    description:
      "Real-time code analysis with AI-powered tutoring. Interactive platform guiding developers through code review and learning with context-aware explanations.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "OpenAI API"],
    features: [
      "AI-powered code review",
      "Interactive coding tutor",
      "Live code editor",
      "Chat interface",
      "Skill tracking dashboard",
    ],
    github: "https://github.com/iamathilkhan",
    metrics: null,
  },
  {
    title: "Neptune",
    subtitle: "Environmental ML Prediction System",
    description:
      "Oceanographic disaster risk prediction at scale using deep neural networks with custom loss functions, achieving significant error reduction vs baseline.",
    techStack: ["TensorFlow", "Flask", "React", "Docker"],
    features: [
      "Deep neural network",
      "Real-time ML predictions",
      "Interactive React dashboard",
      "REST API",
      "Docker containerization",
    ],
    github: "https://github.com/iamathilkhan",
    metrics: { accuracy: "87%", response: "200ms" },
  },
  {
    title: "SecurePay",
    subtitle: "Biometric Fraud Detection Platform",
    description:
      "Multi-modal authentication with ensemble fraud detection. Real-time face encoding pipeline using 128-dimensional embeddings with OWASP compliance.",
    techStack: ["Flask", "React", "TensorFlow", "OpenCV"],
    features: [
      "Face recognition auth",
      "Ensemble fraud detection",
      "JWT authentication",
      "OWASP-compliant security",
      "Material-UI interface",
    ],
    github: "https://github.com/iamathilkhan",
    metrics: { accuracy: "92%", transactions: "500+" },
  },
  {
    title: "AI Study Planner",
    subtitle: "NLP Academic Assistant",
    description:
      "BERT-based emotion-aware scheduling system with adaptive learning. Dynamic schedule optimization algorithm reducing study time while maintaining outcomes.",
    techStack: ["Flask", "React", "PyTorch", "Transformers"],
    features: [
      "BERT emotion analysis",
      "Study optimization",
      "Progress analytics",
      "Intelligent task parsing",
      "Personalized recommendations",
    ],
    github: "https://github.com/iamathilkhan",
    metrics: { users: "200+", rating: "4.5/5", improvement: "20%" },
  },
];

export function Projects() {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" className="py-24 px-6 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
            Featured Projects
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Production-grade ML applications spanning diverse domains
          </p>
        </div>

        <div ref={ref} className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={cn(
                "bg-card rounded-xl overflow-hidden border border-border/50 hover:border-gold/30 hover:shadow-lg transition-all duration-500 group",
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-serif text-2xl text-navy group-hover:text-gold transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-olive text-sm font-medium">
                      {project.subtitle}
                    </p>
                  </div>
                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-navy"
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      <Github size={20} />
                    </a>
                  </Button>
                </div>

                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics */}
                {project.metrics && (
                  <div className="flex flex-wrap gap-3 mb-6">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <span
                        key={key}
                        className="inline-flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-gold/10 text-gold font-medium"
                      >
                        <span className="font-semibold">{value}</span>
                        <span className="text-gold/70">{key}</span>
                      </span>
                    ))}
                  </div>
                )}

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-3 py-1 rounded-full bg-navy/5 text-navy font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Features */}
                <div className="border-t border-border/50 pt-5">
                  <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">
                    Key Features
                  </p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-1">
                    {project.features.slice(0, 4).map((feature) => (
                      <li
                        key={feature}
                        className="text-xs text-charcoal flex items-center gap-1.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-gold" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            asChild
            variant="outline"
            className="border-navy text-navy hover:bg-navy hover:text-cream transition-all duration-300 px-8 py-6 rounded-full"
          >
            <a
              href="https://github.com/iamathilkhan"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" />
              View All Projects on GitHub
              <ExternalLink className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
