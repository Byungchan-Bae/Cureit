import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Users, MessageSquare, Wrench, Plus, Trash2, LogOut } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { User, PartnerInquiry, Tool } from "@shared/schema";

export default function AdminDashboard() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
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

  const { data: usersData } = useQuery<{ success: boolean; users: User[] }>({
    queryKey: ['/api/admin/users'],
  });

  const { data: partnersData } = useQuery<{ success: boolean; inquiries: PartnerInquiry[] }>({
    queryKey: ['/api/admin/partners'],
  });

  const { data: toolsData } = useQuery<{ success: boolean; tools: Tool[] }>({
    queryKey: ['/api/tools'],
  });

  const logoutMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("/api/admin/logout", {
        method: "POST",
      });
    },
    onSuccess: () => {
      toast({ title: "로그아웃되었습니다" });
      setLocation("/admin");
    },
  });

  const addToolMutation = useMutation({
    mutationFn: async (toolData: any) => {
      return await apiRequest("/api/admin/tools", {
        method: "POST",
        body: JSON.stringify(toolData),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tools'] });
      toast({ title: "툴이 추가되었습니다" });
      setIsAddingTool(false);
      setNewTool({ name: "", category: "", tags: "", difficulty: "1", priceType: "무료", url: "", description: "" });
    },
    onError: (error: any) => {
      toast({
        title: "툴 추가 실패",
        description: error.message || "입력값을 다시 확인해주세요.",
        variant: "destructive"
      });
    }
  });

  const deleteToolMutation = useMutation({
    mutationFn: async (toolId: string) => {
      return await apiRequest(`/api/admin/tools/${toolId}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/tools'] });
      toast({ title: "툴이 삭제되었습니다" });
    },
  });

  const handleAddTool = () => {
    const toolData = {
      ...newTool,
      tags: newTool.tags.split(",").map(t => t.trim()).filter(t => t),
      difficulty: parseInt(newTool.difficulty)
    };
    addToolMutation.mutate(toolData);
  };

  const handleDeleteTool = (id: string) => {
    if (confirm("정말 삭제하시겠습니까?")) {
      deleteToolMutation.mutate(id);
    }
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">관리자 대시보드</h1>
            <p className="text-muted-foreground">시스템 데이터를 관리하고 모니터링하세요</p>
          </div>
          <Button 
            variant="outline" 
            onClick={() => logoutMutation.mutate()}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            로그아웃
          </Button>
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
                {usersData?.users && usersData.users.length > 0 ? (
                  <div className="space-y-4">
                    {usersData.users.map((user) => (
                      <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate" data-testid={`user-row-${user.id}`}>
                        <div className="space-y-1">
                          <div className="font-medium" data-testid={`text-email-${user.id}`}>{user.email}</div>
                          <div className="text-sm text-muted-foreground">
                            {user.major} · {user.grade}학년 · {user.goals}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(user.createdAt).toLocaleDateString('ko-KR')}
                          </div>
                        </div>
                        <Badge>{user.budgetTier}</Badge>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">등록된 사용자가 없습니다.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="partners">
            <Card>
              <CardHeader>
                <CardTitle>파트너 문의</CardTitle>
              </CardHeader>
              <CardContent>
                {partnersData?.inquiries && partnersData.inquiries.length > 0 ? (
                  <div className="space-y-4">
                    {partnersData.inquiries.map((partner) => (
                      <div key={partner.id} className="p-4 border rounded-lg hover-elevate" data-testid={`partner-row-${partner.id}`}>
                        <div className="space-y-2">
                          <div className="font-medium" data-testid={`text-company-${partner.id}`}>{partner.company}</div>
                          <div className="text-sm text-muted-foreground">
                            {partner.contact} · {partner.phone} · {partner.email}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(partner.createdAt).toLocaleDateString('ko-KR')}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-muted-foreground py-8">접수된 문의가 없습니다.</p>
                )}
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
                        <Button onClick={handleAddTool} disabled={addToolMutation.isPending} data-testid="button-save-tool">
                          {addToolMutation.isPending ? "저장 중..." : "저장"}
                        </Button>
                        <Button variant="outline" onClick={() => setIsAddingTool(false)} data-testid="button-cancel-tool">취소</Button>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {toolsData?.tools && toolsData.tools.length > 0 ? (
                  toolsData.tools.map((tool) => (
                    <div key={tool.id} className="flex items-center justify-between p-4 border rounded-lg hover-elevate" data-testid={`tool-row-${tool.id}`}>
                      <div className="space-y-1 flex-1">
                        <div className="font-medium" data-testid={`text-tool-name-${tool.id}`}>{tool.name}</div>
                        <div className="text-sm text-muted-foreground">{tool.description}</div>
                        <div className="flex gap-2 mt-2">
                          <Badge variant="outline">{tool.category}</Badge>
                          <Badge>{tool.priceType}</Badge>
                        </div>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleDeleteTool(tool.id)} 
                        disabled={deleteToolMutation.isPending}
                        data-testid={`button-delete-${tool.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))
                ) : (
                  !isAddingTool && <p className="text-center text-muted-foreground py-8">등록된 AI 툴이 없습니다.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
