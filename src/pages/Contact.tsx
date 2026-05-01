import { motion } from "motion/react";
import { MapPin, Phone, Mail, Send } from "lucide-react";

export default function Contact() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col min-h-screen pt-12 pb-24"
    >
      <div className="container px-4 md:px-6 mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl mb-4">Get in <span className="text-primary">Touch</span></h1>
          <p className="text-muted-foreground text-lg">
            Have questions about our courses or need career guidance? Reach out to us today.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
          {/* Contact Details */}
          <div className="flex flex-col gap-8">
            <div className="bg-card border border-border p-8 rounded-2xl">
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Phone / WhatsApp</h3>
                    <p className="text-muted-foreground mt-1">Mon-Sat from 8am to 8pm.</p>
                    <a href="tel:+918983400783" className="block text-primary font-medium hover:underline mt-1 text-lg">+91 8983400783</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Email us</h3>
                    <p className="text-muted-foreground mt-1">Our friendly team is here to help.</p>
                    <a href="mailto:info@educare.com" className="block text-primary font-medium hover:underline mt-1 text-lg">info@educare.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="text-primary w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Our Institute</h3>
                    <p className="text-muted-foreground mt-1">Visit us for a free counseling session.</p>
                    <address className="not-italic mt-1 text-foreground font-medium">
                      123 Tech Avenue, City Center, Main Road<br />
                      Landmark Building, 40001
                    </address>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Contact Strip */}
            <div className="grid grid-cols-2 gap-4">
               <a
                href="tel:+918983400783"
                className="flex items-center justify-center gap-2 h-16 rounded-xl bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/80 transition-colors"
                >
                  <Phone size={20} /> Call Now
                </a>
                <a
                href="https://wa.me/918983400783"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 h-16 rounded-xl bg-[#25D366] text-white font-semibold hover:bg-[#25D366]/90 transition-colors"
                >
                  WhatsApp
                </a>
            </div>
          </div>

          {/* Form */}
          <div className="bg-card border border-border p-8 rounded-2xl shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Send an Inquiry</h2>
            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="first-name" className="text-sm font-medium">First name</label>
                  <input id="first-name" placeholder="John" className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="last-name" className="text-sm font-medium">Last name</label>
                  <input id="last-name" placeholder="Doe" className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium">Phone Number</label>
                <input id="phone" type="tel" placeholder="+91 xxxxx xxxxx" className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" />
              </div>
              <div className="space-y-2">
                <label htmlFor="course" className="text-sm font-medium">Interested Course</label>
                <select id="course" className="flex h-12 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="" disabled selected>Select a course</option>
                  <option value="adca">ADCA</option>
                  <option value="dca">DCA</option>
                  <option value="tally">Tally Prime</option>
                  <option value="web">Web Development</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Message (Optional)</label>
                <textarea id="message" placeholder="Tell us what you're looking for..." className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"></textarea>
              </div>
              <button className="w-full inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 gap-2 mt-4 text-base">
                Send Inquiry <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
