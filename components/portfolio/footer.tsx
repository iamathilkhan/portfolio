"use client";

import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  {
    icon: Github,
    href: "https://github.com/iamathilkhan",
    label: "GitHub",
  },
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/ahamed-athil-khan",
    label: "LinkedIn",
  },
  {
    icon: Mail,
    href: "mailto:athilkhan2005@gmail.com",
    label: "Email",
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-border/50">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <a
              href="#home"
              className="font-serif text-xl font-semibold text-navy tracking-wide hover:text-gold transition-colors"
            >
              Ahamed Athil Khan
            </a>
            <p className="text-sm text-muted-foreground mt-1">
              ML Engineer · Full-Stack Developer
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-navy hover:text-cream transition-all duration-300"
                aria-label={link.label}
              >
                <link.icon size={18} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Ahamed Athil Khan. Crafted with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}
