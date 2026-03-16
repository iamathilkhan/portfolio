"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { Mail, Github, Linkedin, MapPin, Calendar, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "athilkhan2005@gmail.com",
    href: "mailto:athilkhan2005@gmail.com",
  },
  {
    icon: Github,
    label: "GitHub",
    value: "github.com/iamathilkhan",
    href: "https://github.com/iamathilkhan",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/ahamed-athil-khan",
    href: "https://linkedin.com/in/ahamed-athil-khan",
  },
];

export function Contact() {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section id="contact" className="py-24 px-6 bg-muted/50">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
            Get In Touch
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto">
            {"I'm"} always open to discussing new opportunities, interesting projects,
            or potential collaborations.
          </p>
        </div>

        <div
          ref={ref}
          className={cn(
            "bg-card rounded-xl p-8 md:p-12 border border-border/50 transition-all duration-700",
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}
        >
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Links */}
            <div className="space-y-6">
              <h3 className="font-serif text-xl text-navy mb-6">
                Contact Information
              </h3>
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto") ? undefined : "_blank"}
                  rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center group-hover:bg-gold/10 transition-colors">
                    <link.icon
                      className="text-navy group-hover:text-gold transition-colors"
                      size={20}
                      strokeWidth={1.5}
                    />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{link.label}</p>
                    <p className="text-charcoal group-hover:text-gold transition-colors">
                      {link.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {/* Availability */}
            <div className="space-y-6">
              <h3 className="font-serif text-xl text-navy mb-6">Availability</h3>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar
                    className="text-olive"
                    size={18}
                    strokeWidth={1.5}
                  />
                  <p className="text-charcoal">
                    <span className="font-medium">Available from:</span>{" "}
                    December 2025
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="text-olive" size={18} strokeWidth={1.5} />
                  <p className="text-charcoal">
                    <span className="font-medium">Work preference:</span>{" "}
                    Remote / Hybrid / Onsite
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Globe className="text-olive" size={18} strokeWidth={1.5} />
                  <p className="text-charcoal">
                    <span className="font-medium">Languages:</span> Tamil
                    (Native), English (Fluent), Hindi (Conversational)
                  </p>
                </div>
              </div>

              <div className="pt-6">
                <Button
                  asChild
                  className="w-full bg-navy text-cream hover:bg-charcoal transition-all duration-300 py-6 rounded-full"
                >
                  <a href="mailto:athilkhan2005@gmail.com">
                    <Mail className="mr-2 h-5 w-5" />
                    Send Email
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
