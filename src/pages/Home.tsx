import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, GraduationCap, Laptop, Users, Briefcase } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24 pb-32 md:pt-32 md:pb-40">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-yellow-900/20 via-background to-background"></div>
        <div className="container px-4 md:px-6 mx-auto flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-block px-3 py-1 border border-primary/30 bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] mb-6 rounded"
          >
            Empowering Tomorrow's Tech Leaders
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl max-w-4xl"
          >
            Build Your Career with <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">
              Computer Skills
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-6 max-w-[700px] text-muted-foreground md:text-xl"
          >
            Master the most in-demand technical skills with our expert-led, practical training programs designed for your success.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link
              to="/courses"
              className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
            >
              View Courses
            </Link>
            <a
              href="tel:+918983400783"
              className="inline-flex h-12 items-center justify-center rounded-md border border-border bg-transparent px-8 font-medium text-foreground shadow-sm transition-colors hover:bg-secondary"
            >
              Call Now
            </a>
          </motion.div>
        </div>
      </section>

      {/* Trust Highlights */}
      <section className="container px-4 md:px-6 mx-auto -mt-16 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: GraduationCap, title: "Expert Instructors", desc: "Learn from industry professionals" },
            { icon: Laptop, title: "Practical Training", desc: "100% hands-on practical sessions" },
            { icon: Briefcase, title: "Job Assistance", desc: "Placement support for every student" },
            { icon: CheckCircle2, title: "Certified Courses", desc: "ISO certified training institute" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-xl p-6 flex flex-col items-center text-center gap-3 shadow-lg"
            >
              <item.icon className="w-8 h-8 text-primary mb-2" />
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Popular Courses */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="py-24 container px-4 md:px-6 mx-auto"
      >
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Popular Courses</h2>
            <p className="mt-4 text-muted-foreground">Start your journey with our most enrolled programs.</p>
          </div>
          <Link to="/courses" className="hidden sm:flex items-center gap-2 text-primary hover:underline font-medium">
            All Courses <ArrowRight size={16} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { id: 1, name: "ADCA", duration: "12 Months Program", desc: "Complete mastery of office automation, accounting, and basic web design.", icon: "📊" },
            { id: 2, name: "DCA", duration: "6 Months Program", desc: "Essential computer fundamentals, MS Office, and internet navigation.", icon: "💻" },
            { id: 3, name: "Tally Prime", duration: "3 Months Program", desc: "Advanced financial accounting and taxation with latest Tally Prime.", icon: "📒" }
          ].map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-card border border-border rounded-xl hover:border-primary/50 transition-all flex flex-col"
            >
              <div className="text-primary text-3xl mb-4">{course.icon}</div>
              <h4 className="text-xl font-bold mb-1">{course.name}</h4>
              <p className="text-sm text-muted-foreground mb-4">{course.duration}</p>
              <div className="text-xs text-muted-foreground/80 italic mb-6 flex-1">{course.desc}</div>
              <div className="pt-4 border-t border-border flex justify-between items-center mt-auto">
                <Link to={`/courses`} className="text-sm font-bold uppercase tracking-wider hover:text-primary transition-colors">Details</Link>
                <a href="tel:+918983400783" className="text-sm font-bold uppercase tracking-wider text-primary hover:text-primary/80 transition-colors">Call Now</a>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-8 sm:hidden flex justify-center">
          <Link to="/courses" className="inline-flex items-center gap-2 text-primary hover:underline font-medium">
            All Courses <ArrowRight size={16} />
          </Link>
        </div>
      </motion.section>

      {/* Student Verification Strip */}
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="bg-card/40 border-y border-border py-16 relative overflow-hidden"
      >
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-black tracking-tight mb-4 flex items-center gap-3">
              <span className="w-2 h-8 bg-primary rounded-full"></span>
              Student Verification System
            </h2>
            <p className="text-muted-foreground mb-6">Employers and students can instantly verify course completion certificates and academic records using our online portal.</p>
            <Link to="/student-search" className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 font-bold text-primary-foreground shadow transition-colors hover:bg-primary/90">
              Verify Now
            </Link>
          </div>
          <div className="md:w-1/2 w-full max-w-md bg-background/50 p-8 rounded-2xl backdrop-blur-xl border border-border shadow-2xl relative overflow-hidden">
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
            <Users className="w-12 h-12 text-primary mb-4 relative z-10" />
            <h3 className="text-xl font-bold mb-2 relative z-10">Check Result Status</h3>
            <p className="text-sm text-muted-foreground relative z-10">Enter enrollment number to view detailed performance and grades.</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
