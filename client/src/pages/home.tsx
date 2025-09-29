import { UnderConstructionBanner } from "@/components/UnderConstructionBanner";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <UnderConstructionBanner />
      
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-14 items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              DS Portfolio
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <Hero />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
