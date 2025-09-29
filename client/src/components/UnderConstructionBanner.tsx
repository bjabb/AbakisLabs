import { Construction } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function UnderConstructionBanner() {
  return (
    <div className="w-full bg-muted/50 border-b border-border py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center gap-2">
        <Construction className="h-4 w-4 text-primary" />
        <span className="text-sm text-muted-foreground">
          Site Under Development - More Projects Coming Soon
        </span>
        <Badge variant="outline" className="text-xs" data-testid="badge-construction">
          <span className="relative flex h-2 w-2 mr-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
          </span>
          In Progress
        </Badge>
      </div>
    </div>
  );
}
