import { Mail, Github, Linkedin, Copy, Check } from "lucide-react";
import { SiX } from "react-icons/si";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  
  //todo: remove mock functionality - replace with actual contact info
  const email = "contact@datascienceportfolio.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" className="py-24 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">Get in Touch</h2>
            <p className="text-xl text-muted-foreground">
              Interested in collaboration or have questions about my work? 
              I'd love to hear from you.
            </p>
          </div>

          <Card className="hover-elevate">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>
                Connect with me through any of these channels
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-md bg-muted/50">
                <Mail className="h-5 w-5 text-primary" />
                <span className="flex-1 font-mono text-sm" data-testid="text-email">{email}</span>
                <Button 
                  size="icon" 
                  variant="ghost"
                  onClick={copyEmail}
                  data-testid="button-copy-email"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-success" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  data-testid="button-linkedin"
                  onClick={() => console.log('LinkedIn clicked')}
                >
                  <Linkedin className="h-5 w-5 mr-2" />
                  LinkedIn
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  data-testid="button-github"
                  onClick={() => console.log('GitHub clicked')}
                >
                  <Github className="h-5 w-5 mr-2" />
                  GitHub
                </Button>
              </div>

              <Button 
                variant="outline" 
                className="w-full"
                data-testid="button-twitter"
                onClick={() => console.log('Twitter clicked')}
              >
                <SiX className="h-5 w-5 mr-2" />
                Twitter / X
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
