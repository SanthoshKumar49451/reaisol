"use client";
import React from 'react'
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Code,
  Database,
  Settings2,
  ShieldCheck,
  BrainCircuit
} from 'lucide-react';

const Services = () => {
  return (
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <section className="min-h-screen py-32 bg-gray-50  px-6">
     <div className='flex flex-col  justify-center items-center gap-10 ' >
         <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">
          Our <span className="text-indigo-600">Services</span>
        </h2>
        <p className="text-gray-600 mt-2">
          We offer a comprehensive range of AI solutions designed to meet your business needs and drive digital transformation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-6xl   mx-auto">
        {/* AI Strategy */}
        <div className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <LayoutDashboard size={28} className="text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-800">AI Strategy</h3>
          </div>
          <p className="text-gray-600 mb-3">
            Strategic guidance on implementing AI in your business.
          </p>
          <a href="#" className="text-blue-600 hover:underline font-medium text-sm">
            Learn More →
          </a>
        </div>

        {/* Custom Development */}
        <div className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <Code size={28} className="text-green-600" />
            <h3 className="text-lg font-semibold text-gray-800">Custom Development</h3>
          </div>
          <p className="text-gray-600 mb-3">
            Tailored AI solutions built for your specific needs.
          </p>
          <a href="#" className="text-blue-600 hover:underline font-medium text-sm">
            Learn More →
          </a>
        </div>

        {/* Data Engineering */}
        <div className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <Database size={28} className="text-orange-500" />
            <h3 className="text-lg font-semibold text-gray-800">Data Engineering</h3>
          </div>
          <p className="text-gray-600 mb-3">
            Robust data infrastructure and pipeline development.
          </p>
          <a href="#" className="text-blue-600 hover:underline font-medium text-sm">
            Learn More →
          </a>
        </div>

        {/* AI Integration */}
        <div className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <Settings2 size={28} className="text-purple-600" />
            <h3 className="text-lg font-semibold text-gray-800">AI Integration</h3>
          </div>
          <p className="text-gray-600 mb-3">
            Seamless integration of AI into existing systems.
          </p>
          <a href="#" className="text-blue-600 hover:underline font-medium text-sm">
            Learn More →
          </a>
        </div>

        {/* AI Security */}
        <div className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <ShieldCheck size={28} className="text-green-700" />
            <h3 className="text-lg font-semibold text-gray-800">AI Security</h3>
          </div>
          <p className="text-gray-600 mb-3">
            Ensuring secure and compliant AI deployments.
          </p>
          <a href="#" className="text-blue-600 hover:underline font-medium text-sm">
            Learn More →
          </a>
        </div>

        {/* AI Optimization */}
        <div className="bg-white shadow-md rounded-xl p-6 border hover:shadow-lg transition">
          <div className="flex items-center gap-4 mb-4">
            <BrainCircuit size={28} className="text-pink-600" />
            <h3 className="text-lg font-semibold text-gray-800">AI Optimization</h3>
          </div>
          <p className="text-gray-600 mb-3">
            Performance tuning and continuous learning solutions.
          </p>
          <a href="#" className="text-blue-600 hover:underline font-medium text-sm">
            Learn More →
          </a>
        </div>
      </div>
     </div>
    </section>
        </motion.div>
   
  );
};

export default Services;
