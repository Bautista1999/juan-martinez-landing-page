'use client';

import Link from 'next/link';

export default function Navbar() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <div className="flex-shrink-0 flex items-center">
              <button 
                onClick={() => scrollToSection('home')}
                className="text-xl font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                Juan Martinez
              </button>
            </div>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-indigo-600 transition-colors border-b-2 border-indigo-500"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-indigo-600 transition-colors border-b-2 border-transparent hover:border-indigo-300"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('skills')}
              className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-indigo-600 transition-colors border-b-2 border-transparent hover:border-indigo-300"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection('portfolio')}
              className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-indigo-600 transition-colors border-b-2 border-transparent hover:border-indigo-300"
            >
              Portfolio
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 text-sm font-medium hover:text-indigo-600 transition-colors border-b-2 border-transparent hover:border-indigo-300"
            >
              Contact
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}