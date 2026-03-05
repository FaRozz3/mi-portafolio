import { Github, Linkedin, Twitter } from "lucide-react";
import { personalInfo } from "@/lib/data";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Github,
  Linkedin,
  Twitter,
};

export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4">
        <div className="flex gap-5">
          {personalInfo.socialLinks.map((link) => {
            const Icon = iconMap[link.icon];
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
                className="text-gray-400 transition-colors hover:text-purple-light"
              >
                {Icon && <Icon size={20} />}
              </a>
            );
          })}
        </div>
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
