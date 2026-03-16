"use client";

import { Github, Linkedin, Mail, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-20"
    >
      <div className="text-center max-w-4xl mx-auto">
        <p className="text-olive tracking-[0.3em] uppercase text-sm mb-4 animate-fade-in-up">
          Welcome
        </p>
        <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-semibold text-navy mb-6 leading-tight animate-fade-in-up text-balance" style={{ animationDelay: '0.1s' }}>
          Ahamed Athil Khan
        </h1>
        <p className="text-xl md:text-2xl text-olive font-light mb-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Machine Learning Engineer · Full-Stack Developer
        </p>
        <p className="text-lg md:text-xl text-gold font-medium tracking-wide mb-12 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          Building Production-Grade AI Systems
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          <Button
            asChild
            className="bg-navy text-cream hover:bg-charcoal transition-all duration-300 px-8 py-6 text-base rounded-full"
          >
            <a href="#projects">View Projects</a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-navy text-navy hover:bg-navy hover:text-cream transition-all duration-300 px-6 py-6 rounded-full"
          >
            <a
              href="https://github.com/iamathilkhan"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" />
              GitHub
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-navy text-navy hover:bg-navy hover:text-cream transition-all duration-300 px-6 py-6 rounded-full"
          >
            <a
              href="https://linkedin.com/in/ahamed-athil-khan"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
          <Button
            asChild
            variant="outline"
            className="border-gold text-gold hover:bg-gold hover:text-navy transition-all duration-300 px-6 py-6 rounded-full"
          >
            <a href="#contact">
              <Mail className="mr-2 h-5 w-5" />
              Contact
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#snapshot"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-olive hover:text-gold transition-colors animate-bounce"
        aria-label="Scroll to next section"
      >
        <ArrowDown size={28} />
      </a>
    </section>
  );
}
