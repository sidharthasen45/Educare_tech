import React, { useState } from "react";
import { Search, FileCheck, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function StudentSearch() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<"none" | "found" | "not_found">("none");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    // Simulate API call
    setTimeout(() => {
      setIsSearching(false);
      // Mock logic: exact match for "123456" shows success, otherwise fake a not found
      if (searchQuery === "123456") {
        setSearchResult("found");
      } else {
        setSearchResult("not_found");
      }
    }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen pt-12 pb-24 border-t border-border">
      <div className="container px-4 md:px-6 mx-auto flex-1 flex flex-col items-center justify-center">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6">
             <FileCheck className="w-12 h-12 text-primary" />
          </div>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl mb-4">Student <span className="text-primary">Verification</span></h1>
          <p className="text-muted-foreground text-lg">
            Verify student enrollment and check certificate authenticity instantly using our secure database.
          </p>
        </div>

        <div className="w-full max-w-xl mx-auto">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <Search className="absolute left-4 w-6 h-6 text-muted-foreground" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter Enrollment or Roll Number (e.g., 123456)"
              className="w-full h-16 pl-14 pr-32 rounded-2xl border-2 border-border bg-card text-foreground font-mono text-lg focus:outline-none focus:border-primary transition-colors shadow-sm"
              disabled={isSearching}
            />
            <button 
              type="submit"
              disabled={isSearching || !searchQuery.trim()}
              className="absolute right-2 top-2 bottom-2 bg-primary text-primary-foreground font-bold px-6 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center min-w-[100px]"
            >
              {isSearching ? (
                <div className="w-5 h-5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
              ) : (
                "Verify"
              )}
            </button>
          </form>

          {/* Results Area */}
          <div className="mt-8 min-h-[200px]">
            <AnimatePresence mode="wait">
              {searchResult === "none" && (
                 <motion.div 
                    key="none"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center p-8 border border-dashed border-border rounded-2xl bg-card/50 text-muted-foreground"
                 >
                   Enter a valid number above to search for records.
                 </motion.div>
              )}

              {searchResult === "not_found" && (
                 <motion.div 
                    key="not_found"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-start gap-4 p-6 bg-red-950/30 border border-red-900 rounded-2xl text-red-200"
                 >
                   <AlertCircle className="w-8 h-8 text-red-500 shrink-0" />
                   <div>
                     <h3 className="text-xl font-bold text-red-400 mb-2">Record Not Found</h3>
                     <p>We couldn't find any student details matching the number <strong>{searchQuery}</strong>. Please check the number and try again.</p>
                   </div>
                 </motion.div>
              )}

              {searchResult === "found" && (
                 <motion.div 
                    key="found"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-card border border-primary/30 rounded-2xl overflow-hidden shadow-2xl relative"
                 >
                    <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                      <FileCheck className="w-40 h-40" />
                    </div>
                    
                    <div className="bg-primary/10 border-b border-primary/20 p-6">
                      <div className="inline-flex items-center gap-2 text-primary font-bold bg-primary/10 px-3 py-1 rounded-full text-sm mb-4">
                        <CheckCircle2 size={16} /> Verified Record
                      </div>
                      <h3 className="text-2xl font-bold text-foreground">John Doe</h3>
                      <p className="text-muted-foreground font-mono">Reg. No: {searchQuery}</p>
                    </div>
                    
                    <div className="p-6 grid gap-y-4 gap-x-8 sm:grid-cols-2 relative z-10">
                       <div>
                         <p className="text-sm text-muted-foreground mb-1">Course Completed</p>
                         <p className="font-semibold text-lg">ADCA (Advance Diploma)</p>
                       </div>
                       <div>
                         <p className="text-sm text-muted-foreground mb-1">Duration</p>
                         <p className="font-semibold text-lg">12 Months (2022-2023)</p>
                       </div>
                       <div>
                         <p className="text-sm text-muted-foreground mb-1">Grade / Percentage</p>
                         <p className="font-semibold text-lg text-green-400">A+ (88.5%)</p>
                       </div>
                       <div>
                         <p className="text-sm text-muted-foreground mb-1">Certificate Status</p>
                         <p className="font-semibold text-lg text-primary">Issued</p>
                       </div>
                    </div>
                 </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

// Need to import CheckCircle2 at the top but it's not imported. Quick fix via standard lucide imports.
import { CheckCircle2 } from "lucide-react";
