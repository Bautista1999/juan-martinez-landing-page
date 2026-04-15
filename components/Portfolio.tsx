import React from 'react';

const Portfolio = () => {
  const projects = [
    {
      title: "Disney Emoji Blitz QA",
      description: "Comprehensive QA testing for Disney's mobile game, ensuring quality gameplay experience across multiple platforms. Led automated testing initiatives and regression testing.",
      techStack: ["QA Testing", "Automation", "Mobile Testing", "Regression Testing", "Bug Tracking"],
      category: "QA Engineering"
    },
    {
      title: "Solutio dApp",
      description: "Decentralized application built on blockchain technology for solution management. Full-stack development with smart contract integration and modern web technologies.",
      techStack: ["React", "Web3", "Solidity", "Node.js", "Blockchain", "TypeScript"],
      category: "Full-Stack Development"
    },
    {
      title: "SmileApp",
      description: "Mobile application focused on user experience and engagement. Developed with modern frameworks ensuring smooth performance and intuitive design.",
      techStack: ["React Native", "JavaScript", "Mobile Development", "UI/UX", "API Integration"],
      category: "Mobile Development"
    },
    {
      title: "E-Commerce Platform",
      description: "Full-scale e-commerce solution with payment integration, inventory management, and responsive design. Implemented comprehensive testing suite.",
      techStack: ["Next.js", "PostgreSQL", "Stripe API", "Tailwind CSS", "Cypress", "Jest"],
      category: "Full-Stack Development"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Portfolio</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A showcase of my recent projects spanning full-stack development and QA engineering
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                    {project.category}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-gray-700 uppercase tracking-wide">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-md hover:bg-gray-200 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex space-x-4">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-200">
                    View Details
                  </button>
                  <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors duration-200">
                    Live Demo
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;