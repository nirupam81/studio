"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Github, ExternalLink } from "lucide-react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const projects = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce site with product management, user authentication, and a Stripe-integrated checkout process.",
    techStack: ["Next.js", "TypeScript", "MongoDB", "Stripe", "Tailwind CSS"],
    image: "https://picsum.photos/600/400?random=1",
    liveDemo: "#",
    github: "#",
    aiHint: "online store"
  },
  {
    title: "Task Management App",
    description: "A collaborative task management tool with drag-and-drop boards, real-time updates, and notification system.",
    techStack: ["React", "Firebase", "Node.js", "Express", "CSS Modules"],
    image: "https://picsum.photos/600/400?random=2",
    liveDemo: "#",
    github: "#",
    aiHint: "kanban board"
  },
  {
    title: "IoT Smart Home Dashboard",
    description: "A responsive dashboard to monitor and control IoT devices in a smart home environment, featuring real-time data visualization.",
    techStack: ["Python", "Flask", "MQTT", "React", "Chart.js"],
    image: "https://picsum.photos/600/400?random=3",
    liveDemo: "#",
    github: "#",
    aiHint: "dashboard analytics"
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio website to showcase my skills and projects, built with a focus on performance and aesthetics.",
    techStack: ["HTML", "CSS", "JavaScript", "GSAP"],
    image: "https://picsum.photos/600/400?random=4",
    liveDemo: "#",
    github: "#",
    aiHint: "portfolio website"
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight text-primary">My Projects</h2>
          <p className="mt-4 text-lg text-muted-foreground">A selection of my recent work</p>
        </div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-2">
                <div className="relative h-56 w-full">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover"
                    data-ai-hint={project.aiHint}
                  />
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <Badge key={tech} variant="secondary">{tech}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button variant="outline" asChild>
                    <Link href={project.liveDemo} target="_blank">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link href={project.github} target="_blank">
                      <Github className="mr-2 h-4 w-4" /> GitHub
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
