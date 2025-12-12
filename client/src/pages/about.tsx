import { Link } from "wouter";
import { ArrowLeft, User, Award, BookOpen, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { UnderConstructionBanner } from "@/components/UnderConstructionBanner";
import { Footer } from "@/components/Footer";

export default function About() {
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
                Who are{" "}
                <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/40 bg-clip-text text-transparent">
                  we?
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl">
                Learn about the vision, mission, and the founder behind Abakis Labs
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              <Card className="hover-elevate">
                <CardHeader>
                  <div className="p-3 rounded-md bg-primary/10 w-fit mb-2">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Our Mission</CardTitle>
                  <CardDescription>Empowering businesses through data</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    At Abakis Labs, we believe that every organization has untapped potential hidden within their data. 
                    Our mission is to unlock that potential through cutting-edge data science and artificial intelligence solutions.
                  </p>
                  <p className="text-muted-foreground">
                    We partner with companies to build robust Data & AI foundations that drive innovation, 
                    improve decision-making, and create lasting competitive advantages.
                  </p>
                </CardContent>
              </Card>

              <Card className="hover-elevate">
                <CardHeader>
                  <div className="p-3 rounded-md bg-primary/10 w-fit mb-2">
                    <BookOpen className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">Our Vision</CardTitle>
                  <CardDescription>Shaping the future of intelligent business</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    We envision a world where data-driven decisions are accessible to organizations of all sizes. 
                    Where AI augments human capabilities rather than replacing them.
                  </p>
                  <p className="text-muted-foreground">
                    Our goal is to be the trusted partner that helps companies navigate the complex landscape of 
                    modern data technologies and emerge as industry leaders.
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Meet the Founder</h2>
              <Card className="hover-elevate">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="w-32 h-32 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <User className="h-16 w-16 text-primary" />
                    </div>
                    <div className="space-y-4 flex-1">
                      <div>
                        <h3 className="text-2xl font-bold" data-testid="text-founder-name">Founder Name</h3>
                        <p className="text-muted-foreground">Founder & Principal Consultant</p>
                      </div>
                      <p className="text-muted-foreground">
                        With extensive experience in data science and artificial intelligence, the founder of Abakis Labs 
                        has worked with organizations across various industries to implement transformative data solutions.
                      </p>
                      <p className="text-muted-foreground">
                        Their background includes expertise in machine learning, predictive analytics, data engineering, 
                        and strategic consulting. This unique combination allows Abakis Labs to deliver both technical 
                        excellence and business value.
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <Badge variant="secondary">Machine Learning</Badge>
                        <Badge variant="secondary">Data Strategy</Badge>
                        <Badge variant="secondary">AI Implementation</Badge>
                        <Badge variant="secondary">Analytics</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-8">Why Choose Abakis Labs?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="hover-elevate">
                  <CardHeader>
                    <div className="p-2 rounded-md bg-primary/10 w-fit">
                      <Award className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle>Expertise</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Deep technical knowledge combined with real-world business experience
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-elevate">
                  <CardHeader>
                    <div className="p-2 rounded-md bg-primary/10 w-fit">
                      <Target className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle>Results-Driven</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Focus on delivering measurable business outcomes, not just technology
                    </p>
                  </CardContent>
                </Card>

                <Card className="hover-elevate">
                  <CardHeader>
                    <div className="p-2 rounded-md bg-primary/10 w-fit">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle>Partnership</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      Collaborative approach that transfers knowledge and builds internal capabilities
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
