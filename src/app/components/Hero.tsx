"use client";

import { useRef } from "react";
import { TypeAnimation } from "react-type-animation";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Torus } from "@react-three/drei";
import { Github, Linkedin } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* 3D Background Element */}
      <div className="absolute inset-0 z-0 opacity-50">
        <Canvas>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Torus args={[3, 1, 16, 100]}>
            <meshStandardMaterial color="#4F46E5" wireframe />
          </Torus>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1} />
        </Canvas>
      </div>

      {/* Content */}
      <div className="z-10 text-center px-4 sm:px-6 lg:px-8">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
          Hi, I&apos;m Dev Vyas
        </h1>
        <div className="text-xl md:text-2xl text-indigo-400 font-medium mb-8 h-8">
          <TypeAnimation
            sequence={[
              "Full Stack Developer",
              1000,
              "JavaScript Enthusiast",
              1000,
              "Java Enthusiast",
              1000,
              "React.js Enthusiast",
              1000,
              "Problem Solver",
              1000,
              "Mern Enthusiast",
              1000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </div>
        
        {/* Social Links */}
        <div className="flex justify-center space-x-4 mb-8">
          <Link 
            href="https://github.com/DvCud" 
            target="_blank"
            className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full transition-colors duration-300"
          >
            <Github size={24} />
          </Link>
          <Link 
            href="https://www.linkedin.com/in/dev-vyas-3614b6227/" 
            target="_blank"
            className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full transition-colors duration-300"
          >
            <Linkedin size={24} />
          </Link>
        </div>
        
        {/* CTA Button */}
        <Link 
          href="#contact"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-md transition-colors duration-300"
        >
          Get In Touch
        </Link>
      </div>
    </section>
  );
}