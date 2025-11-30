import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Settings } from "lucide-react";
import { Link } from "wouter";
import type { Blog } from "@shared/schema";

function formatDate(date: string | Date | null) {
  if (!date) return "";
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function BlogSection() {
  const { data: blogs = [], isLoading } = useQuery<Blog[]>({
    queryKey: ["/api/blogs", "published"],
    queryFn: async () => {
      const response = await fetch("/api/blogs?published=true");
      if (!response.ok) throw new Error("Failed to fetch blogs");
      return response.json();
    },
  });

  if (isLoading) {
    return (
      <section className="py-16 border-t">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                  Latest Insights
                </h2>
                <p className="text-muted-foreground">
                  Psychology-backed marketing strategies and copywriting tips.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="h-4 bg-muted rounded w-1/4 mb-4" />
                    <div className="h-6 bg-muted rounded w-3/4 mb-3" />
                    <div className="h-4 bg-muted rounded w-full mb-2" />
                    <div className="h-4 bg-muted rounded w-2/3" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (blogs.length === 0) {
    return (
      <section className="py-16 border-t">
        <div className="container mx-auto px-4 md:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                  Latest Insights
                </h2>
                <p className="text-muted-foreground">
                  Psychology-backed marketing strategies and copywriting tips.
                </p>
              </div>
              <Link href="/cms">
                <Button variant="outline" size="sm" data-testid="link-manage-blog">
                  <Settings className="h-4 w-4 mr-2" />
                  Manage Blog
                </Button>
              </Link>
            </div>
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                <BookOpen className="h-10 w-10 text-muted-foreground mb-3" />
                <p className="text-muted-foreground">
                  Blog posts coming soon. Check back for marketing insights and copywriting tips.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 border-t" data-testid="section-blog">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
            <div>
              <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">
                Latest Insights
              </h2>
              <p className="text-muted-foreground">
                Psychology-backed marketing strategies and copywriting tips.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/cms">
                <Button variant="outline" size="sm" data-testid="link-manage-blog">
                  <Settings className="h-4 w-4 mr-2" />
                  Manage
                </Button>
              </Link>
              <Link href="/blog">
                <Button variant="ghost" size="sm" data-testid="link-view-all-blogs">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((blog) => (
              <Link key={blog.id} href={`/blog/${blog.slug}`}>
                <Card 
                  className="h-full hover-elevate cursor-pointer transition-all"
                  data-testid={`card-blog-${blog.id}`}
                >
                  {blog.coverImage && (
                    <div className="aspect-video overflow-hidden rounded-t-lg">
                      <img 
                        src={blog.coverImage} 
                        alt={blog.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <CardContent className="p-6">
                    <p className="text-xs text-muted-foreground mb-3">
                      {formatDate(blog.createdAt)}
                    </p>
                    <h3 className="font-display text-lg font-semibold mb-2 line-clamp-2">
                      {blog.title}
                    </h3>
                    {blog.excerpt && (
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {blog.excerpt}
                      </p>
                    )}
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
