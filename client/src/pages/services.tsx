import { Link } from "wouter";
import { ArrowLeft, ArrowRight, Database, Brain, BarChart3, Cog, Lightbulb, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UnderConstructionBanner } from "@/components/UnderConstructionBanner";
import { Footer } from "@/components/Footer";

const services = [
  {
    icon: Database,
    title: "Data Strategy & Architecture",
    description: "Build a solid foundation for your data initiatives with comprehensive strategy and modern data architecture.",
    features: ["Data maturity assessment", "Architecture design", "Data governance frameworks", "Technology selection"],
  },
  {
    icon: Brain,
    title: "Machine Learning Solutions",
    description: "Develop custom ML models that solve real business problems and drive measurable value.",
    features: ["Predictive analytics", "Classification models", "NLP solutions", "Computer vision"],
  },
  {
    icon: BarChart3,
    title: "Analytics & Visualization",
    description: "Transform raw data into actionable insights with powerful analytics and intuitive dashboards.",
    features: ["Business intelligence", "Interactive dashboards", "KPI tracking", "Reporting automation"],
  },
  {
    icon: Cog,
    title: "Data Engineering",
    description: "Design and implement robust data pipelines that ensure reliable, scalable data flow.",
    features: ["ETL pipelines", "Data warehousing", "Real-time processing", "Cloud infrastructure"],
  },
  {
    icon: Lightbulb,
    title: "AI Implementation",
    description: "Integrate AI capabilities into your products and processes for enhanced automation and intelligence.",
    features: ["LLM integration", "Chatbots & assistants", "Process automation", "AI-powered features"],
  },
  {
    icon: Users,
    title: "Training & Enablement",
    description: "Empower your team with the knowledge and skills to leverage data and AI effectively.",
    features: ["Team workshops", "Technical training", "Best practices", "Knowledge transfer"],
  },
];

export default function Services() {
  const scrollToContact = () => {
    window.location.href = "/#contact";
  };

  return (
    <div className="min-h-screen flex flex-col">
      <UnderConstructionBanner />
      
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-14 items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <span className="text-lg font-bold bg-gradient-to-r from-primary via-primary/80 to-primary/40 bg-clip-text text-transparent" data-testid="link-logo">
                Abakis Labs
              </span>
            </Link>
          </div>
          <nav className="flex items-center gap-2">
            <Link href="/about">
              <Button variant="ghost" size="sm" data-testid="link-about">Who are we?</Button>
            </Link>
            <Link href="/services">
              <Button variant="ghost" size="sm" data-testid="link-services">Services</Button>
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/">
              <Button variant="ghost" className="mb-8" data-testid="button-back">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>

            <div className="space-y-4 mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                Our{" "}
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/40 bg-clip-text text-transparent">
                  Services
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Comprehensive Data & AI solutions to help your company evolve and thrive in the digital age
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {services.map((service, index) => (
                <Card key={index} className="hover-elevate" data-testid={`card-service-${index}`}>
                  <CardHeader>
                    <div className="p-3 rounded-md bg-primary/10 w-fit mb-2">
                      <service.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {service.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center md:text-left">
                    <h3 className="text-2xl font-bold">Ready to transform your business with Data & AI?</h3>
                    <p className="text-muted-foreground">
                      Let's discuss how Abakis Labs can help you build strong Data & AI foundations.
                    </p>
                  </div>
                  <Button size="lg" onClick={scrollToContact} data-testid="button-cta-contact">
                    Get in Touch
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
