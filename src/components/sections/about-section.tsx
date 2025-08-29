"use client";

import { motion, useInView } from "framer-motion";
import { Briefcase, Gamepad2, BookOpen, Cpu } from "lucide-react";
import Image from "next/image";
import React, { useRef } from "react";

const aboutData = {
  introduction: "I'm a passionate full-stack developer with a knack for creating dynamic and user-friendly web applications. My journey in the tech world is driven by a constant desire to learn, innovate, and solve real-world problems. Currently, I'm working as a Software Engineer, where I specialize in building scalable solutions with modern technologies.",
  interests: [
    { icon: <Gamepad2 className="h-6 w-6 text-accent" />, text: "Anime & Manga" },
    { icon: <BookOpen className="h-6 w-6 text-accent" />, text: "Bengali Literature" },
    { icon: <Cpu className="h-6 w-6 text-accent" />, text: "Smart Tech & IoT" },
  ],
};

const experienceData = [
  {
    role: "Senior Developer",
    company: "Tech Giant Inc.",
    date: "2021 - Present",
    description: "Leading development of a new cloud-based SaaS platform. Responsible for architecture design and mentoring junior developers.",
  },
  {
    role: "Mid-Level Developer",
    company: "Innovate Solutions",
    date: "2019 - 2021",
    description: "Developed and maintained features for a large-scale e-commerce application using React and Node.js.",
  },
  {
    role: "Junior Developer",
    company: "Startup Hub",
    date: "2018 - 2019",
    description: "Contributed to building the company's first mobile app and website, gaining foundational experience in software development.",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <h2 className="font-headline text-4xl font-extrabold tracking-tight text-primary">About Me</h2>
          <p className="mt-4 text-lg text-muted-foreground">A little bit about my journey and passions</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.div variants={itemVariants} className="flex justify-center lg:hidden">
              <Image
                src="https://picsum.photos/800/600"
                alt="Workspace"
                width={800}
                height={600}
                className="rounded-xl shadow-lg object-cover"
                data-ai-hint="workspace desk"
              />
            </motion.div>
            <motion.p variants={itemVariants} className="text-lg text-foreground leading-relaxed">
              {aboutData.introduction}
            </motion.p>
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold font-headline text-foreground mb-4">My Interests</h3>
              <div className="flex flex-wrap gap-4">
                {aboutData.interests.map((interest, index) => (
                  <div key={index} className="flex items-center gap-3 bg-card p-3 rounded-lg shadow-sm">
                    {interest.icon}
                    <span className="font-medium text-card-foreground">{interest.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="hidden lg:flex justify-center"
          >
            <Image
              src="https://picsum.photos/800/600"
              alt="Workspace"
              width={800}
              height={600}
              className="rounded-xl shadow-lg object-cover"
              data-ai-hint="workspace desk"
            />
          </motion.div>
        </div>
        
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mt-24"
          >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h3 className="font-headline text-3xl font-extrabold tracking-tight text-primary">My Experience</h3>
          </motion.div>
          
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-border rounded-full" aria-hidden="true"></div>
            <div className="space-y-12">
              {experienceData.map((exp, index) => (
                <motion.div key={index} variants={itemVariants} className="relative flex items-center" style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>
                  <div className="w-1/2 px-8">
                      <div className={`p-6 bg-card rounded-lg shadow-lg border-l-4 border-accent ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                        <p className="text-sm text-muted-foreground">{exp.date}</p>
                        <h4 className="text-xl font-bold text-primary font-headline mt-1">{exp.role}</h4>
                        <p className="font-semibold text-foreground/80">{exp.company}</p>
                        <p className="mt-2 text-card-foreground/90">{exp.description}</p>
                      </div>
                  </div>
                  <div className="absolute left-1/2 -translate-x-1/2 z-10">
                    <div className="bg-background p-2 rounded-full border-2 border-accent">
                      <Briefcase className="h-6 w-6 text-accent" />
                    </div>
                  </div>
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
