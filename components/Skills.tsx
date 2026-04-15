import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "JavaScript", level: "Expert", color: "bg-yellow-500" },
        { name: "Svelte", level: "Advanced", color: "bg-orange-500" },
        { name: "React/Next.js", level: "Advanced", color: "bg-blue-500" },
        { name: "CSS/Tailwind", level: "Advanced", color: "bg-cyan-500" }
      ]
    },
    {
      title: "Mobile Development", 
      skills: [
        { name: "Flutter", level: "Advanced", color: "bg-blue-400" },
        { name: "Dart", level: "Advanced", color: "bg-blue-600" },
        { name: "Mobile UI/UX", level: "Intermediate", color: "bg-purple-500" }
      ]
    },
    {
      title: "Blockchain & Web3",
      skills: [
        { name: "Motoko", level: "Advanced", color: "bg-indigo-500" },
        { name: "Rust", level: "Intermediate", color: "bg-red-500" },
        { name: "ICP Protocol", level: "Advanced", color: "bg-purple-600" },
        { name: "dApp Development", level: "Advanced", color: "bg-green-600" }
      ]
    },
    {
      title: "QA & Automation",
      skills: [
        { name: "QA Automation", level: "Expert", color: "bg-green-500" },
        { name: "Eggplant", level: "Expert", color: "bg-purple-400" },
        { name: "Test Frameworks", level: "Advanced", color: "bg-teal-500" },
        { name: "Mobile Testing", level: "Expert", color: "bg-pink-500" }
      ]
    }
  ];

  const getLevelWidth = (level: string) => {
    switch (level) {
      case "Expert": return "w-full";
      case "Advanced": return "w-4/5";
      case "Intermediate": return "w-3/5";
      default: return "w-2/5";
    }
  };

  return (
    <section id="skills" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Expertise across the full technology stack, from mobile and web development 
            to blockchain and automated testing
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div 
              key={categoryIndex}
              className="bg-gray-50 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-6 border-b border-gray-200 pb-3">
                {category.title}
              </h3>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="group">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-gray-800">{skill.name}</span>
                      <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                        {skill.level}
                      </span>
                    </div>
                    
                    <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className={`h-full ${skill.color} ${getLevelWidth(skill.level)} 
                                   rounded-full transition-all duration-500 ease-out 
                                   group-hover:animate-pulse`}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key Technologies Overview */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            Notable Projects & Technologies
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h4 className="font-semibold text-gray-900 mb-2">Disney Emoji Blitz</h4>
              <p className="text-gray-600 text-sm mb-3">QA Automation at Jam City</p>
              <div className="flex flex-wrap gap-1">
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">Eggplant</span>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">Mobile Testing</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h4 className="font-semibold text-gray-900 mb-2">Solutio dApp</h4>
              <p className="text-gray-600 text-sm mb-3">Web3 crowdsourcing platform</p>
              <div className="flex flex-wrap gap-1">
                <span className="bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded">Motoko</span>
                <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded">ICP</span>
              </div>
            </div>

            <div className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
              <h4 className="font-semibold text-gray-900 mb-2">SmileApp</h4>
              <p className="text-gray-600 text-sm mb-3">Dental management application</p>
              <div className="flex flex-wrap gap-1">
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">Flutter</span>
                <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded">Full-stack</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;