"use client";

import { Github, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 py-8 border-t border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Designed & Built by Dev Vyas
          </p>
          
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link 
              href="https://github.com/DvCud" 
              target="_blank"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Github size={20} />
            </Link>
            <Link 
              href="https://www.linkedin.com/in/dev-vyas-3614b6227/" 
              target="_blank"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin size={20} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}