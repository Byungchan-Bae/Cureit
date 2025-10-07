import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const majors = [
  "컴퓨터공학과",
  "전자공학과",
  "경영학과",
  "경제학과",
  "디자인학과",
  "심리학과",
  "생명과학과",
  "화학과",
  "물리학과",
  "수학과",
  "기계공학과",
  "건축학과",
  "법학과",
  "문헌정보학과",
  "교육학과",
  "기타"
];

const goals = [
  { id: "논문", label: "논문" },
  { id: "리서치", label: "리서치" },
  { id: "코딩", label: "코딩" },
  { id: "디자인", label: "디자인" },
  { id: "발표", label: "발표" },
  { id: "포트폴리오", label: "포트폴리오" }
];

const budgetTiers = [
  { value: "무료", label: "무료" },
  { value: "학생할인", label: "학생 할인" },
  { value: "유료가능", label: "유료 가능" }
];

export default function OnboardingForm() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    major: "",
    grade: "",
    goals: [] as string[],
    budgetTier: ""
  });

  const handleGoalToggle = (goalId: string) => {
    setFormData(prev => ({
      ...prev,
      goals: prev.goals.includes(goalId)
        ? prev.goals.filter(g => g !== goalId)
        : [...prev.goals, goalId]
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.goals.length === 0) {
      toast({
        title: "목표를 선택해주세요",
        description: "최소 하나 이상의 목표를 선택해야 합니다.",
        variant: "destructive"
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await apiRequest("/api/users", {
        method: "POST",
        body: JSON.stringify({
          ...formData,
          grade: parseInt(formData.grade),
          goals: formData.goals.join(", ")
        }),
      });

      if (response.success && response.user) {
        toast({
          title: "등록이 완료되었습니다",
          description: "맞춤 AI 툴 추천 결과를 확인해보세요."
        });
        setLocation(`/recommend/${response.user.id}`);
      }
    } catch (error: any) {
      toast({
        title: "등록 실패",
        description: error.message || "입력값을 다시 확인해주세요.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl">시작하기</CardTitle>
          <CardDescription className="text-base">
            몇 가지 질문으로 당신에게 딱 맞는 AI 툴을 찾아드릴게요
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="student@university.ac.kr"
                required
                data-testid="input-email"
              />
            </div>
            
            <div>
              <Label htmlFor="major">전공</Label>
              <Select
                value={formData.major}
                onValueChange={(value) => setFormData({...formData, major: value})}
                required
              >
                <SelectTrigger data-testid="select-major">
                  <SelectValue placeholder="전공을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  {majors.map((major) => (
                    <SelectItem key={major} value={major}>
                      {major}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label htmlFor="grade">학년</Label>
              <Select
                value={formData.grade}
                onValueChange={(value) => setFormData({...formData, grade: value})}
                required
              >
                <SelectTrigger data-testid="select-grade">
                  <SelectValue placeholder="학년을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1학년</SelectItem>
                  <SelectItem value="2">2학년</SelectItem>
                  <SelectItem value="3">3학년</SelectItem>
                  <SelectItem value="4">4학년</SelectItem>
                  <SelectItem value="5">대학원</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>목표 (복수 선택 가능)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                {goals.map((goal) => (
                  <div key={goal.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={goal.id}
                      checked={formData.goals.includes(goal.id)}
                      onCheckedChange={() => handleGoalToggle(goal.id)}
                      data-testid={`checkbox-goal-${goal.id}`}
                    />
                    <Label htmlFor={goal.id} className="cursor-pointer">
                      {goal.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <Label>예산</Label>
              <RadioGroup
                value={formData.budgetTier}
                onValueChange={(value) => setFormData({...formData, budgetTier: value})}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2"
                required
              >
                {budgetTiers.map((budget) => (
                  <div key={budget.value} className="flex items-center space-x-2">
                    <RadioGroupItem 
                      value={budget.value} 
                      id={budget.value} 
                      data-testid={`radio-budget-${budget.value}`} 
                    />
                    <Label htmlFor={budget.value} className="cursor-pointer">
                      {budget.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <Button 
              type="submit" 
              className="w-full" 
              size="lg" 
              disabled={isSubmitting}
              data-testid="button-submit-onboarding"
            >
              {isSubmitting ? "처리 중..." : "추천 받기"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
