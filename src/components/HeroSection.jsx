import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { FileText, Mail, Phone, ExternalLink, Check, Copy } from "lucide-react";
import { useState } from "react";
import Resume from "../assets/Resume_Shobhit.pdf";
import Profile from "../assets/profile.jpg";

const HeroSection = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sharmashobhit1000@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section className="flex flex-col-reverse md:flex-row items-start justify-between gap-6 animate-fade-in pt-2">
      <div className="flex-1">
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-medium mb-3 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" />
          <span>Available for Software Engineer Roles</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-heading font-medium tracking-tight mb-3 text-foreground">
          Hi, I'm Shobhit
        </h1>


        {/* Contact links */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground mb-4">
          <a
            href="tel:+917428116302"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5" />
            +91 7428116302
          </a>
          <span className="text-border">•</span>
          <button
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors cursor-pointer"
            title="Click to copy email"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>sharmashobhit1000@gmail.com</span>
            {copiedEmail ? (
              <Check className="w-3 h-3 text-emerald-500 ml-0.5" />
            ) : (
              <Copy className="w-3 h-3 opacity-60 ml-0.5" />
            )}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            asChild
            className="gap-1.5 h-8 text-xs cursor-pointer shadow-sm hover:shadow transition-all"
          >
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
              <ExternalLink className="w-3 h-3 opacity-70 ml-0.5" />
            </a>
          </Button>

          <Button
            size="sm"
            variant="outline"
            asChild
            className="gap-1.5 h-8 text-xs cursor-pointer"
          >
            <a href="mailto:sharmashobhit1000@gmail.com" className="cursor-pointer">
              <Mail className="w-3.5 h-3.5" />
              <span>Get in Touch</span>
            </a>
          </Button>
        </div>
      </div>

      <Avatar className="w-24 h-24 md:w-32 md:h-32 border border-border/80 shadow-md ring-2 ring-border/30">
        <AvatarImage src={Profile} alt="Shobhit Sharma" className="object-cover" />
        <AvatarFallback className="text-lg font-heading">SS</AvatarFallback>
      </Avatar>
    </section>
  );
};

export default HeroSection;
