import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, BookmarkPlus } from "lucide-react";

interface ToolCardProps {
  name: string;
  description: string;
  category: string;
  priceType: string;
  url: string;
  onSave: () => void;
  onClick: () => void;
}

const priceTypeColors: Record<string, string> = {
  "무료": "bg-chart-3/10 text-chart-3",
  "학생할인": "bg-chart-2/10 text-chart-2",
  "유료": "bg-primary/10 text-primary"
};

export default function ToolCard({ 
  name, 
  description, 
  category, 
  priceType, 
  url, 
  onSave, 
  onClick 
}: ToolCardProps) {
  return (
    <Card className="hover-elevate transition-all duration-200 border-l-4 border-l-primary" data-testid={`card-tool-${name}`}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-xl">{name}</CardTitle>
          <Badge className={priceTypeColors[priceType] || ""}>
            {priceType}
          </Badge>
        </div>
        <Badge variant="outline" className="w-fit">
          {category}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground line-clamp-3 leading-relaxed">
          {description}
        </p>
        
        <div className="flex gap-2">
          <Button 
            variant="default" 
            className="flex-1"
            onClick={() => {
              onClick();
              window.open(url, '_blank');
            }}
            data-testid={`button-visit-${name}`}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            바로가기
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={onSave}
            data-testid={`button-save-${name}`}
          >
            <BookmarkPlus className="w-4 h-4 mr-2" />
            저장
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
