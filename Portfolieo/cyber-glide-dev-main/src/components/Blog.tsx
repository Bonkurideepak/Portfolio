import { Card } from "@/components/ui/card";
import { Calendar, ArrowRight } from "lucide-react";

const posts = [
  {
    title: "Mastering Hibernate ORM",
    excerpt: "Deep dive into Hibernate's advanced features and best practices for optimizing database operations.",
    date: "March 15, 2024",
    readTime: "8 min read",
  },
  {
    title: "Exception Handling in Java",
    excerpt: "Comprehensive guide to handling exceptions effectively and building robust Java applications.",
    date: "March 10, 2024",
    readTime: "6 min read",
  },
  {
    title: "Collection Frameworks Explained",
    excerpt: "Understanding Java's Collection Framework and choosing the right data structure for your needs.",
    date: "March 5, 2024",
    readTime: "10 min read",
  },
];

export const Blog = () => {
  return (
    <section id="blog" className="py-20 relative">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 gradient-text">
            Latest Articles
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <Card
                key={post.title}
                className="glass-panel p-6 hover:border-secondary/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 group cursor-pointer"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="text-2xl font-bold text-foreground group-hover:text-secondary transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-4 transition-all">
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
