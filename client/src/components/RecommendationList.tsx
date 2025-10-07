import { useParams, useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import ToolCard from "./ToolCard";
import { apiRequest } from "@/lib/queryClient";
import type { Tool } from "@shared/schema";

interface RecommendationResponse {
  success: boolean;
  tools: Tool[];
  user: {
    major: string;
    goals: string;
  };
  message?: string;
}

export default function RecommendationList() {
  const { userId } = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const { data, isLoading } = useQuery<RecommendationResponse>({
    queryKey: ['/api/recommend', userId],
    queryFn: async () => {
      return await apiRequest("/api/recommend", {
        method: "POST",
        body: JSON.stringify({ userId }),
      });
    },
    enabled: !!userId,
  });

  const handleToolClick = async (toolId: string) => {
    try {
      await apiRequest("/api/usage", {
        method: "POST",
        body: JSON.stringify({
          userId,
          toolId,
          event: "click"
        }),
      });
    } catch (error) {
      console.error("Failed to log click:", error);
    }
  };

  const handleToolSave = async (toolId: string, toolName: string) => {
    try {
      await apiRequest("/api/usage", {
        method: "POST",
        body: JSON.stringify({
          userId,
          toolId,
          event: "save"
        }),
      });
      
      toast({
        title: "저장되었습니다",
        description: `${toolName}을(를) 저장했습니다.`
      });
    } catch (error) {
      console.error("Failed to log save:", error);
      toast({
        title: "저장 실패",
        description: "다시 시도해주세요.",
        variant: "destructive"
      });
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">추천 결과를 불러오는 중...</p>
      </div>
    );
  }

  const getRecommendationReason = (tool: Tool, userInfo?: { major: string; goals: string }) => {
    if (!userInfo) return "추천 AI 툴입니다.";
    
    const goals = userInfo.goals.toLowerCase();
    const category = tool.category.toLowerCase();
    
    if (goals.includes(category)) {
      return `${userInfo.goals} 목표에 딱 맞는 툴입니다.`;
    }
    
    if (userInfo.major.includes("공학") && category.includes("코딩")) {
      return `${userInfo.major} 전공 학생에게 인기 있는 툴입니다.`;
    }
    
    if (userInfo.major.includes("디자인") && category.includes("디자인")) {
      return `${userInfo.major} 전공 학생에게 적합한 툴입니다.`;
    }
    
    return `대학생들에게 인기 있는 AI 툴입니다.`;
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            당신에게 맞는 AI 툴 추천 결과입니다 🎓
          </h1>
          {data?.user && (
            <p className="text-muted-foreground text-lg mb-4">
              {data.user.major} · {data.user.goals}
            </p>
          )}
          <Button 
            variant="outline" 
            onClick={() => setLocation("/onboarding")}
            data-testid="button-retry"
          >
            다시 추천받기
          </Button>
        </div>
        
        {data?.tools && data.tools.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.tools.map((tool) => (
              <div key={tool.id} className="space-y-2">
                <ToolCard
                  name={tool.name}
                  description={tool.description}
                  category={tool.category}
                  priceType={tool.priceType}
                  url={tool.url}
                  onClick={() => handleToolClick(tool.id)}
                  onSave={() => handleToolSave(tool.id, tool.name)}
                />
                <p className="text-sm text-muted-foreground text-center italic">
                  {getRecommendationReason(tool, data.user)}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              {data?.message || "현재 추천할 수 있는 AI 툴이 없습니다."}
            </p>
            <Button onClick={() => setLocation("/onboarding")}>
              다시 시도하기
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
