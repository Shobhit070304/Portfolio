import { Mail, Phone, MapPin, Copy, Check, Github, Linkedin, ArrowUpRight } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("sharmashobhit1000@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="animate-fade-in text-center py-6 border-t border-border/60" style={{ animationDelay: "0.45s" }}>
      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium mb-3">
        <Mail className="w-3 h-3" />
        <span>Get in Touch</span>
      </div>

      <h2 className="text-2xl font-heading font-medium mb-2 text-foreground">
        Let's Build Something Together
      </h2>

      <p className="text-xs text-muted-foreground max-w-md mx-auto mb-5 leading-relaxed">
        Whether you're looking to discuss backend architectures, distributed systems, or software engineering roles — my inbox is always open.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-border bg-card/80 text-xs font-medium text-foreground hover:bg-accent hover:border-foreground/30 transition-all cursor-pointer shadow-2xs"
        >
          <Mail className="w-3.5 h-3.5 text-muted-foreground" />
          <span>sharmashobhit1000@gmail.com</span>
          {copied ? (
            <span className="inline-flex items-center text-emerald-500 text-[11px] gap-0.5 ml-1">
              <Check className="w-3 h-3" /> Copied!
            </span>
          ) : (
            <Copy className="w-3 h-3 text-muted-foreground opacity-60 ml-0.5" />
          )}
        </button>

        <a
          href="tel:+917428116302"
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-border bg-card/80 text-xs font-medium text-foreground hover:bg-accent hover:border-foreground/30 transition-all cursor-pointer shadow-2xs"
        >
          <Phone className="w-3.5 h-3.5 text-muted-foreground" />
          <span>+91 7428116302</span>
        </a>
      </div>

      <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
        <a
          href="https://github.com/Shobhit070304"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
        >
          <Github className="w-3.5 h-3.5" />
          <span>GitHub</span>
          <ArrowUpRight className="w-3 h-3 opacity-60" />
        </a>
        <span>•</span>
        <a
          href="https://www.linkedin.com/in/shobhit-sharma-17bb4223a/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
        >
          <Linkedin className="w-3.5 h-3.5" />
          <span>LinkedIn</span>
          <ArrowUpRight className="w-3 h-3 opacity-60" />
        </a>
        <span>•</span>
        <span className="inline-flex items-center gap-1">
          <MapPin className="w-3 h-3 opacity-70" />
          <span>Delhi NCR, India</span>
        </span>
      </div>
    </section>
  );
};

export default ContactSection;
