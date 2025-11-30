import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, Settings } from "lucide-react";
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

export default function BlogList() {
  const { data: blogs = [], isLoading } = useQuery<Blog[]>({
    queryKey: ["/api/blogs", "published"],
    queryFn: async () => {
      const response = await fetch("/api/blogs?published=true");
      if (!response.ok) throw new Error("Failed to fetch blogs");
      return response.json();
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon" data-testid="button-back-home">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <h1 className="font-display text-xl font-semibold">Blog</h1>
          </div>
          <Link href="/cms">
            <Button variant="outline" size="sm" data-testid="link-manage-blog">
              <Settings className="h-4 w-4 mr-2" />
              Manage
            </Button>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Marketing Insights
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Psychology-backed strategies for writing ad copy that converts.
            </p>
          </div>

          {isLoading ? (
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-8">
                    <div className="h-4 bg-muted rounded w-1/4 mb-4" />
                    <div className="h-8 bg-muted rounded w-3/4 mb-4" />
                    <div className="h-4 bg-muted rounded w-full mb-2" />
                    <div className="h-4 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : blogs.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground mb-4" />
                <h2 className="font-display text-xl font-semibold mb-2">No posts yet</h2>
                <p className="text-muted-foreground mb-6">
                  Check back soon for marketing insights and copywriting tips.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {blogs.map((blog) => (
                <Link key={blog.id} href={`/blog/${blog.slug}`}>
                  <Card 
                    className="hover-elevate cursor-pointer transition-all"
                    data-testid={`card-blog-${blog.id}`}
                  >
                    <CardContent className="p-0">
                      <div className="flex flex-col md:flex-row">
                        {blog.coverImage && (
                          <div className="md:w-64 shrink-0">
                            <img 
                              src={blog.coverImage} 
                              alt={blog.title}
                              className="w-full h-48 md:h-full object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                            />
                          </div>
                        )}
                        <div className="p-6 md:p-8 flex-1">
                          <p className="text-sm text-muted-foreground mb-2">
                            {formatDate(blog.createdAt)}
                          </p>
                          <h2 className="font-display text-xl md:text-2xl font-semibold mb-3">
                            {blog.title}
                          </h2>
                          {blog.excerpt && (
                            <p className="text-muted-foreground line-clamp-2">
                              {blog.excerpt}
                            </p>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
