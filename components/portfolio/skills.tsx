"use client";

import { Brain, Globe, Code, Wrench } from "lucide-react";
import { 
  SiTensorflow, 
  SiKeras, 
  SiPytorch, 
  SiScikitlearn, 
  SiOpencv, 
  SiHuggingface,
  SiOpenai,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiFlask,
  SiHtml5,
  SiMui,
  SiBootstrap,
  SiPython,
  SiJavascript,
  SiDocker,
  SiVercel,
  SiMongodb,
  SiGit,
  SiJupyter,
  SiGooglecolab,
  SiPostman,
} from "react-icons/si";
import { FaJava, FaDatabase } from "react-icons/fa";
import { TbApi, TbBrandCpp } from "react-icons/tb";
import type { IconType } from "react-icons";

// Skill icon mapping
const skillIcons: Record<string, IconType> = {
  "TensorFlow": SiTensorflow,
  "Keras": SiKeras,
  "PyTorch": SiPytorch,
  "Scikit-learn": SiScikitlearn,
  "OpenCV": SiOpencv,
  "Hugging Face": SiHuggingface,
  "NLTK": SiPython,
  "OpenAI API": SiOpenai,
  "React.js": SiReact,
  "Node.js": SiNodedotjs,
  "Express": SiExpress,
  "Flask": SiFlask,
  "REST APIs": TbApi,
  "HTML5/CSS3": SiHtml5,
  "Material UI": SiMui,
  "Bootstrap": SiBootstrap,
  "Python": SiPython,
  "JavaScript": SiJavascript,
  "Java": FaJava,
  "C": TbBrandCpp,
  "SQL": FaDatabase,
  "Docker": SiDocker,
  "Vercel": SiVercel,
  "MongoDB": SiMongodb,
  "Git/GitHub": SiGit,
  "Jupyter": SiJupyter,
  "Google Colab": SiGooglecolab,
  "Postman": SiPostman,
};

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
  return (
    <section id="skills" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-navy mb-4">
            Technical Skills
          </h2>
          <div className="w-16 h-0.5 bg-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="bg-card rounded-xl p-8 border border-border/50 hover:border-gold/30 hover:shadow-sm transition-all duration-500 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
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
                {category.skills.map((skill) => {
                  const SkillIcon = skillIcons[skill];
                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm rounded-full bg-muted text-charcoal hover:bg-gold/10 hover:text-navy transition-colors cursor-default"
                    >
                      {SkillIcon && <SkillIcon className="w-4 h-4" />}
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Core Competencies */}
        <div className="mt-12 text-center">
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
