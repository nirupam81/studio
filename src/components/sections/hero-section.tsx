"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';
import AnimatedWaves from '../animated-waves';
import AiTaglineGenerator from '../ai-tagline-generator';
import { useState } from 'react';

const HeroSection = () => {
  const [tagline, setTagline] = useState("Full-Stack Developer | Bridging Ideas and Reality with Code");

  const handleScrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative w-full min-h-[calc(100vh-4rem)] flex items-center justify-center overflow-hidden bg-background">
      <AnimatedWaves />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <div className="relative mb-6">
              <Image
                src="https://picsum.photos/id/237/200/200"
                alt="Nirupam Paramanik"
                width={200}
                height={200}
                className="rounded-full border-4 border-primary/50 shadow-lg object-cover transition-transform duration-300 hover:scale-105"
                data-ai-hint="profile photo"
              />
               <div className="absolute bottom-4 right-4 bg-accent text-accent-foreground p-2 rounded-full shadow-md">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-foreground opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-foreground/50"></span>
                </span>
              </div>
            </div>

            <h1 className="font-headline text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 text-foreground">
              Nirupam Paramanik
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8">
              {tagline}
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform duration-300 hover:scale-105">
                <Link href="#projects">View Projects</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-transform duration-300 hover:scale-105">
                <Link href="#contact">Contact Me</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center">
            <Card className="w-full max-w-md bg-card/70 backdrop-blur-sm shadow-2xl">
              <CardContent className="p-6">
                <AiTaglineGenerator onTaglineGenerated={setTagline} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
       <button
        onClick={() => handleScrollTo('about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce"
        aria-label="Scroll to about section"
      >
        <ArrowDown className="h-8 w-8 text-primary" />
      </button>
    </section>
  );
};

export default HeroSection;
