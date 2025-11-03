"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Get In Touch
          </h2>
          
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            I'm currently open to new opportunities and collaborations. 
            Feel free to reach out if you'd like to connect!
          </p>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 p-6 rounded-lg shadow-lg w-full md:w-auto"
            >
              <Link 
                href="mailto:dev13vyas@gmail.com"
                className="flex items-center justify-center space-x-3 text-white"
              >
                <Mail size={24} className="text-indigo-400" />
                <span className="text-lg">dev13vyas@gmail.com</span>
              </Link>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-gray-800 p-6 rounded-lg shadow-lg w-full md:w-auto"
            >
              <Link 
                href="https://www.linkedin.com/in/dev-vyas-3614b6227/"
                target="_blank"
                className="flex items-center justify-center space-x-3 text-white"
              >
                <Linkedin size={24} className="text-indigo-400" />
                <span className="text-lg">www.linkedin.com/in/dev-vyas-3614b6227</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}