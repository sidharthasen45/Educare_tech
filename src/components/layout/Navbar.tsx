import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Laptop, Cpu } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Courses", path: "/courses" },
  { name: "Student Search", path: "/student-search" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-[#020617]/90 backdrop-blur-md">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary/20 transition-colors">
            <div className="absolute inset-0 bg-primary/20 blur-md rounded-xl group-hover:bg-primary/30 transition-all"></div>
            <Laptop className="w-6 h-6 text-primary relative z-10" />
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg">
              <Cpu className="w-3 h-3" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter text-foreground leading-none">
              EDU<span className="text-primary">CARE</span>
            </span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold leading-none mt-1.5">Tech Institute</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex gap-8 items-center">
          <div className="flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium uppercase tracking-widest transition-colors hover:text-foreground",
                  location.pathname === link.path
                    ? "text-primary flex items-center gap-2 after:content-[''] after:w-1.5 after:h-1.5 after:bg-primary after:rounded-full after:ml-1"
                    : "text-muted-foreground"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
          <a
            href="tel:+918983400783"
            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full font-bold text-sm flex items-center gap-2 hover:bg-primary/90 transition-colors ml-4 shadow-[0_0_15px_rgba(250,204,21,0.3)] hover:shadow-[0_0_20px_rgba(250,204,21,0.5)]"
          >
            Call Now
          </a>
        </nav>

        {/* Mobile & Tablet Menu Toggle */}
        <button
          className="xl:hidden p-2 text-foreground hover:text-primary transition-colors"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile & Tablet Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="xl:hidden overflow-hidden border-b border-border bg-[#020617]"
          >
            <nav className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "px-4 py-3 rounded-lg text-sm font-bold uppercase tracking-widest transition-colors flex items-center gap-3",
                    location.pathname === link.path
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  )}
                >
                  {location.pathname === link.path && <div className="w-1.5 h-1.5 rounded-full bg-primary" />}
                  {link.name}
                </Link>
              ))}
              <a
                href="tel:+918983400783"
                className="mt-4 bg-primary text-primary-foreground px-4 py-3 rounded-lg font-bold text-sm flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
              >
                Call Now
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
