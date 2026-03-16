"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Trophy, GitBranch, BookOpen } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "National Hackathon Finalist",
    subtitle: "Proxy'24 — Government Engineering College Thrissur",
    description: "Top 20 Teams",
    date: "October 2024",
  },
  {
    icon: GitBranch,
    title: "Open Source Contributor",
    subtitle: "Active GitHub presence",
    description: "12+ repositories, 4 featured ML projects",
    date: "Ongoing",
  },
  {
    icon: BookOpen,
    title: "Continuous Learning",
    subtitle: "Professional Development",
    description:
      "ML Specialization (in progress), Deep Learning Fundamentals completed",
    date: "Ongoing",
  },
];

export function Achievements() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="achievements" className="py-24 px-6">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
            Achievements
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div ref={ref} className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.title}
              className={cn(
                "bg-card rounded-xl p-8 border border-border/50 hover:border-gold/30 hover:shadow-md transition-all duration-500 text-center group",
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-navy/5 text-navy mb-6 group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                <achievement.icon size={32} strokeWidth={1.5} />
              </div>
              <h3 className="font-serif text-xl text-navy mb-2">
                {achievement.title}
              </h3>
              <p className="text-olive text-sm font-medium mb-3">
                {achievement.subtitle}
              </p>
              <p className="text-charcoal text-sm mb-4">
                {achievement.description}
              </p>
              <span className="inline-block text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">
                {achievement.date}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
