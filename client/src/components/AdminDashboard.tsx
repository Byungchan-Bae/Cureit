import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Users, MessageSquare, Wrench, Plus, Pencil, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

//todo: remove mock functionality
const mockUsers = [
  { id: "1", email: "student1@university.ac.kr", major: "컴퓨터공학과", grade: 3, goals: "코딩", budgetTier: "무료", createdAt: "2025-01-15" },
  { id: "2", email: "student2@university.ac.kr", major: "경영학과", grade: 2, goals: "발표", budgetTier: "학생할인", createdAt: "2025-01-14" }
];

//todo: remove mock functionality
const mockPartners = [
  { id: "1", company: "테크스타트", contact: "김철수", phone: "010-1234-5678", email: "contact@techstart.com", createdAt: "2025-01-15" },
  { id: "2", company: "이노베이션", contact: "이영희", phone: "010-9876-5432", email: "info@innovation.com", createdAt: "2025-01-14" }
];

//todo: remove mock functionality
const mockToolsData = [
  { id: "1", name: "ChatGPT", category: "대화형 AI", tags: ["AI", "챗봇"], difficulty: 1, priceType: "무료", url: "https://chat.openai.com", description: "대화형 AI 도구" },
  { id: "2", name: "Notion AI", category: "생산성", tags: ["노트", "협업"], difficulty: 2, priceType: "학생할인", url: "https://notion.so", description: "노트 및 협업 도구" }
];

export default function AdminDashboard() {
  const { toast } = useToast();
  const [tools, setTools] = useState(mockToolsData);
  const [isAddingTool, setIsAddingTool] = useState(false);
  const [newTool, setNewTool] = useState({
    name: "",
    category: "",
    tags: "",
    difficulty: "1",
    priceType: "무료",
    url: "",
    description: ""
  });

  const handleAddTool = () => {
    //todo: remove mock functionality
    const tool = {
      id: String(tools.length + 1),
      ...newTool,
      tags: newTool.tags.split(",").map(t => t.trim()),
      difficulty: parseInt(newTool.difficulty)
    };
    setTools([...tools, tool]);
    setNewTool({ name: "", category: "", tags: "", difficulty: "1", priceType: "무료", url: "", description: "" });
    setIsAddingTool(false);
    toast({ title: "툴이 추가되었습니다" });
  };

  const handleDeleteTool = (id: string) => {
    //todo: remove mock functionality
    setTools(tools.filter(t => t.id !== id));
    toast({ title: "툴이 삭제되었습니다" });
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">관리자 대시보드</h1>
          <p className="text-muted-foreground">시스템 데이터를 관리하고 모니터링하세요</p>
        </div>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users" className="gap-2" data-testid="tab-users">
              <Users className="w-4 h-4" />
              사용자
            </TabsTrigger>
            <TabsTrigger value="partners" className="gap-2" data-testid="tab-partners">
              <MessageSquare className="w-4 h-4" />
              파트너 문의
            </TabsTrigger>
            <TabsTrigger value="tools" className="gap-2" data-testid="tab-tools">
              <Wrench className="w-4 h-4" />
              AI 툴 관리
            </TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>사용자 리스트</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockUsers.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate" data-testid={`user-row-${user.id}`}>
                      <div className="space-y-1">
                        <div className="font-medium" data-testid={`text-email-${user.id}`}>{user.email}</div>
                        <div className="text-sm text-muted-foreground">
                          {user.major} · {user.grade}학년 · {user.goals}
                        </div>
                      </div>
                      <Badge>{user.budgetTier}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="partners">
            <Card>
              <CardHeader>
                <CardTitle>파트너 문의</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockPartners.map((partner) => (
                    <div key={partner.id} className="p-4 border rounded-lg hover-elevate" data-testid={`partner-row-${partner.id}`}>
                      <div className="space-y-2">
                        <div className="font-medium" data-testid={`text-company-${partner.id}`}>{partner.company}</div>
                        <div className="text-sm text-muted-foreground">
                          {partner.contact} · {partner.phone} · {partner.email}
                        </div>
                        <div className="text-xs text-muted-foreground">{partner.createdAt}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tools">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>AI 툴 관리</CardTitle>
                <Button onClick={() => setIsAddingTool(true)} size="sm" data-testid="button-add-tool">
                  <Plus className="w-4 h-4 mr-2" />
                  툴 추가
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                {isAddingTool && (
                  <Card className="border-primary">
                    <CardContent className="pt-6 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>툴 이름</Label>
                          <Input value={newTool.name} onChange={(e) => setNewTool({...newTool, name: e.target.value})} data-testid="input-tool-name" />
                        </div>
                        <div>
                          <Label>카테고리</Label>
                          <Input value={newTool.category} onChange={(e) => setNewTool({...newTool, category: e.target.value})} data-testid="input-tool-category" />
                        </div>
                        <div>
                          <Label>태그 (쉼표로 구분)</Label>
                          <Input value={newTool.tags} onChange={(e) => setNewTool({...newTool, tags: e.target.value})} data-testid="input-tool-tags" />
                        </div>
                        <div>
                          <Label>난이도 (1-5)</Label>
                          <Input type="number" min="1" max="5" value={newTool.difficulty} onChange={(e) => setNewTool({...newTool, difficulty: e.target.value})} data-testid="input-tool-difficulty" />
                        </div>
                        <div>
                          <Label>가격 타입</Label>
                          <Input value={newTool.priceType} onChange={(e) => setNewTool({...newTool, priceType: e.target.value})} data-testid="input-tool-price" />
                        </div>
                        <div>
                          <Label>URL</Label>
                          <Input value={newTool.url} onChange={(e) => setNewTool({...newTool, url: e.target.value})} data-testid="input-tool-url" />
                        </div>
                      </div>
                      <div>
                        <Label>설명</Label>
                        <Textarea value={newTool.description} onChange={(e) => setNewTool({...newTool, description: e.target.value})} data-testid="input-tool-description" />
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={handleAddTool} data-testid="button-save-tool">저장</Button>
                        <Button variant="outline" onClick={() => setIsAddingTool(false)} data-testid="button-cancel-tool">취소</Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {tools.map((tool) => (
                  <div key={tool.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate" data-testid={`tool-row-${tool.id}`}>
                    <div className="space-y-1 flex-1">
                      <div className="font-medium" data-testid={`text-tool-name-${tool.id}`}>{tool.name}</div>
                      <div className="text-sm text-muted-foreground">{tool.description}</div>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">{tool.category}</Badge>
                        <Badge>{tool.priceType}</Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="icon" data-testid={`button-edit-${tool.id}`}>
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteTool(tool.id)} data-testid={`button-delete-${tool.id}`}>
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
