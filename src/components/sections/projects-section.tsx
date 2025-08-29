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
    title: "Disaster Rescue Management System Using Agentic AI ",
    description: "Developed a system with real-time decision-making and coordination for efficient rescue operations.",
    techStack: ["PYTHON", "IMAGE PROCESSING" , "AI" , "AGENTIC AI" ],
    image: "https://picsum.photos/600/400?random=1",
    liveDemo: "#",
    github: "#",
    // aiHint: "online store"
  },
  {
    title: "Smart Traffic Optimization ",
    description: "Developed a Smart Traffic Optimization system using IoT sensors like camera-based image sensors, IR, ultrasonic, and weather sensors to monitor real-time traffic conditions. The collected data supports LSTM-based deep learning models for improving traffic flow and reducing carbon emissions.",
    techStack: ["IMAGE PROCESSING", "PYTHON", "SUMO", "YOLOv9", "LSTM"],
    image: "https://picsum.photos/600/400?random=2",
    liveDemo: "#",
    github: "#",
    // aiHint: "kanban board"
  }
  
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
