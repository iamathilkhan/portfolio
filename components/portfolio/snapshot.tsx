"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Layers, Zap, TrendingUp, Server } from "lucide-react";

const stats = [
  {
    icon: Layers,
    value: "4",
    label: "Full-Stack ML Apps",
    description: "Production-deployed applications",
  },
  {
    icon: Zap,
    value: "200ms",
    label: "API Response Time",
    description: "High-performance systems",
  },
  {
    icon: TrendingUp,
    value: "1000+",
    label: "Requests/Hour",
    description: "Scalable API throughput",
  },
  {
    icon: Server,
    value: "End-to-End",
    label: "ML Deployment",
    description: "Full production lifecycle",
  },
];

export function Snapshot() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="snapshot" className="py-24 px-6 bg-muted/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
            Professional Snapshot
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div
          ref={ref}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={cn(
                "bg-card rounded-xl p-8 text-center shadow-sm hover:shadow-md transition-all duration-500 border border-border/50 hover:border-gold/30 group",
                isInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-navy/5 text-navy mb-5 group-hover:bg-gold/10 group-hover:text-gold transition-colors">
                <stat.icon size={28} strokeWidth={1.5} />
              </div>
              <p className="font-serif text-3xl md:text-4xl text-navy font-semibold mb-2">
                {stat.value}
              </p>
              <p className="text-charcoal font-medium mb-1">{stat.label}</p>
              <p className="text-sm text-muted-foreground">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
