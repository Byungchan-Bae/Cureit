import { Card, CardContent } from "@/components/ui/card";
import { Zap, DollarSign, Award } from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "팀플할 때 쓰는 AI, 한눈에 골라요",
    description: "협업부터 발표까지, 상황별 최적의 AI 툴을 빠르게 찾아보세요."
  },
  {
    icon: DollarSign,
    title: "무료 툴 중심으로 합리적인 조합만 추천해요",
    description: "부담 없이 시작할 수 있는 무료 툴과 학생 할인 정보를 제공합니다."
  },
  {
    icon: Award,
    title: "전공별 베스트 픽, 선배가 추천한 그 AI!",
    description: "각 전공에서 실제로 사용하는 검증된 AI 툴을 만나보세요."
  }
];

export default function FeatureCards() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          왜 CurAIte를 써야 하나요?
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          대학생활에 딱 맞는 AI 툴을 찾는 가장 쉬운 방법
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="hover-elevate transition-all duration-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
