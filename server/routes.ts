import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { analyzeAdScript, type AnalysisInput } from "./openai";
import { z } from "zod";

const analyzeSchema = z.object({
  script: z.string().min(1, "Script is required"),
  adGoal: z.enum(["awareness", "clicks", "conversions", "leads"]),
  audienceType: z.enum(["cold", "warm"]),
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

  // Ad analysis route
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
      const result = await analyzeAdScript(input);
      
      res.json(result);
    } catch (error) {
      console.error("Error analyzing ad script:", error);
      res.status(500).json({ 
        message: error instanceof Error ? error.message : "Failed to analyze ad script" 
      });
    }
  });

  return httpServer;
}
