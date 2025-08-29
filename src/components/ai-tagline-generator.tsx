"use client";

import { useState } from "react";
import { generateTagline, type GenerateTaglineInput } from "@/ai/flows/ai-generated-tagline";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Wand2, Loader2, Copy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AiTaglineGeneratorProps {
  onTaglineGenerated: (tagline: string) => void;
}

const AiTaglineGenerator = ({ onTaglineGenerated }: AiTaglineGeneratorProps) => {
  const [skills, setSkills] = useState("React, Next.js, TypeScript, Node.js, Tailwind CSS");
  const [experience, setExperience] = useState("3+ years of experience in building modern web applications, with a focus on performance and user experience.");
  const [generatedTagline, setGeneratedTagline] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setGeneratedTagline("");
    try {
      const input: GenerateTaglineInput = { skills, experience };
      const result = await generateTagline(input);
      if (result.tagline) {
        setGeneratedTagline(result.tagline);
      }
    } catch (error) {
      console.error("Error generating tagline:", error);
      toast({
        title: "Error",
        description: "Failed to generate tagline. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleUseTagline = () => {
    onTaglineGenerated(generatedTagline);
    toast({
      title: "Success",
      description: "Tagline applied to your profile!",
    });
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(generatedTagline);
    toast({
      title: "Copied!",
      description: "Tagline copied to clipboard.",
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="font-headline text-xl font-semibold text-primary">Generate a new tagline with AI</h3>
        <p className="text-muted-foreground text-sm mt-1">Describe your skills and experience to get a professional tagline.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label htmlFor="skills">Skills</Label>
          <Input id="skills" value={skills} onChange={(e) => setSkills(e.target.value)} placeholder="e.g., React, Node.js, Python" />
        </div>
        <div>
          <Label htmlFor="experience">Experience</Label>
          <Textarea id="experience" value={experience} onChange={(e) => setExperience(e.target.value)} placeholder="e.g., 5 years in web development..." />
        </div>
      </div>
      <Button onClick={handleGenerate} disabled={isLoading} className="w-full">
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Wand2 className="mr-2 h-4 w-4" />
            Generate Tagline
          </>
        )}
      </Button>

      {generatedTagline && (
        <div className="space-y-4 p-4 bg-muted/50 rounded-lg border">
            <p className="text-center font-medium text-foreground">{generatedTagline}</p>
            <div className="flex gap-2 justify-center">
                <Button onClick={handleUseTagline} size="sm">Use This</Button>
                <Button onClick={handleCopyToClipboard} variant="outline" size="sm">
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                </Button>
            </div>
        </div>
      )}
    </div>
  );
};

export default AiTaglineGenerator;
