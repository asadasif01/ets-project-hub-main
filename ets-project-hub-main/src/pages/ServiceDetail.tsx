import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { services } from "@/data/mock-data";

const ServiceDetail = () => {
  const { slug } = useParams();
  const service = services.find((s) => s.id === slug);

  if (!service) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Service Not Found</h1>
          <Button variant="accent" asChild>
            <Link to="/services">Back to Services</Link>
          </Button>
        </div>
      </div>
    );
  }

  const otherServices = services.filter((s) => s.id !== slug).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container-wide px-4 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Link to="/services" className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-accent text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Services
            </Link>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-4">{service.title}</h1>
            <p className="text-lg text-primary-foreground/70 max-w-2xl">{service.description}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-display font-bold text-foreground mb-6">About This Service</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Our {service.title.toLowerCase()} service covers every aspect of the renovation process. From initial design consultation to final walkthrough, our team of experienced professionals ensures exceptional quality at every stage.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We use only premium materials from trusted suppliers and employ skilled craftsmen who take pride in their work. Every project is managed with precision, ensuring timely completion and budget adherence.
              </p>

              <h3 className="text-xl font-display font-bold text-foreground mb-4">What's Included</h3>
              <ul className="space-y-3 mb-8">
                {[
                  "Free initial consultation and assessment",
                  "Custom design and planning",
                  "Premium material selection",
                  "Professional installation",
                  "Project management & coordination",
                  "Final inspection & walkthrough",
                  "Post-project warranty",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>

              <Button variant="accent" size="lg" asChild>
                <Link to="/contact">Request a Quote <ArrowRight className="w-4 h-4" /></Link>
              </Button>
            </div>

            {/* Sidebar */}
            <div>
              <div className="bg-card rounded-xl border border-border p-6 sticky top-24">
                <h3 className="font-display font-semibold text-lg text-foreground mb-4">Other Services</h3>
                <div className="space-y-4">
                  {otherServices.map((s) => (
                    <Link key={s.id} to={`/services/${s.id}`} className="group flex gap-4 items-center">
                      <img src={s.image} alt={s.title} className="w-16 h-16 rounded-lg object-cover" loading="lazy" />
                      <div>
                        <p className="font-medium text-foreground group-hover:text-accent transition-colors text-sm">{s.title}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServiceDetail;
