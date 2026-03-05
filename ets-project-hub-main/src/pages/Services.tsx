import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/mock-data";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.05, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Services = () => {
  return (
    <>
      <section className="relative py-24 md:py-32 bg-primary">
        <div className="container-wide px-4">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Services</span>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mt-3 mb-6">What We Offer</h1>
            <p className="text-lg text-primary-foreground/70 max-w-2xl">
              Comprehensive renovation and repair solutions for every space. From AC repair to full landscaping, we handle it all.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, i) => (
              <motion.div key={service.id} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}>
                <Link
                  to={`/services/${service.id}`}
                  className="group block bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border hover:-translate-y-1"
                >
                  <div className="h-56 overflow-hidden">
                    <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display font-semibold text-xl text-foreground mb-3 group-hover:text-accent transition-colors">{service.title}</h2>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                    <span className="inline-flex items-center gap-1 text-accent text-sm font-semibold mt-4">
                      Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-accent">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-accent-foreground mb-4">Need a Custom Solution?</h2>
          <p className="text-accent-foreground/80 max-w-xl mx-auto mb-8">Contact us to discuss your unique renovation needs. We'll create a tailored plan just for you.</p>
          <Button variant="default" size="xl" asChild>
            <Link to="/contact">Contact Us <ArrowRight className="w-5 h-5" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Services;
