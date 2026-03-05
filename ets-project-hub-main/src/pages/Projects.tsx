import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "@/data/mock-data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

const Projects = () => {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <>
      <section className="relative py-24 md:py-32 bg-primary">
        <div className="container-wide px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Portfolio</span>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mt-3 mb-6">Our Projects</h1>
            <p className="text-lg text-primary-foreground/70 max-w-2xl">Explore our latest renovation projects and see the quality we deliver.</p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  active === cat
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <motion.div key={project.id} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Link
                  to={`/projects/${project.id}`}
                  className="group block rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-card border border-border hover:-translate-y-1"
                >
                  <div className="h-64 overflow-hidden relative">
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                    <span className="absolute top-4 left-4 bg-accent text-accent-foreground text-xs font-semibold px-3 py-1 rounded-full">{project.category}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display font-semibold text-lg text-foreground group-hover:text-accent transition-colors">{project.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{project.description}</p>
                    <p className="text-xs text-muted-foreground mt-3">Completed: {project.completionDate}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Projects;
