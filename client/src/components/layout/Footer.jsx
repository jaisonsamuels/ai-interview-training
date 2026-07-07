import { Sparkles } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border py-8">
    <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-text/50 sm:flex-row">
      <div className="flex items-center gap-2 font-heading font-semibold text-text/80">
        <Sparkles size={16} className="text-secondary" />
        InterviewIQ
      </div>
      <p>© {new Date().getFullYear()} InterviewIQ. Practice smarter, interview better.</p>
    </div>
  </footer>
);

export default Footer;
