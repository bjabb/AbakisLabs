import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Code2, Database, Brain } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  status?: "coming-soon" | "in-progress" | "completed";
  category?: "ml" | "data" | "ai";
}

const categoryIcons = {
  ml: Brain,
  data: Database,
  ai: Code2,
};

export function ProjectCard({ 
  title, 
  description, 
  technologies, 
  status = "coming-soon",
  category = "ml"
}: ProjectCardProps) {
  const Icon = categoryIcons[category];

  return (
    <Card className="hover-elevate transition-all duration-200 relative overflow-hidden" data-testid={`card-project-${title.toLowerCase().replace(/\s/g, "-")}`}>
      {status === "coming-soon" && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center z-10">
          <Badge variant="secondary" className="text-sm" data-testid="badge-coming-soon">
            Coming Soon
          </Badge>
        </div>
      )}
      
      <CardHeader className="gap-2">
        <div className="flex items-start justify-between gap-2">
          <div className="p-2 rounded-md bg-primary/10 w-fit">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          {status === "in-progress" && (
            <Badge variant="outline" className="text-xs">In Progress</Badge>
          )}
        </div>
        <CardTitle className="text-xl">{title}</CardTitle>
        <CardDescription className="line-clamp-2">{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs font-mono" data-testid={`badge-tech-${tech}`}>
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
