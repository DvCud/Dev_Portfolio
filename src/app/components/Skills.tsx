"use client";

import { motion } from "framer-motion";

const skillsData = {
  Languages: ["Java", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
  Frontend: ["React.js", "Next.js", "Redux", "Tailwind CSS", "Material UI", "Bootstrap"],
  Backend: ["Spring Boot", "Node.js", "Express.js", "REST API", "GraphQL"],
  Databases: ["MySQL", "PostgreSQL", "MongoDB", "Supabase"],
  Tools: ["Git", "Docker", "AWS", "Vercel", "Figma", "Postman"]
};

export default function Skills() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="skills" className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-center text-white mb-12"
        >
          Technical Skills
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillsData).map(([category, skills]) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gray-900 rounded-lg p-6 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-indigo-400 mb-4">{category}</h3>
              <motion.ul
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="space-y-2"
              >
                {skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={item}
                    className="flex items-center"
                  >
                    <span className="h-2 w-2 bg-indigo-500 rounded-full mr-2"></span>
                    <span className="text-gray-300">{skill}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}