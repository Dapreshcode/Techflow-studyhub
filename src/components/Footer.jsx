// src/components/Footer.jsx
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-800 mt-12 border-t">
      <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex items-center justify-between">
          <div>© {new Date().getFullYear()} TechFlow</div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-blue-600">Privacy</a>
            <a href="#" className="hover:text-blue-600">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
