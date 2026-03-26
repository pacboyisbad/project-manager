import Link from "next/link";
import { Briefcase } from "lucide-react";

export function Navbar() {
  return (
    <nav className="w-full border-b border-neutral-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-neutral-900 font-semibold tracking-tight transition-opacity hover:opacity-80">
          <div className="w-8 h-8 rounded-lg bg-neutral-900 text-white flex items-center justify-center">
            <Briefcase size={16} />
          </div>
          Dashboard
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium text-neutral-500">
          <Link href="/" className="hover:text-neutral-900 transition-colors">Projects</Link>
        </div>
      </div>
    </nav>
  );
}
