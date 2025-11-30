import { users, blogs, type User, type UpsertUser, type Blog, type InsertBlog } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

// Interface for storage operations
// (IMPORTANT) these user operations are mandatory for Replit Auth.
export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Blog operations
  getBlogs(publishedOnly?: boolean): Promise<Blog[]>;
  getBlogById(id: number): Promise<Blog | undefined>;
  getBlogBySlug(slug: string): Promise<Blog | undefined>;
  createBlog(blog: InsertBlog): Promise<Blog>;
  updateBlog(id: number, blog: Partial<InsertBlog>): Promise<Blog | undefined>;
  deleteBlog(id: number): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Blog operations
  async getBlogs(publishedOnly = false): Promise<Blog[]> {
    if (publishedOnly) {
      return db.select().from(blogs).where(eq(blogs.published, true)).orderBy(desc(blogs.createdAt));
    }
    return db.select().from(blogs).orderBy(desc(blogs.createdAt));
  }

  async getBlogById(id: number): Promise<Blog | undefined> {
    const [blog] = await db.select().from(blogs).where(eq(blogs.id, id));
    return blog;
  }

  async getBlogBySlug(slug: string): Promise<Blog | undefined> {
    const [blog] = await db.select().from(blogs).where(eq(blogs.slug, slug));
    return blog;
  }

  async createBlog(blogData: InsertBlog): Promise<Blog> {
    const [blog] = await db.insert(blogs).values(blogData).returning();
    return blog;
  }

  async updateBlog(id: number, blogData: Partial<InsertBlog>): Promise<Blog | undefined> {
    const [blog] = await db
      .update(blogs)
      .set({ ...blogData, updatedAt: new Date() })
      .where(eq(blogs.id, id))
      .returning();
    return blog;
  }

  async deleteBlog(id: number): Promise<boolean> {
    const result = await db.delete(blogs).where(eq(blogs.id, id)).returning();
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
