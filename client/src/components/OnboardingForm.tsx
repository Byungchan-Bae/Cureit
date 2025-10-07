import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const goals = ["논문", "리서치", "코딩", "디자인", "발표"];
const budgetTiers = [
  { value: "무료", label: "무료" },
  { value: "학생할인", label: "학생 할인" },
  { value: "유료가능", label: "유료 가능" }
];

export default function OnboardingForm() {
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    email: "",
    major: "",
    grade: "",
    goals: "",
    budgetTier: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    //todo: remove mock functionality
    const mockUserId = "mock-user-" + Date.now();
    console.log("User created:", { ...formData, id: mockUserId });
    setLocation(`/recommend/${mockUserId}`);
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
              <Input
                id="major"
                value={formData.major}
                onChange={(e) => setFormData({...formData, major: e.target.value})}
                placeholder="예: 컴퓨터공학과"
                required
                data-testid="input-major"
              />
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
                  <SelectItem value="대학원">대학원</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <Label>목표</Label>
              <RadioGroup
                value={formData.goals}
                onValueChange={(value) => setFormData({...formData, goals: value})}
                className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2"
              >
                {goals.map((goal) => (
                  <div key={goal} className="flex items-center space-x-2">
                    <RadioGroupItem value={goal} id={goal} data-testid={`radio-goal-${goal}`} />
                    <Label htmlFor={goal} className="cursor-pointer">{goal}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <div>
              <Label>예산</Label>
              <RadioGroup
                value={formData.budgetTier}
                onValueChange={(value) => setFormData({...formData, budgetTier: value})}
                className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2"
              >
                {budgetTiers.map((budget) => (
                  <div key={budget.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={budget.value} id={budget.value} data-testid={`radio-budget-${budget.value}`} />
                    <Label htmlFor={budget.value} className="cursor-pointer">{budget.label}</Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            
            <Button type="submit" className="w-full" size="lg" data-testid="button-submit-onboarding">
              추천 받기
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
