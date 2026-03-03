import { FileText } from "lucide-react";

const Navbar = () => (
  <nav className="border-b border-border bg-card px-6 py-4">
    <div className="mx-auto flex max-w-5xl items-center gap-3">
      <FileText className="h-6 w-6 text-primary" />
      <h1 className="text-xl font-semibold text-foreground">AI Resume Analyzer</h1>
    </div>
  </nav>
);

export default Navbar;
