'use client';
import {motion} from 'framer-motion';
import { Brain, Database, Code, Bot } from 'lucide-react';


const  ServicesPage=()=> {
  return (
     <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="bg-white py-30 px-4 sm:px-6 lg:px-8">
      <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">Our Services</h2>

      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        <a href="#data-analytics" className="group border p-6 rounded-2xl hover:shadow-xl transition">
          <div className="text-blue-600 mb-4">
            <Database className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Data Analytics</h3>
          <p className="text-gray-600 text-sm">Visualize insights from complex data.</p>
          <p className="text-blue-600 mt-2 text-sm">Learn more →</p>
        </a>
        <a href="#ml-models" className="group border p-6 rounded-2xl hover:shadow-xl transition">
          <div className="text-blue-600 mb-4">
            <Brain className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">ML Models</h3>
          <p className="text-gray-600 text-sm">Deploy machine learning solutions.</p>
          <p className="text-blue-600 mt-2 text-sm">Learn more →</p>
        </a>
        <a href="#web-dev" className="group border p-6 rounded-2xl hover:shadow-xl transition">
          <div className="text-blue-600 mb-4">
            <Code className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Web Development</h3>
          <p className="text-gray-600 text-sm">Modern, responsive websites and apps.</p>
          <p className="text-blue-600 mt-2 text-sm">Learn more →</p>
        </a>
        <a href="#ai-bots" className="group border p-6 rounded-2xl hover:shadow-xl transition">
          <div className="text-blue-600 mb-4">
            <Bot className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">AI Automations</h3>
          <p className="text-gray-600 text-sm">Automate workflows with AI agents.</p>
          <p className="text-blue-600 mt-2 text-sm">Learn more →</p>
        </a>
      </div>

      {/* Detailed Descriptions */}
      <div className="mt-20 space-y-12 max-w-5xl mx-auto">
        <div id="data-analytics" className="border rounded-2xl p-8  h-screen  shadow-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Data Analytics</h3>
          <p className="text-gray-700 leading-relaxed">
            Unlock the full potential of your data. We help businesses analyze, clean, and visualize their datasets to discover actionable insights. From dashboard design to advanced analytics, our solutions support data-driven decision-making across all industries.
          </p>
        </div>

        <div id="ml-models" className="border rounded-2xl p-8  h-screen shadow-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Machine Learning Models</h3>
          <p className="text-gray-700 leading-relaxed">
            Build smart systems that learn. We develop predictive models, recommendation engines, and classification systems tailored to your business. Our ML services include model training, validation, deployment, and ongoing optimization.
          </p>
        </div>

        <div id="web-dev" className="border rounded-2xl p-8 h-screen shadow-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Web & App Development</h3>
          <p className="text-gray-700 leading-relaxed">
            We create modern web and mobile experiences using technologies like React, Next.js, and Tailwind CSS. From landing pages to complex portals, we build scalable, fast, and user-centric digital products tailored to your vision.
          </p>
        </div>

        <div id="ai-bots" className="border rounded-2xl p-8 h-screen   shadow-md">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">AI Automation & Agents</h3>
          <p className="text-gray-700 leading-relaxed">
            Enhance your efficiency with AI agents and automated workflows. We design and deploy smart chatbots, task schedulers, and robotic process automation tools that save time, reduce cost, and scale effortlessly.
          </p>
        </div>
      </div>
    </div>
    </motion.div>
    
    
  );
}
export default ServicesPage;