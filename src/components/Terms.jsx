"use client";
import React from 'react'
import { motion } from 'framer-motion';


const Terms = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16 text-gray-800">
      <h1 className="text-3xl font-bold mb-6">Terms and Conditions</h1>

      <p className="mb-4">
        By accessing or using the ReAiSol website and services, you agree to be bound by these Terms and Conditions. Please read them carefully.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">1. Use of Service</h2>
      <p className="mb-4">
        You must be at least 18 years old to use our services. You agree not to misuse the platform or access it using unauthorized methods.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">2. Intellectual Property</h2>
      <p className="mb-4">
        All content, trademarks, and data on this website are the property of ReAiSol and protected by applicable intellectual property laws.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">3. Limitation of Liability</h2>
      <p className="mb-4">
        ReAiSol is not liable for any damages arising from the use or inability to use the services, including data loss or business interruption.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">4. Changes to Terms</h2>
      <p className="mb-4">
        We reserve the right to update these Terms at any time. Continued use of the service after changes constitutes your agreement to the new terms.
      </p>

      <h2 className="text-xl font-semibold mt-8 mb-2">5. Contact Us</h2>
      <p className="mb-4">
        If you have any questions about these Terms, please contact us at support@reaisol.com.
      </p>
    </div>
  );
};

export default Terms