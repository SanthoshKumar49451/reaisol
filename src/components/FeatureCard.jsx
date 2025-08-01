"use client";
import React from 'react'
import { motion } from 'framer-motion';
const FeatureCard = ({ icon, title, description }) => (
     <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
         <div className="bg-gray-100 p-6 rounded-2xl shadow border hover:shadow-md transition">
    <div className="flex items-center gap-4 mb-3">
      {icon}
      <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    </div>
    <p className="text-gray-600">{description}</p>
  </div>
        
      </motion.div>
 
);

export default FeatureCard;