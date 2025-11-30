import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { analyzeCopy, type AnalysisInput } from "./openai";
import { z } from "zod";

const analyzeSchema = z.object({
  copy: z.string().min(1, "Copy is required"),
  platform: z.enum(["facebook", "instagram", "tiktok"]),
  productType: z.enum(["ecommerce", "saas", "local-service", "info-product", "b2b-service", "physical-location", "other"]),
  targetAudience: z.string().min(1, "Target audience description is required"),
  campaignGoal: z.enum(["brand-awareness", "lead-generation", "direct-sales", "app-installs", "traffic", "other"]),
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Replit Auth
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Copy analysis route
  app.post('/api/analyze', isAuthenticated, async (req: any, res) => {
    try {
      const validation = analyzeSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          message: "Invalid request",
          errors: validation.error.flatten().fieldErrors 
        });
      }

      const input: AnalysisInput = validation.data;
      const result = await analyzeCopy(input);
      
      res.json(result);
    } catch (error) {
      console.error("Error analyzing copy:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to analyze copy" 
      });
    }
  });

  return httpServer;
}
