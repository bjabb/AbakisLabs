import { ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import heroPattern from "@assets/generated_images/Data_network_hero_pattern_8ac470bb.png";

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-primary/10 blur-3xl opacity-30" />
      
      <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-20">
        <img 
          src={heroPattern} 
          alt="" 
          className="w-full h-full object-cover object-left"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/40 bg-clip-text text-transparent">
                  Abakis Labs
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-semibold text-foreground">
                Data Science & AI Consulting
              </p>
              <p className="text-xl text-muted-foreground max-w-xl">
                Helping companies evolve with strong Data & AI foundations. We transform raw data into strategic advantage.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link href="/services">
                <Button 
                  size="lg" 
                  data-testid="button-view-services"
                >
                  Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={scrollToProjects}
                data-testid="button-view-projects"
              >
                View Projects
                <ChevronDown className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={scrollToContact}
                data-testid="button-contact"
              >
                Get in Touch
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
