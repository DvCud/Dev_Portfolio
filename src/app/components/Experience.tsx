"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Swasti Solutions",
    period: "June 2022 - Present",
    description: [
      "Developed and maintained web applications using Spring Boot and React.js",
      "Implemented RESTful APIs and integrated with frontend applications",
      "Collaborated with cross-functional teams to deliver high-quality software solutions",
      "Optimized application performance and improved user experience"
    ]
  },
  {
    role: "Web Developer",
    company: "National Olympiad Foundation",
    period: "Jan 2022 - May 2022",
    description: [
      "Designed and developed responsive web interfaces using HTML, CSS, and JavaScript",
      "Created and maintained database schemas and queries",
      "Implemented user authentication and authorization features",
      "Collaborated with designers to implement UI/UX improvements"
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center text-white mb-12"
        >
          Work Experience
        </motion.h2>

        <div className="relative">
          {/* Timeline line */}
          <motion.div 
            className="absolute left-0 md:left-1/2 h-full w-0.5 bg-gray-700 transform -translate-x-1/2"
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          />

          {/* Experience items */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline dot */}
                <motion.div 
                  className="absolute left-0 md:left-1/2 w-4 h-4 bg-indigo-500 rounded-full transform -translate-x-1/2"
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                />
                
                {/* Content */}
                <motion.div 
                  className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:ml-0' : 'md:pl-12 md:ml-auto'} pl-8 md:pl-0`}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-indigo-400 font-medium">{exp.company}</p>
                    <p className="text-gray-400 text-sm mb-4">{exp.period}</p>
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="text-gray-300 flex">
                          <span className="text-indigo-500 mr-2">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}