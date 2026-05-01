import { motion } from "motion/react";
import { Target, Lightbulb, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      {/* Hero */}
      <section className="container px-4 md:px-6 mx-auto mb-20 text-center max-w-3xl">
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl mb-6">About Our <span className="text-primary">Institute</span></h1>
        <p className="text-lg text-muted-foreground leading-relaxed">
          Educare Institute was founded with a simple yet powerful goal: to bridge the digital skills gap and empower individuals with practical, career-ready computer knowledge. Since our inception, we have been dedicated to providing high-quality, accessible technical education to students and professionals alike.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="container px-4 md:px-6 mx-auto mb-24 grid md:grid-cols-2 gap-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-secondary/50 rounded-2xl p-10 border border-border"
        >
          <div className="bg-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
            <Target className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-muted-foreground leading-relaxed">
            To provide top-tier, practical computer education that equips our students with the skills necessary to excel in the modern digital workspace. We focus on real-world applications over theoretical memorization.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="bg-card rounded-2xl p-10 border border-border"
        >
          <div className="bg-primary/20 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
            <Lightbulb className="w-8 h-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
          <p className="text-muted-foreground leading-relaxed">
            To become the most trusted and results-oriented computer training institute in the region, recognized for generating highly competent professionals who contribute meaningfully to the tech industry.
          </p>
        </motion.div>
      </section>

      {/* Why Choose Us */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="container px-4 md:px-6 mx-auto mb-24"
      >
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Educare?</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            "100% Practical Training focused on real-world projects",
            "Small batch sizes for personalized attention",
            "Highly experienced and industry-certified trainers",
            "Affordable fee structure with installment options",
            "ISO Certified certificates recognized globally",
            "Dedicated placement assistance and interview prep"
          ].map((point, idx) => (
             <div key={idx} className="flex items-start gap-4 bg-background border border-border p-6 rounded-xl">
               <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
               <p className="text-foreground font-medium">{point}</p>
             </div>
          ))}
        </div>
      </motion.section>

      {/* Stats */}
      <motion.section 
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
        className="container px-4 md:px-6 mx-auto"
      >
        <div className="bg-primary rounded-3xl p-12 text-primary-foreground text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-black mb-2">5+</span>
              <span className="text-sm md:text-base font-medium opacity-80 uppercase tracking-widest">Years Exp.</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-black mb-2">3000+</span>
              <span className="text-sm md:text-base font-medium opacity-80 uppercase tracking-widest">Trained</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-black mb-2">15+</span>
              <span className="text-sm md:text-base font-medium opacity-80 uppercase tracking-widest">Courses</span>
            </div>
            <div className="flex flex-col items-center justify-center">
              <span className="text-4xl md:text-5xl font-black mb-2">95%</span>
              <span className="text-sm md:text-base font-medium opacity-80 uppercase tracking-widest">Placement</span>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
