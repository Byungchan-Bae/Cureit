import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, insertPartnerInquirySchema, insertUsageLogSchema, insertToolSchema } from "@shared/schema";
import { z } from "zod";
import "./types";

// Admin credentials from environment
const ADMIN_USER = process.env.ADMIN_USER || "admin";
const ADMIN_PASS = process.env.ADMIN_PASS || "123456";

// Middleware to check if user is admin
function requireAdmin(req: Request, res: Response, next: Function) {
  if (req.session?.isAdmin) {
    next();
  } else {
    res.status(401).json({ error: "인증이 필요합니다." });
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // ============================================
  // User Routes
  // ============================================
  
  // Create user (onboarding)
  app.post("/api/users", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      // Check if email already exists
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ error: "이미 등록된 이메일입니다." });
      }

      const user = await storage.createUser(validatedData);
      res.json({ success: true, user });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "입력값을 다시 확인해주세요.", details: error.errors });
      } else {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "사용자 생성 중 오류가 발생했습니다." });
      }
    }
  });

  // ============================================
  // Recommendation Routes
  // ============================================
  
  // Get recommendations for user
  app.post("/api/recommend", async (req, res) => {
    try {
      const { userId } = req.body;
      
      if (!userId) {
        return res.status(400).json({ error: "사용자 ID가 필요합니다." });
      }

      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ error: "사용자를 찾을 수 없습니다." });
      }

      // Get all tools from database
      const allTools = await storage.getAllTools();
      
      if (allTools.length === 0) {
        return res.json({ 
          success: true, 
          tools: [],
          message: "현재 등록된 AI 툴이 없습니다."
        });
      }

      // Simple rule-based recommendation
      // Filter by budget tier and goals
      let recommendedTools = allTools.filter(tool => {
        // Budget filter
        if (user.budgetTier === "무료" && tool.priceType !== "무료") {
          return false;
        }
        if (user.budgetTier === "학생할인" && tool.priceType === "유료") {
          return false;
        }
        
        // Goal-based filtering (check if tool category matches user goals)
        const goals = user.goals.toLowerCase();
        const category = tool.category.toLowerCase();
        const tags = tool.tags.map(t => t.toLowerCase()).join(" ");
        
        return goals.includes(category) || tags.includes(goals);
      });

      // If no matches, just return top 5 tools that match budget
      if (recommendedTools.length === 0) {
        recommendedTools = allTools.filter(tool => {
          if (user.budgetTier === "무료") return tool.priceType === "무료";
          if (user.budgetTier === "학생할인") return tool.priceType !== "유료";
          return true;
        });
      }

      // Limit to 5 recommendations
      const finalRecommendations = recommendedTools.slice(0, 5);

      res.json({ 
        success: true, 
        tools: finalRecommendations,
        user: {
          major: user.major,
          goals: user.goals
        }
      });
    } catch (error) {
      console.error("Error getting recommendations:", error);
      res.status(500).json({ error: "추천 결과를 가져오는 중 오류가 발생했습니다." });
    }
  });

  // ============================================
  // Usage Log Routes
  // ============================================
  
  // Create usage log
  app.post("/api/usage", async (req, res) => {
    try {
      const validatedData = insertUsageLogSchema.parse(req.body);
      const log = await storage.createUsageLog(validatedData);
      res.json({ success: true, log });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "입력값을 다시 확인해주세요.", details: error.errors });
      } else {
        console.error("Error creating usage log:", error);
        res.status(500).json({ error: "로그 저장 중 오류가 발생했습니다." });
      }
    }
  });

  // ============================================
  // Partner Inquiry Routes
  // ============================================
  
  // Create partner inquiry
  app.post("/api/partner", async (req, res) => {
    try {
      const validatedData = insertPartnerInquirySchema.parse(req.body);
      const inquiry = await storage.createPartnerInquiry(validatedData);
      res.json({ success: true, inquiry, message: "문의가 접수되었습니다." });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "입력값을 다시 확인해주세요.", details: error.errors });
      } else {
        console.error("Error creating partner inquiry:", error);
        res.status(500).json({ error: "문의 접수 중 오류가 발생했습니다." });
      }
    }
  });

  // ============================================
  // Admin Routes
  // ============================================
  
  // Admin login
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      if (username === ADMIN_USER && password === ADMIN_PASS) {
        req.session!.isAdmin = true;
        res.json({ success: true, message: "로그인에 성공했습니다." });
      } else {
        res.status(401).json({ error: "아이디 또는 비밀번호가 올바르지 않습니다." });
      }
    } catch (error) {
      console.error("Error during admin login:", error);
      res.status(500).json({ error: "로그인 중 오류가 발생했습니다." });
    }
  });

  // Admin logout
  app.post("/api/admin/logout", (req, res) => {
    req.session?.destroy((err: any) => {
      if (err) {
        return res.status(500).json({ error: "로그아웃 중 오류가 발생했습니다." });
      }
      res.json({ success: true, message: "로그아웃되었습니다." });
    });
  });

  // Get all users (admin only)
  app.get("/api/admin/users", requireAdmin, async (req, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json({ success: true, users });
    } catch (error) {
      console.error("Error getting users:", error);
      res.status(500).json({ error: "사용자 목록을 가져오는 중 오류가 발생했습니다." });
    }
  });

  // Get all partner inquiries (admin only)
  app.get("/api/admin/partners", requireAdmin, async (req, res) => {
    try {
      const inquiries = await storage.getAllPartnerInquiries();
      res.json({ success: true, inquiries });
    } catch (error) {
      console.error("Error getting partner inquiries:", error);
      res.status(500).json({ error: "파트너 문의 목록을 가져오는 중 오류가 발생했습니다." });
    }
  });

  // ============================================
  // Tool Management Routes (Admin)
  // ============================================
  
  // Get all tools
  app.get("/api/tools", async (req, res) => {
    try {
      const tools = await storage.getAllTools();
      res.json({ success: true, tools });
    } catch (error) {
      console.error("Error getting tools:", error);
      res.status(500).json({ error: "툴 목록을 가져오는 중 오류가 발생했습니다." });
    }
  });

  // Create tool (admin only)
  app.post("/api/admin/tools", requireAdmin, async (req, res) => {
    try {
      const validatedData = insertToolSchema.parse(req.body);
      const tool = await storage.createTool(validatedData);
      res.json({ success: true, tool, message: "툴이 추가되었습니다." });
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "입력값을 다시 확인해주세요.", details: error.errors });
      } else {
        console.error("Error creating tool:", error);
        res.status(500).json({ error: "툴 생성 중 오류가 발생했습니다." });
      }
    }
  });

  // Update tool (admin only)
  app.patch("/api/admin/tools/:id", requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const tool = await storage.updateTool(id, req.body);
      
      if (!tool) {
        return res.status(404).json({ error: "툴을 찾을 수 없습니다." });
      }
      
      res.json({ success: true, tool, message: "툴이 수정되었습니다." });
    } catch (error) {
      console.error("Error updating tool:", error);
      res.status(500).json({ error: "툴 수정 중 오류가 발생했습니다." });
    }
  });

  // Delete tool (admin only)
  app.delete("/api/admin/tools/:id", requireAdmin, async (req, res) => {
    try {
      const { id } = req.params;
      const success = await storage.deleteTool(id);
      
      if (!success) {
        return res.status(404).json({ error: "툴을 찾을 수 없습니다." });
      }
      
      res.json({ success: true, message: "툴이 삭제되었습니다." });
    } catch (error) {
      console.error("Error deleting tool:", error);
      res.status(500).json({ error: "툴 삭제 중 오류가 발생했습니다." });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
