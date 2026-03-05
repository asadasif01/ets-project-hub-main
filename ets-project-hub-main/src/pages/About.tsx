import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { stats, teamMembers } from "@/data/mock-data";
import aboutTeamImg from "@/assets/about-team.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const About = () => {
  return (
    <>
      {/* Hero */}
      <section className="relative py-24 md:py-32 bg-primary overflow-hidden">
        <div className="container-wide px-4 relative">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">About Us</span>
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mt-3 mb-6">
              Building Excellence<br />Since 2010
            </h1>
            <p className="text-lg text-primary-foreground/70 max-w-2xl">
              ETS Renovation has been transforming residential and commercial spaces with unmatched craftsmanship, integrity, and dedication to client satisfaction.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
              <img src={aboutTeamImg} alt="ETS Renovation team" className="rounded-xl shadow-2xl" loading="lazy" />
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={1}>
              <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">A Legacy of Quality</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Founded in 2010, ETS Renovation began as a small family-owned business with a simple mission: deliver renovation projects that stand the test of time. Today, we've grown into one of the region's most trusted renovation companies.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Our commitment to transparency, quality materials, and expert craftsmanship has earned us the trust of hundreds of homeowners and businesses. Every project we take on receives the same level of dedication and attention to detail.
              </p>
              <ul className="space-y-3">
                {["Fully Licensed & Insured", "Award-Winning Designs", "Sustainable Practices", "Client-First Approach"].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-accent">
        <div className="container-wide px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="text-center">
                <p className="text-3xl md:text-4xl font-display font-bold text-accent-foreground">{stat.value}+</p>
                <p className="text-sm text-accent-foreground/80 mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-background">
        <div className="container-wide">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0} className="text-center mb-16">
            <span className="text-accent font-semibold text-sm tracking-widest uppercase">Our Team</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mt-3 mb-4">Meet the Experts</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, i) => (
              <motion.div key={member.id} initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp} className="text-center bg-card rounded-xl p-8 border border-border shadow-sm">
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-display font-bold text-accent">{member.name.charAt(0)}</span>
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground">{member.name}</h3>
                <p className="text-accent text-sm font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary">
        <div className="container-wide text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">Ready to Work With Us?</h2>
          <p className="text-primary-foreground/70 max-w-xl mx-auto mb-8">Contact us today for a free consultation and let's bring your vision to life.</p>
          <Button variant="hero" size="xl" asChild>
            <Link to="/contact">Get Started <ArrowRight className="w-5 h-5" /></Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default About;
