import { useParams } from "wouter";
import { useToast } from "@/hooks/use-toast";
import ToolCard from "./ToolCard";

//todo: remove mock functionality
const mockTools = [
  {
    id: "1",
    name: "ChatGPT",
    description: "대화형 AI로 질문에 답변하고, 글쓰기를 도와주며, 아이디어를 브레인스토밍할 수 있습니다. 논문 작성, 코드 디버깅 등 다양한 학습 상황에서 활용 가능합니다.",
    category: "대화형 AI",
    priceType: "무료",
    url: "https://chat.openai.com"
  },
  {
    id: "2",
    name: "Notion AI",
    description: "노트 정리와 문서 작성을 AI가 도와줍니다. 팀 프로젝트 관리, 강의 노트 정리, 일정 관리까지 한 곳에서 해결하세요.",
    category: "생산성",
    priceType: "학생할인",
    url: "https://notion.so"
  },
  {
    id: "3",
    name: "GitHub Copilot",
    description: "코드 작성을 AI가 실시간으로 도와주는 개발자 도구입니다. 학생은 무료로 사용할 수 있으며, 프로그래밍 과제와 프로젝트에 최적화되어 있습니다.",
    category: "코딩",
    priceType: "학생할인",
    url: "https://github.com/features/copilot"
  },
  {
    id: "4",
    name: "Gamma",
    description: "AI로 자동으로 발표 자료를 만들어줍니다. 텍스트만 입력하면 디자인된 슬라이드가 완성되어 발표 준비 시간을 크게 단축할 수 있습니다.",
    category: "발표",
    priceType: "무료",
    url: "https://gamma.app"
  },
  {
    id: "5",
    name: "Grammarly",
    description: "영어 글쓰기를 교정하고 개선해주는 AI 도구입니다. 문법, 맞춤법, 어조까지 체크하여 전공 과제와 논문 작성에 도움을 줍니다.",
    category: "글쓰기",
    priceType: "무료",
    url: "https://grammarly.com"
  }
];

export default function RecommendationList() {
  const { userId } = useParams();
  const { toast } = useToast();

  const handleToolClick = (toolId: string) => {
    //todo: remove mock functionality
    console.log("Tool clicked:", { userId, toolId, event: "click" });
  };

  const handleToolSave = (toolId: string, toolName: string) => {
    //todo: remove mock functionality
    console.log("Tool saved:", { userId, toolId, event: "save" });
    toast({
      title: "저장되었습니다",
      description: `${toolName}을(를) 저장했습니다.`
    });
  };

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            맞춤 AI 툴 추천
          </h1>
          <p className="text-muted-foreground text-lg">
            당신의 학습 목표에 딱 맞는 AI 툴 5가지를 준비했어요
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTools.map((tool) => (
            <ToolCard
              key={tool.id}
              name={tool.name}
              description={tool.description}
              category={tool.category}
              priceType={tool.priceType}
              url={tool.url}
              onClick={() => handleToolClick(tool.id)}
              onSave={() => handleToolSave(tool.id, tool.name)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
