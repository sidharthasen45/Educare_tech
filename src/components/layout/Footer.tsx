import { Link } from "react-router";
import { Laptop, Cpu } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full bg-[#020617] pt-12 pb-24 relative border-t border-border mt-20">
      <div className="container mx-auto px-4 md:px-6 grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-3 group w-fit">
            <div className="relative flex items-center justify-center w-12 h-12 bg-primary/10 rounded-xl border border-primary/20 group-hover:bg-primary/20 transition-colors">
              <div className="absolute inset-0 bg-primary/20 blur-md rounded-xl group-hover:bg-primary/30 transition-all"></div>
              <Laptop className="w-6 h-6 text-primary relative z-10" />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center shadow-lg">
                <Cpu className="w-3 h-3" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black tracking-tighter text-foreground leading-none uppercase">
                EDU<span className="text-primary">CARE</span>
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold leading-none mt-1.5">Tech Institute</span>
            </div>
          </Link>
          <p className="text-sm text-muted-foreground w-3/4">
            Building careers through modern computer skills and practical training.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-foreground uppercase tracking-wider text-sm">Quick Links</h3>
          <nav className="flex flex-col gap-2">
            <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Home</Link>
            <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">About Us</Link>
            <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            <Link to="/student-search" className="text-sm text-muted-foreground hover:text-primary transition-colors">Student Verification</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-foreground uppercase tracking-wider text-sm">Top Courses</h3>
          <nav className="flex flex-col gap-2">
            <Link to="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">DCA</Link>
            <Link to="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">ADCA</Link>
            <Link to="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Tally Prime</Link>
            <Link to="/courses" className="text-sm text-muted-foreground hover:text-primary transition-colors">Web Development</Link>
          </nav>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="font-semibold text-foreground uppercase tracking-wider text-sm">Contact Us</h3>
          <address className="flex flex-col gap-2 not-italic text-sm text-muted-foreground">
            <p>123 Tech Avenue, City Center</p>
            <p className="mt-2">Phone: <a href="tel:+918983400783" className="hover:text-primary transition-colors">+91 8983400783</a></p>
            <p>Email: <a href="mailto:info@educare.com" className="hover:text-primary transition-colors">info@educare.com</a></p>
          </address>
        </div>
      </div>
      
      {/* Bottom Info Strip */}
      <div className="absolute bottom-0 left-0 w-full bg-card border-t border-border px-4 md:px-12 py-3 flex flex-col md:flex-row justify-between text-[10px] text-muted-foreground uppercase tracking-widest text-center gap-2">
        <div>📍 Main Center: Opp. Railway Station, City Hub</div>
        <div className="flex justify-center gap-6">
          <span>Admission Open 2024-25</span>
          <span className="text-primary font-bold">Call: 8983400783</span>
        </div>
      </div>
    </footer>
  );
}
