"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-8">
            About Me
          </h2>
          
          <div className="text-gray-300 text-lg leading-relaxed">
            <p className="mb-4">
              Highly motivated Full Stack Developer with expertise in Java, Spring Boot, and React.js. 
              Passionate about creating efficient, scalable, and user-friendly web applications.
            </p>
            <p className="mb-4">
              With a strong foundation in both frontend and backend technologies, I specialize in 
              building robust applications that deliver exceptional user experiences. My approach 
              combines technical excellence with creative problem-solving to develop innovative solutions.
            </p>
            <p>
              I'm constantly learning and adapting to new technologies, with a particular focus on 
              performance optimization and modern development practices. I thrive in collaborative 
              environments and am dedicated to writing clean, maintainable code.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}