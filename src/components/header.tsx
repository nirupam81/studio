"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        isScrolled
          ? "bg-background/80 backdrop-blur-sm border-b"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <Link href="/" className="text-2xl font-headline font-bold text-primary hover:text-accent transition-colors">
              Nirupam Paramanik
            </Link>
          </div>
          <nav className="hidden md:flex items-center space-x-4">
             <Link href="#about" className="font-medium text-foreground/80 hover:text-primary transition-colors">About</Link>
             <Link href="#projects" className="font-medium text-foreground/80 hover:text-primary transition-colors">Projects</Link>
             <Link href="#skills" className="font-medium text-foreground/80 hover:text-primary transition-colors">Skills</Link>
             <Link href="#contact" className="font-medium text-foreground/80 hover:text-primary transition-colors">Contact</Link>
          </nav>
          <div className="flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
