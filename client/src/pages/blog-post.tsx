import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Edit2 } from "lucide-react";
import { Link } from "wouter";
import type { Blog } from "@shared/schema";

function formatDate(date: string | Date | null) {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function renderContent(content: string) {
  const paragraphs = content.split("\n\n");
  
  return paragraphs.map((paragraph, index) => {
    const trimmed = paragraph.trim();
    
    if (trimmed.startsWith("# ")) {
      return (
        <h1 key={index} className="font-display text-3xl font-bold mt-8 mb-4 first:mt-0">
          {trimmed.slice(2)}
        </h1>
      );
    }
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={index} className="font-display text-2xl font-semibold mt-8 mb-3">
          {trimmed.slice(3)}
        </h2>
      );
    }
    if (trimmed.startsWith("### ")) {
      return (
        <h3 key={index} className="font-display text-xl font-semibold mt-6 mb-2">
          {trimmed.slice(4)}
        </h3>
      );
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const items = trimmed.split("\n").filter(line => line.startsWith("- ") || line.startsWith("* "));
      return (
        <ul key={index} className="list-disc list-inside space-y-2 my-4 text-foreground/90">
          {items.map((item, i) => (
            <li key={i}>{item.slice(2)}</li>
          ))}
        </ul>
      );
    }
    if (trimmed.match(/^\d+\. /)) {
      const items = trimmed.split("\n").filter(line => line.match(/^\d+\. /));
      return (
        <ol key={index} className="list-decimal list-inside space-y-2 my-4 text-foreground/90">
          {items.map((item, i) => (
            <li key={i}>{item.replace(/^\d+\. /, "")}</li>
          ))}
        </ol>
      );
    }
    if (trimmed.startsWith("> ")) {
      return (
        <blockquote key={index} className="border-l-4 border-primary/30 pl-4 italic my-6 text-muted-foreground">
          {trimmed.slice(2)}
        </blockquote>
      );
    }
    if (trimmed.startsWith("```")) {
      const codeContent = trimmed.replace(/^```\w*\n?/, "").replace(/\n?```$/, "");
      return (
        <pre key={index} className="bg-muted rounded-lg p-4 overflow-x-auto my-4">
          <code className="text-sm font-mono">{codeContent}</code>
        </pre>
      );
    }
    if (trimmed) {
      return (
        <p key={index} className="text-foreground/90 leading-relaxed my-4">
          {trimmed}
        </p>
      );
    }
    return null;
  });
}

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const slug = params?.slug;

  const { data: blog, isLoading, error } = useQuery<Blog>({
    queryKey: ["/api/blogs/slug", slug],
    queryFn: async () => {
      const response = await fetch(`/api/blogs/slug/${slug}`);
      if (!response.ok) {
        if (response.status === 404) throw new Error("Blog post not found");
        throw new Error("Failed to fetch blog");
      }
      return response.json();
    },
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center gap-4">
            <Link href="/blog">
              <Button variant="ghost" size="icon" data-testid="button-back-blog">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="h-4 bg-muted rounded w-48 animate-pulse" />
          </div>
        </header>
        <main className="container mx-auto px-4 md:px-6 lg:px-8 py-12">
          <div className="max-w-3xl mx-auto space-y-4 animate-pulse">
            <div className="h-4 bg-muted rounded w-32" />
            <div className="h-10 bg-muted rounded w-3/4" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-full" />
            <div className="h-4 bg-muted rounded w-2/3" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen bg-background">
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center gap-4">
            <Link href="/blog">
              <Button variant="ghost" size="icon" data-testid="button-back-blog">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <span className="font-display text-xl font-semibold">Blog</span>
          </div>
        </header>
        <main className="container mx-auto px-4 md:px-6 lg:px-8 py-12">
          <div className="max-w-3xl mx-auto">
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <h2 className="font-display text-xl font-semibold mb-2">Post Not Found</h2>
                <p className="text-muted-foreground mb-6">
                  The blog post you're looking for doesn't exist or has been removed.
                </p>
                <Link href="/blog">
                  <Button data-testid="button-back-to-blog">
                    Back to Blog
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/blog">
              <Button variant="ghost" size="icon" data-testid="button-back-blog">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <span className="font-display text-xl font-semibold truncate">
              {blog.title}
            </span>
          </div>
          <Link href="/cms">
            <Button variant="ghost" size="icon" data-testid="button-edit-post">
              <Edit2 className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 lg:px-8 py-12">
        <article className="max-w-3xl mx-auto">
          {blog.coverImage && (
            <div className="aspect-video mb-8 rounded-xl overflow-hidden">
              <img 
                src={blog.coverImage} 
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
            <Calendar className="h-4 w-4" />
            <time>{formatDate(blog.createdAt)}</time>
          </div>

          <h1 className="font-display text-3xl md:text-4xl font-bold mb-6" data-testid="text-blog-title">
            {blog.title}
          </h1>

          {blog.excerpt && (
            <p className="text-lg text-muted-foreground mb-8 border-l-4 border-primary/30 pl-4">
              {blog.excerpt}
            </p>
          )}

          <div className="prose prose-lg max-w-none" data-testid="text-blog-content">
            {renderContent(blog.content)}
          </div>

          <div className="mt-12 pt-8 border-t">
            <Link href="/blog">
              <Button variant="outline" data-testid="button-back-to-blog">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Blog
              </Button>
            </Link>
          </div>
        </article>
      </main>
    </div>
  );
}
