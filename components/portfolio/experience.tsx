"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Briefcase, MapPin, Calendar, TrendingUp, Check } from "lucide-react";

export function Experience() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="experience" className="py-24 px-6 bg-muted/50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
            Experience
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div
          ref={ref}
          className={cn(
            "bg-card rounded-xl p-8 md:p-10 border border-border/50 hover:shadow-lg transition-all duration-500",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Briefcase className="text-gold" size={20} strokeWidth={1.5} />
                <h3 className="font-serif text-2xl text-navy">
                  Web Development Intern
                </h3>
              </div>
              <p className="text-lg font-medium text-olive">Litz Tech</p>
            </div>
            <div className="flex flex-col gap-1 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <MapPin size={14} />
                Coimbatore, India
              </span>
              <span className="flex items-center gap-2">
                <Calendar size={14} />
                July 2025
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="mt-1 w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="text-gold" size={14} />
              </div>
              <p className="text-charcoal">
                <span className="font-semibold text-navy">
                  Improved user engagement by 30%
                </span>{" "}
                through responsive web interfaces using HTML5, CSS3, and
                JavaScript
              </p>
            </div>

            <div className="flex items-start gap-3">
              <div className="mt-1 w-6 h-6 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0">
                <Check className="text-gold" size={14} />
              </div>
              <p className="text-charcoal">
                <span className="font-semibold text-navy">
                  95% cross-browser compatibility
                </span>{" "}
                achieved across Chrome, Safari, Firefox on mobile and desktop
                devices
              </p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-border/50">
            <p className="text-sm text-muted-foreground mb-3">
              Technologies Used:
            </p>
            <div className="flex flex-wrap gap-2">
              {["HTML5", "CSS3", "JavaScript", "Responsive Design", "Cross-Browser Testing"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="text-xs px-3 py-1 rounded-full bg-navy/5 text-navy"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
