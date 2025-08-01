"use client";
import React from 'react'
import { motion } from 'framer-motion';


const Privacy= () => {
  return (
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
                <div className="max-w-4xl mx-auto px-6 py-16 text-gray-800">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

      <p className="mb-4">
        At ReAiSol, your privacy is important to us. This policy outlines how we collect, use, and protect your personal information.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">1. Information Collection</h2>
      <p className="mb-4">
        We collect information you provide directly, such as your name, email, and company details, as well as usage data via cookies and analytics tools.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">2. Use of Information</h2>
      <p className="mb-4">
        We use your information to provide and improve our services, respond to inquiries, and send relevant updates.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">3. Data Sharing</h2>
      <p className="mb-4">
        We do not sell or share your personal data with third parties except as necessary to operate our services or as required by law.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">4. Data Security</h2>
      <p className="mb-4">
        We implement robust security measures to protect your data from unauthorized access, alteration, or disclosure.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">5. Your Rights</h2>
      <p className="mb-4">
        You have the right to access, update, or delete your personal information. Contact us to make any changes.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">6. Contact</h2>
      <p className="mb-4">
        If you have questions about this Privacy Policy, please email us at privacy@reaisol.com.
      </p>
    </div>
          
        </motion.div>
    

  );
};

export default Privacy