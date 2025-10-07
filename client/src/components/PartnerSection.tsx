import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Users } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function PartnerSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    company: "",
    contact: "",
    phone: "",
    email: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await apiRequest("/api/partner", {
        method: "POST",
        body: JSON.stringify(formData),
      });

      if (response.success) {
        toast({
          title: "문의가 접수되었습니다",
          description: "빠른 시일 내에 연락드리겠습니다."
        });
        setFormData({ company: "", contact: "", phone: "", email: "" });
      }
    } catch (error: any) {
      toast({
        title: "문의 접수 실패",
        description: error.message || "입력값을 다시 확인해주세요.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">파트너십</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              파트너 / 광고 문의
            </h2>
            
            <div className="space-y-4">
              <p className="text-lg leading-relaxed">
                CurAIte는 다양한 AI 기업 및 교육기관과 함께 대학생 맞춤형 AI 학습 생태계를 만들어갑니다.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                파트너 협력 및 광고 제안을 원하신다면 아래 폼을 작성해주세요.
              </p>
            </div>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>광고 신청 폼</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="company">기업명</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    required
                    data-testid="input-company"
                  />
                </div>
                
                <div>
                  <Label htmlFor="contact">담당자명</Label>
                  <Input
                    id="contact"
                    value={formData.contact}
                    onChange={(e) => setFormData({...formData, contact: e.target.value})}
                    required
                    data-testid="input-contact"
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">전화번호</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    required
                    data-testid="input-phone"
                  />
                </div>
                
                <div>
                  <Label htmlFor="email">이메일</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    required
                    data-testid="input-email"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={isSubmitting}
                  data-testid="button-submit-partner"
                >
                  {isSubmitting ? "처리 중..." : "문의하기"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
