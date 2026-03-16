"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Brain, Code, Database, Share2 } from "lucide-react";

const focuses = [
  { icon: Brain, label: "AI Engineering" },
  { icon: Database, label: "Production ML Systems" },
  { icon: Code, label: "React ML Dashboards" },
  { icon: Share2, label: "Open Source" },
];

export function About() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-5xl">
        <div
          ref={ref}
          className={cn(
            "transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
              About Me
            </h2>
            <div className="w-16 h-0.5 bg-gold mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-charcoal leading-relaxed">
                Third-year Computer Science student passionate about building
                real-world machine learning systems and full-stack AI
                applications. I specialize in taking ML models from concept to
                production deployment.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My work spans deep learning architectures, scalable API
                development, and creating intuitive interfaces that make AI
                accessible. I believe in writing clean, maintainable code that
                solves real problems.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {focuses.map((focus, index) => (
                <div
                  key={focus.label}
                  className={cn(
                    "bg-card rounded-lg p-6 border border-border/50 hover:border-gold/30 hover:shadow-sm transition-all duration-300 text-center",
                    isInView
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-4"
                  )}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <focus.icon
                    className="mx-auto mb-3 text-gold"
                    size={28}
                    strokeWidth={1.5}
                  />
                  <p className="text-sm font-medium text-charcoal">
                    {focus.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="mt-20">
            <h3 className="font-serif text-2xl text-navy mb-8 text-center">
              Education
            </h3>
            <div className="bg-card rounded-xl p-8 border border-border/50 max-w-2xl mx-auto">
              <h4 className="font-semibold text-navy text-lg">
                Nadar Saraswathi College of Engineering and Technology
              </h4>
              <p className="text-muted-foreground mb-3">
                Theni, Tamil Nadu
              </p>
              <p className="text-charcoal font-medium">
                B.E. Computer Science · CGPA: 7.8/10
              </p>
              <p className="text-sm text-muted-foreground mb-4">
                Expected Graduation: June 2027
              </p>
              <div className="pt-4 border-t border-border/50">
                <p className="text-sm text-muted-foreground mb-2">
                  Relevant Coursework:
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Data Structures",
                    "Machine Learning",
                    "Deep Learning",
                    "Database Management",
                    "Software Engineering",
                  ].map((course) => (
                    <span
                      key={course}
                      className="text-xs px-3 py-1 rounded-full bg-navy/5 text-navy"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
