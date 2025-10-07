import { 
  users, 
  tools, 
  usageLogs, 
  partnerInquiries,
  type User, 
  type InsertUser,
  type Tool,
  type InsertTool,
  type UsageLog,
  type InsertUsageLog,
  type PartnerInquiry,
  type InsertPartnerInquiry
} from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  getAllUsers(): Promise<User[]>;

  // Tools
  getTool(id: string): Promise<Tool | undefined>;
  getAllTools(): Promise<Tool[]>;
  createTool(tool: InsertTool): Promise<Tool>;
  updateTool(id: string, tool: Partial<InsertTool>): Promise<Tool | undefined>;
  deleteTool(id: string): Promise<boolean>;

  // Usage Logs
  createUsageLog(log: InsertUsageLog): Promise<UsageLog>;
  getUserUsageLogs(userId: string): Promise<UsageLog[]>;

  // Partner Inquiries
  createPartnerInquiry(inquiry: InsertPartnerInquiry): Promise<PartnerInquiry>;
  getAllPartnerInquiries(): Promise<PartnerInquiry[]>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  // Tools
  async getTool(id: string): Promise<Tool | undefined> {
    const [tool] = await db.select().from(tools).where(eq(tools.id, id));
    return tool || undefined;
  }

  async getAllTools(): Promise<Tool[]> {
    return await db.select().from(tools).orderBy(desc(tools.createdAt));
  }

  async createTool(insertTool: InsertTool): Promise<Tool> {
    const [tool] = await db
      .insert(tools)
      .values(insertTool)
      .returning();
    return tool;
  }

  async updateTool(id: string, updateData: Partial<InsertTool>): Promise<Tool | undefined> {
    const [tool] = await db
      .update(tools)
      .set(updateData)
      .where(eq(tools.id, id))
      .returning();
    return tool || undefined;
  }

  async deleteTool(id: string): Promise<boolean> {
    const result = await db.delete(tools).where(eq(tools.id, id));
    return result.rowCount !== null && result.rowCount > 0;
  }

  // Usage Logs
  async createUsageLog(insertLog: InsertUsageLog): Promise<UsageLog> {
    const [log] = await db
      .insert(usageLogs)
      .values(insertLog)
      .returning();
    return log;
  }

  async getUserUsageLogs(userId: string): Promise<UsageLog[]> {
    return await db.select().from(usageLogs).where(eq(usageLogs.userId, userId)).orderBy(desc(usageLogs.createdAt));
  }

  // Partner Inquiries
  async createPartnerInquiry(insertInquiry: InsertPartnerInquiry): Promise<PartnerInquiry> {
    const [inquiry] = await db
      .insert(partnerInquiries)
      .values(insertInquiry)
      .returning();
    return inquiry;
  }

  async getAllPartnerInquiries(): Promise<PartnerInquiry[]> {
    return await db.select().from(partnerInquiries).orderBy(desc(partnerInquiries.createdAt));
  }
}

export const storage = new DatabaseStorage();
