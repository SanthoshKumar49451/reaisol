"use client";

import React from 'react';
import FeatureCard from '@/components/FeatureCard';
import { Brain, Users, Zap, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
  return (
     <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="w-full min-h-screen flex flex-col justify-center items-center px-6 py-32 gap-10 bg-white md:flex-row">
      <div className="max-w-3xl flex flex-col items-start justify-between gap-5">
        <h1 className="text-3xl font-bold mb-4">
          About <span className="text-indigo-600">ReAiSol</span>
        </h1>
        <div className="space-y-6 text-gray-600 leading-relaxed font-bold max-w-md ">
          <p>
            ReAiSol is a leading AI solutions provider dedicated to transforming
            businesses through innovative technology. We combine cutting-edge
            artificial intelligence with deep industry expertise to deliver solutions
            that drive real business value.
          </p>
          <p>
            Our team of AI specialists, data scientists, and industry consultants
            work together to understand your unique challenges and develop
            customized solutions that enhance efficiency, improve decision-making,
            and create competitive advantages.
          </p>
        </div>
        <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-md shadow-lg hover:scale-95 transition mt-5">
          Learn More About Us
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-12 max-w-4xl w-full">
        <FeatureCard
          icon={<Brain size={32} className="text-blue-600" />}
          title="Strategic Focus"
          description="We understand your unique challenges and develop targeted AI solutions that deliver measurable results."
        />
        <FeatureCard
          icon={<Users size={32} className="text-blue-600" />}
          title="Expert Team"
          description="Our team combines AI specialists, data scientists, and industry consultants with deep expertise."
        />
        <FeatureCard
          icon={<Zap size={32} className="text-blue-600" />}
          title="Innovation Driven"
          description="We leverage cutting-edge technology to create innovative solutions that drive competitive advantage."
        />
        <FeatureCard
          icon={<BadgeCheck size={32} className="text-blue-600" />}
          title="Proven Results"
          description="Track record of successful implementations across various industries with measurable business impact."
        />
      </div>
    </div>
    </motion.div>
    
  );
};

export default About;
