import type { Express } from "express";
import { createServer, type Server } from "http";
import { analyzeCopy, type AnalysisInput } from "./openai";
import { storage } from "./storage";
import { insertBlogSchema } from "@shared/schema";
import { z } from "zod";

const analyzeSchema = z.object({
  copy: z.string().min(1, "Copy is required"),
  platform: z.enum(["facebook", "instagram", "tiktok"]),
  productType: z.enum(["ecommerce", "saas", "local-service", "info-product", "b2b-service", "physical-location", "other"]),
  targetAudience: z.string().min(1, "Target audience description is required"),
  audienceType: z.enum(["cold", "warm", "retargeting"]),
});

const contactSchema = z.object({
  email: z.string().email("Invalid email address"),
  message: z.string().min(1, "Message is required"),
});

const contactMessages: { email: string; message: string; createdAt: Date }[] = [];

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Blog routes
  app.get('/api/blogs', async (req: any, res) => {
    try {
      const publishedOnly = req.query.published === 'true';
      const blogs = await storage.getBlogs(publishedOnly);
      res.json(blogs);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      res.status(500).json({ message: "Failed to fetch blogs" });
    }
  });

  app.get('/api/blogs/:id', async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid blog ID" });
      }
      const blog = await storage.getBlogById(id);
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }
      res.json(blog);
    } catch (error) {
      console.error("Error fetching blog:", error);
      res.status(500).json({ message: "Failed to fetch blog" });
    }
  });

  app.get('/api/blogs/slug/:slug', async (req: any, res) => {
    try {
      const blog = await storage.getBlogBySlug(req.params.slug);
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }
      res.json(blog);
    } catch (error) {
      console.error("Error fetching blog:", error);
      res.status(500).json({ message: "Failed to fetch blog" });
    }
  });

  app.post('/api/blogs', async (req: any, res) => {
    try {
      const validation = insertBlogSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          message: "Invalid request",
          errors: validation.error.flatten().fieldErrors 
        });
      }
      const blog = await storage.createBlog(validation.data);
      res.status(201).json(blog);
    } catch (error: any) {
      console.error("Error creating blog:", error);
      if (error.code === '23505') {
        return res.status(400).json({ message: "A blog with this slug already exists" });
      }
      res.status(500).json({ message: "Failed to create blog" });
    }
  });

  app.patch('/api/blogs/:id', async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid blog ID" });
      }
      const updateSchema = insertBlogSchema.partial();
      const validation = updateSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          message: "Invalid request",
          errors: validation.error.flatten().fieldErrors 
        });
      }
      const blog = await storage.updateBlog(id, validation.data);
      if (!blog) {
        return res.status(404).json({ message: "Blog not found" });
      }
      res.json(blog);
    } catch (error: any) {
      console.error("Error updating blog:", error);
      if (error.code === '23505') {
        return res.status(400).json({ message: "A blog with this slug already exists" });
      }
      res.status(500).json({ message: "Failed to update blog" });
    }
  });

  app.delete('/api/blogs/:id', async (req: any, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid blog ID" });
      }
      const deleted = await storage.deleteBlog(id);
      if (!deleted) {
        return res.status(404).json({ message: "Blog not found" });
      }
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting blog:", error);
      res.status(500).json({ message: "Failed to delete blog" });
    }
  });

  // Contact form route
  app.post('/api/contact', async (req: any, res) => {
    try {
      const validation = contactSchema.safeParse(req.body);
      
      if (!validation.success) {
        return res.status(400).json({ 
          message: "Invalid request",
          errors: validation.error.flatten().fieldErrors 
        });
      }

      contactMessages.push({
        ...validation.data,
        createdAt: new Date(),
      });

      console.log("New contact message:", validation.data);
      
      res.json({ success: true, message: "Message received" });
    } catch (error) {
      console.error("Error saving contact message:", error);
      res.status(500).json({ 
        message: "Failed to send message" 
      });
    }
  });

  // Copy analysis route
  app.post('/api/analyze', async (req: any, res) => {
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
