"use client";

import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "TradeCrow",
    description: "A campus marketplace platform for students to buy, sell and trade items. With integrated real-time data visualization and portfolio management",
    technologies: ["React", "Redux", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/DvCud/tradecrow-campus-connect",
    demo: "https://tradecrow-campus-connect.vercel.app/"
  },
  {
    title: "School Management Web App",
    description: "Comprehensive school management system for administrators, teachers, and students",
    technologies: ["Spring Boot", "React", "MySQL", "JWT", "Bootstrap"],
    github: "https://github.com/DvCud/Sample-Web-Application",
    demo: "https://school-management-demo.vercel.app"
  },
  {
    title: "Spring Boot REST API",
    description: "Scalable RESTful API with comprehensive documentation and authentication",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "Swagger", "Docker"],
    github: "https://github.com/DvCud/SpringAPI",
    demo: "https://springapi-jcnn.onrender.com/"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center text-white mb-12"
        >
          Projects
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10,
                boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)"
              }}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-all duration-300"
            >
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-gray-300 mb-4">{project.description}</p>
                
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-gray-400 mb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span 
                        key={i}
                        className="bg-gray-700 text-indigo-300 text-xs px-2 py-1 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <Link 
                    href={project.github} 
                    target="_blank"
                    className="flex items-center text-gray-300 hover:text-white transition-colors"
                  >
                    <Github size={18} className="mr-1" />
                    <span>Code</span>
                  </Link>
                  
                  {project.demo && (
                    <Link 
                      href={project.demo} 
                      target="_blank"
                      className="flex items-center text-indigo-400 hover:text-indigo-300 transition-colors"
                    >
                      <ExternalLink size={18} className="mr-1" />
                      <span>Live Demo</span>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}