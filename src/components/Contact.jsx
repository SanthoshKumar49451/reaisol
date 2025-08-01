"use client";
import React from 'react'
import { motion } from 'framer-motion';

const Contact = () => {
 return (
   <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div>
        <div>
            <div className=' m-5  h-32 bg-blue-700 flex justify-start mx-auto w-full mb-5 items-center max-w-4xl  rounded-md shadow-2xl '>
                <h1 className='text-start pl-5 font-extrabold text-white text-4xl'  >Request Consultation</h1>
            </div>
            
            <form className="max-w-3xl mx-auto p-6 bg-white shadow-xl rounded-2xl mt-5 space-y-6">
      <h2 className="text-2xl font-bold text-center">Request a Consultation</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-medium">Company Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-2 rounded-lg"
            placeholder="Your company name"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Contact Person Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-2 rounded-lg"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Email Address</label>
          <input
            type="email"
            className="w-full border border-gray-300 p-2 rounded-lg"
            placeholder="you@email.com"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Phone Number</label>
          <input
            type="text"
            className="w-full border border-gray-300 p-2 rounded-lg"
            placeholder="+91 9876543210"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium">Service Interested In</label>
          <select className="w-full border border-gray-300 p-2 rounded-lg">
            <option>Select a service</option>
            <option>Web Development</option>
            <option>App Development</option>
            <option>AI Automations</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-medium">Budget Range</label>
          <select className="w-full border border-gray-300 p-2 rounded-lg">
            <option>Select budget range</option>
            <option>₹10k - ₹50k</option>
            <option>₹50k - ₹1L</option>
            <option>₹1L -₹2L</option>
            <option>₹2L - ₹5L</option>
          </select>
        </div>
    
      </div>

      <div>
        <label className="block mb-1 font-medium">Project Description</label>
        <textarea
          className="w-full border border-gray-300 p-2 rounded-lg"
          rows={4}
          placeholder="Describe your project, challenges, and goals..."
        ></textarea>
      </div>


      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <label className="flex items-center">
          <input type="checkbox" className="mr-2" />
          Subscribe to our newsletter for AI insights
        </label>
        <label className="flex items-center">
          <input type="checkbox" className="mr-2" />
          I agree to the{" "}
          <a href="#" className="text-blue-600 underline ml-1">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="text-blue-600 underline ml-1">
            Privacy Policy
          </a>
        </label>
      </div>

      <div className="text-center">
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Request Consultation →
        </button>
      </div>
    </form>

        </div>
    </div>
    </motion.div>
    
  );
}

export default Contact
