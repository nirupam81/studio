"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Progress } from "@/components/ui/progress";

const skillsData = {
  frontend: [
    { name: "HTML & CSS", level: 95 },
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "TypeScript", level: 85 },
    { name: "React & Next.js", level: 90 },
    { name: "Tailwind CSS", level: 95 },
  ],
  backend: [
    { name: "Node.js & Express", level: 85 },
    { name: "Python (Flask)", level: 75 },
    { name: "MongoDB", level: 80 },
    { name: "PostgreSQL", level: 70 },
  ],
  other: [
    { name: "IoT & MQTT", level: 80 },
    { name: "Git & GitHub", level: 90 },
    { name: "Docker", level: 70 },
    { name: "Firebase", level: 85 },
  ],
};

const SkillBar = ({ name, level }: { name: string; level: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="w-full">
      <div className="flex justify-between mb-1">
        <span className="text-base font-medium text-foreground">{name}</span>
        <span className="text-sm font-medium text-primary">{level}%</span>
      </div>
      <div className="w-full bg-muted rounded-full h-2.5">
         <motion.div
           className="bg-accent h-2.5 rounded-full"
           initial={{ width: 0 }}
           animate={{ width: isInView ? `${level}%` : 0 }}
           transition={{ duration: 1, ease: "easeOut" }}
         />
      </div>
    </div>
  );
};

const SkillsSection = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-150px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -50 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.5
            },
        },
    };


  return (
    <section id="skills" className="py-24 bg-muted/30">
      <div ref={ref} className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-headline text-4xl font-extrabold tracking-tight text-primary">My Technical Skills</h2>
          <p className="mt-4 text-lg text-muted-foreground">Technologies I'm proficient with</p>
        </div>

        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-bold font-headline text-center text-accent">Frontend</h3>
            <div className="space-y-6 rounded-lg bg-card p-6 shadow-sm">
              {skillsData.frontend.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-bold font-headline text-center text-accent">Backend</h3>
            <div className="space-y-6 rounded-lg bg-card p-6 shadow-sm">
              {skillsData.backend.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-2xl font-bold font-headline text-center text-accent">Other Technologies</h3>
            <div className="space-y-6 rounded-lg bg-card p-6 shadow-sm">
              {skillsData.other.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} level={skill.level} />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
