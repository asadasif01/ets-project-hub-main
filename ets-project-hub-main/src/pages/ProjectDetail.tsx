import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/mock-data";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
          <Button variant="accent" asChild><Link to="/projects">Back to Projects</Link></Button>
        </div>
      </div>
    );
  }

  const related = projects.filter((p) => p.id !== slug).slice(0, 3);

  return (
    <>
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container-wide px-4 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/projects" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Projects
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4">{project.title}</h1>
            <div className="flex items-center gap-6 text-primary-foreground/70">
              <span className="flex items-center gap-2"><Tag className="w-4 h-4" /> {project.category}</span>
              <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {project.completionDate}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <img src={project.image} alt={project.title} className="w-full rounded-xl shadow-xl mb-8" />
              <h2 className="text-2xl font-display font-bold text-foreground mb-4">Project Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
              <p className="text-muted-foreground leading-relaxed">
                This project showcases our commitment to quality and attention to detail. Our team worked closely with the client to understand their vision and delivered a result that exceeded expectations.
              </p>
            </div>
            <div>
              <div className="bg-card rounded-xl border border-border p-6 sticky top-24 space-y-4">
                <h3 className="font-display font-semibold text-lg text-foreground">Interested in This Project?</h3>
                <p className="text-sm text-muted-foreground">Want a similar renovation? Get in touch for a free quote.</p>
                <Button variant="accent" size="lg" className="w-full" asChild>
                  <Link to="/contact">Get a Free Quote <ArrowRight className="w-4 h-4" /></Link>
                </Button>

                <div className="pt-4 border-t border-border">
                  <h4 className="font-display font-semibold text-sm text-foreground mb-3">Related Projects</h4>
                  <div className="space-y-3">
                    {related.map((r) => (
                      <Link key={r.id} to={`/projects/${r.id}`} className="group flex gap-3">
                        <img src={r.image} alt={r.title} className="w-14 h-14 rounded-lg object-cover shrink-0" loading="lazy" />
                        <div>
                          <p className="font-medium text-sm text-foreground group-hover:text-accent transition-colors">{r.title}</p>
                          <p className="text-xs text-muted-foreground">{r.category}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetail;
