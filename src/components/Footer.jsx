import React from 'react';
import { Github, Linkedin } from 'lucide-react';

const Footer = () => {
  
  return (
    <footer className="bg-blue-100 py-2 text-xs fixed bottom-0 left-0 right-0 ">
      <div className="max-w-6xl mx-auto px-4 ">
        <div className="flex justify-center items-center space-x-6">
          <span className="text-gray-600">
            © 2026 | Bholu Shubhankar Anokha 
          </span>
          
          <div className="flex space-x-5">
            <a
              href="https://github.com/bholushubhankaranokha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gray-900"
            >
              <Github size={20} />
            </a>
            <a
              href="https://linkedin.com/in/bholushubhankaranokha"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-blue-600"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;