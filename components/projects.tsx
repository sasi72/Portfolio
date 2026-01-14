"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
// import blogImage from "./public/images/bloggram.png"; 

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A portfolio website is a curated digital platform used by professionals—such as developers, designers, and artists—to showcase their skills, work samples, and professional journey. Unlike a static resume, it provides an interactive, visual narrative of your expertise to help land new opportunities. ",
    tech: ["JavaScript", "HTML/CSS", "Bootstrap"],
    link: "https://sasi72.github.io/sasidharanv.github.io/",
    github: "https://github.com/sasi72/sasidharanv.github.io.git",
    image: "/images/portfolio1.png",
  },
  {
    title: "Income Expense Tracker",
    description:
      "Built with React frontend featuring modern glassmorphism CSS, this tracker runs on a robust Node.js/Express.js backend utilizing SQLite3 for data storage. It includes functionality for exporting financial data into PDF and CSV reports using PDFKit and CSV Writer libraries.",
    tech: ["React+Vite", "Express", "Node.js", "PDFKit", "CSV Writer", "HTML/CSS"],
    link: "https://income-expense-tracker-phi.vercel.app/",
    github: "https://github.com/sasi72/IncomeExpenseTracker.git",
    image: "/images/incomeExpenseTracker.png",
  },
  {
    title: "DoogleDo",
    description:
      "This is a full-stack To-Do application, featuring a high-performance React frontend powered by Vite that communicates with a robust Node.js and Express.js backend. The entire application uses standard HTML5 and CSS3 to deliver a seamless and intuitive user experience for managing daily tasks.",
    tech: ["React+Vite", "Express", "Node.js", "HTML/CSS"],
    link: "https://doogle-do.vercel.app/",
    github: "https://github.com/sasi72/doogleDo.git",
    image: "/images/doogleDo.png",
  },
  {
    title: "Bloggram",
    description:
      "Bloggram, a web app designed for sharing your expertise, ideas, and insights. Engineered with modern technologies like JavaScript, CSS, Bootstrap, and EJS. It delivers a high-performance, responsive, and highly readable experience for creators.",
    tech: ["Node.js", "Express", "HTML/CSS", "EJS"],
    link: "https://bloggram-jr21.onrender.com/",
    github: "https://github.com/sasi72/Bloggram.git",
    image: "/images/bloggram.png",
  },
];

export function Projects() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section
      ref={targetRef}
      id="projects"
      className="relative h-[300vh] bg-background"
    >
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 px-12">
          {/* Header Card */}
          <div className="w-[400px] shrink-0 flex flex-col justify-center">
            <motion.h2
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-7xl font-black mb-6 tracking-tighter"
            >
              FEATURED <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-blue-500">
                PROJECTS
              </span>
            </motion.h2>
            <p className="text-muted-foreground text-lg mb-8">
              Explore a collection of high-impact digital solutions and
              experimental interfaces.
            </p>
            <div className="w-20 h-1 bg-accent rounded-full" />
          </div>

          {/* Project Cards */}
          {projects.map((project, index) => (
            <div
              key={index}
              className="w-[450px] md:w-[600px] h-[500px] shrink-0"
            >
              <div className="group relative w-full h-full glass rounded-3xl overflow-hidden border-accent/10 hover:border-accent/40 transition-all duration-700">
                {/* Background Image: Clear by default, blurs on hover */}
                <div
                  className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-700 blur-none group-hover:blur-md group-hover:scale-105"
                  style={{ backgroundImage: `url(${project.image})` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />
                </div>


                {/* Content */}
                <div className="absolute inset-0 z-10 p-10 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="mb-4 flex gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 bg-black/50 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider rounded-full border border-white/10 text-slate-100 shadow-xl"
                      >
                        {t}
                      </span>
                    
                    ))}
                  </div>

                  <h3 className="text-3xl font-black mb-3 tracking-tight group-hover:text-glow transition-all">
                    {project.title}
                  </h3>

                  <p className="text-foreground/80 text-sm mb-6 line-clamp-2 group-hover:line-clamp-none group-hover:text-foreground transition-all duration-500 ease-in-out">
                    {project.description}
                  </p>

                  <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                    <Button
                      asChild
                      size="sm"
                      className="rounded-full bg-accent text-accent-foreground neon-glow"
                    >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        Live Demo <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="rounded-full glass border-accent/20"
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        GitHub <Github className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-6 right-6 w-12 h-12 border-t border-r border-accent/30 rounded-tr-2xl group-hover:w-16 group-hover:h-16 transition-all duration-500" />
              </div>
            </div>
          ))}

          {/* Footer Spacer/Card */}
          <div className="w-[300px] shrink-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="w-24 h-24 rounded-full glass flex items-center justify-center border-accent/20 cursor-pointer group"
            >
              <span className="text-accent group-hover:text-glow font-black text-center text-xs uppercase tracking-widest">
                More <br /> Soon
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-10 left-12 right-12 h-1 bg-accent/10 rounded-full overflow-hidden">
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-full bg-accent origin-left shadow-[0_0_10px_rgba(var(--ring),0.8)]"
        />
      </div>
    </section>
  );
}
