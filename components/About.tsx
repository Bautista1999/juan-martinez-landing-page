import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 hover:shadow-xl transition-shadow duration-300">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                  Full-Stack Developer & QA Automation Engineer
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  I'm a versatile developer passionate about building across the entire technology stack, 
                  from mobile apps and web3 dApps to automated testing frameworks. Currently working 
                  full-time in QA automation while pursuing blockchain and mobile development projects 
                  that solve real-world problems.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Since 2020, I've specialized in JavaScript, Flutter, Svelte, and blockchain technologies. 
                  I balance my full-time QA automation role at Jam City with blockchain development, 
                  having automated testing for major mobile games and built full-stack applications 
                  including dental management systems and web3 platforms.
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Current Role</h4>
                  <p className="text-gray-600">QA Automation Engineer at Jam City</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Experience Since</h4>
                  <p className="text-gray-600">2020 - Full-stack development</p>
                </div>
                
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-2">Preferred Stack</h4>
                  <p className="text-gray-600">Next.js + Supabase + Railway</p>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Core Values</h4>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-600 text-xl">⚡</span>
                  </div>
                  <h5 className="font-medium text-gray-900">Quality First</h5>
                  <p className="text-sm text-gray-600 mt-1">Never compromise on code quality</p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-600 text-xl">🚀</span>
                  </div>
                  <h5 className="font-medium text-gray-900">Ship Fast</h5>
                  <p className="text-sm text-gray-600 mt-1">Move quickly with documented assumptions</p>
                </div>
                
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-600 text-xl">💡</span>
                  </div>
                  <h5 className="font-medium text-gray-900">Problem Solver</h5>
                  <p className="text-sm text-gray-600 mt-1">Build technology that solves real problems</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;