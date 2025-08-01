"use client";
import React from 'react'
import { motion } from 'framer-motion';

import { BarChart3, Heart, TrendingUp, ExternalLink } from 'lucide-react';

const OurWork = () => {
  return (
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
           <div className="bg-white min-h-screen py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Our <span className="text-blue-600">Works</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
            Explore our successful AI implementations across various industries and see how we've 
            helped businesses transform with interactive 3D cards.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Retail Analytics Platform */}
          <div className="bg-white rounded-2xl border  p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="mb-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <BarChart3 className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Retail Analytics Platform
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Advanced analytics platform for retail chains providing real-time insights, inventory 
                optimization, and customer behavior analysis.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full">
                Machine Learning
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                40% increase in sales
              </span>
            </div>

            <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2">
              <span>View Project</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          {/* Healthcare AI Assistant */}
          <div className="bg-white rounded-2xl border  p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="mb-6">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-pink-500" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Healthcare AI Assistant
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                AI-powered healthcare assistant that helps medical professionals with diagnosis support 
                and patient management.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-pink-100 text-pink-700 text-xs font-medium px-3 py-1 rounded-full">
                Natural Language Processing
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                95% accuracy rate
              </span>
            </div>

            <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2">
              <span>View Project</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          {/* Financial Forecasting System */}
          <div className="bg-white rounded-2xl border  p-6 shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Financial Forecasting System
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                Predictive analytics system for financial institutions providing market forecasting 
                and risk assessment capabilities.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="bg-teal-100 text-teal-700 text-xs font-medium px-3 py-1 rounded-full">
                Time Series Analysis
              </span>
              <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
                60% faster predictions
              </span>
            </div>

            <button className="w-full bg-gray-900 text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors duration-200 flex items-center justify-center gap-2">
              <span>View Project</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
        </motion.div>
   
  );
};

export default OurWork;
