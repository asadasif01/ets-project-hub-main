import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Tag } from "lucide-react";
import { blogPosts } from "@/data/mock-data";

const BlogDetail = () => {
  const { slug } = useParams();
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-accent hover:underline">Back to Blog</Link>
        </div>
      </div>
    );
  }

  const related = blogPosts.filter((p) => p.id !== slug).slice(0, 2);

  return (
    <>
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container-wide px-4 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/blog" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Blog
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="flex items-center gap-1 text-primary-foreground/70 text-sm"><Tag className="w-4 h-4" /> {post.category}</span>
              <span className="flex items-center gap-1 text-primary-foreground/70 text-sm"><Calendar className="w-4 h-4" /> {post.date}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary-foreground">{post.title}</h1>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-12">
            <article className="lg:col-span-2 prose prose-lg max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed font-medium">{post.excerpt}</p>
              <p className="text-muted-foreground leading-relaxed mt-6">{post.content}</p>
            </article>
            <aside>
              <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">Related Posts</h3>
                <div className="space-y-4">
                  {related.map((r) => (
                    <Link key={r.id} to={`/blog/${r.id}`} className="group flex gap-4">
                      <img src={r.image} alt={r.title} className="w-16 h-16 rounded-lg object-cover shrink-0" loading="lazy" />
                      <div>
                        <p className="font-medium text-sm text-foreground group-hover:text-accent transition-colors">{r.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{r.date}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogDetail;
