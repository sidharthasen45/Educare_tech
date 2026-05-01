import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, GraduationCap, Laptop, BookOpen } from "lucide-react";
import { cn } from "@/src/lib/utils";

const COURSES = [
  {
    id: "adca",
    category: "Advanced",
    name: "ADCA",
    fullName: "Advance Diploma in Computer Application",
    duration: "12 Months",
    desc: "A comprehensive course covering fundamentals, MS Office, programming, web design, and accounting. Perfect for complete professional readiness.",
    modules: [
      "Computer Fundamentals & OS",
      "MS Office (Word, Excel, PowerPoint, Access)",
      "Internet & Web Technologies",
      "Programming in C/C++",
      "Web Designing (HTML, CSS, JS)",
      "Financial Accounting (Tally Prime)"
    ]
  },
  {
    id: "dca",
    category: "Basic",
    name: "DCA",
    fullName: "Diploma in Computer Application",
    duration: "6 Months",
    desc: "Essential computer training for beginners to get comfortable with office tools and internet usage.",
    modules: [
      "Computer Fundamentals",
      "Operating Systems (Windows/Linux)",
      "MS Office Suite",
      "Internet Basics & Email",
      "Basic Hardware Trouble-shooting"
    ]
  },
  {
    id: "tally",
    category: "Accounting",
    name: "Tally Prime",
    fullName: "Tally Prime with GST",
    duration: "3 Months",
    desc: "Specialized accounting course for commerce students and professionals looking to master digital accounting.",
    modules: [
      "Basic Principles of Accounting",
      "Company Creation & Ledger Management",
      "Inventory Management",
      "GST Implementation & Filing",
      "Generating Financial Reports"
    ]
  },
  {
    id: "web",
    category: "Advanced",
    name: "Web Development",
    fullName: "Frontend Web Development",
    duration: "4 Months",
    desc: "Learn to build modern, responsive websites using the latest technologies.",
    modules: [
      "HTML5 & CSS3 Advanced Concepts",
      "JavaScript Fundamentals & ES6+",
      "Responsive Design & Bootstrap/Tailwind",
      "React.js Basics",
      "Web Hosting & Deployment"
    ]
  }
];

const CATEGORIES = ["All", "Basic", "Advanced", "Accounting"];

export default function Courses() {
  const [filter, setFilter] = useState("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredCourses = COURSES.filter(
    (c) => filter === "All" || c.category === filter
  );

  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl mb-4">Our <span className="text-primary">Computer Courses</span></h1>
          <p className="text-muted-foreground text-lg">
            Choose from our industry-aligned certified courses designed to build a strong foundation for your tech career.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                filter === cat
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredCourses.map((course, i) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={course.id}
              className="bg-card rounded-2xl border border-border overflow-hidden"
            >
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground mb-3">
                      {course.category}
                    </div>
                    <h2 className="text-2xl font-bold">{course.name}</h2>
                    <h3 className="text-sm text-muted-foreground font-medium">{course.fullName}</h3>
                  </div>
                  <div className="text-right">
                    <span className="block text-xl font-bold text-primary">{course.duration}</span>
                    <span className="text-xs text-muted-foreground uppercase tracking-wider">Duration</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 line-clamp-2">
                  {course.desc}
                </p>
                
                <div className="flex items-center gap-4">
                  <a href="tel:+918983400783" className="flex-1 text-center bg-primary text-primary-foreground px-4 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                    Call to Enroll
                  </a>
                  <button 
                    onClick={() => setExpandedId(expandedId === course.id ? null : course.id)}
                    className="flex-1 flex justify-center items-center gap-2 border border-border bg-transparent px-4 py-3 rounded-lg font-medium hover:bg-secondary transition-colors"
                  >
                    View Syllabus <ChevronDown size={18} className={cn("transition-transform duration-200", expandedId === course.id && "rotate-180")} />
                  </button>
                </div>
              </div>

              {/* Accordion Content */}
              <AnimatePresence>
                {expandedId === course.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border-t border-border bg-secondary/20"
                  >
                    <div className="p-6 md:p-8">
                      <h4 className="font-semibold mb-4 flex items-center gap-2">
                        <BookOpen size={18} className="text-primary" /> 
                        Syllabus Modules
                      </h4>
                      <ul className="space-y-3">
                        {course.modules.map((module, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold mt-0.5">
                              {idx + 1}
                            </span>
                            {module}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* FAQs */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mt-32 max-w-3xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              { q: "Is there any age limit to join the courses?", a: "No, our basic computer courses are open to anyone eager to learn, regardless of age." },
              { q: "Do you provide certificates after completion?", a: "Yes, an ISO-certified diploma or certificate is awarded upon successful completion of the course and final exam." },
              { q: "Can I pay the fees in installments?", a: "Yes, we offer flexible installment options for long-term courses like ADCA." }
            ].map((faq, i) => (
              <div key={i} className="border border-border rounded-lg p-6 bg-card">
                <h3 className="font-semibold text-lg mb-2 text-foreground">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
