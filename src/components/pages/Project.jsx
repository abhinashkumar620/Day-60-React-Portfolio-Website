import React from "react";
import project1 from '../image/project1.png';
import project2 from '../image/project2.png';


const projects = [
  {
    id: 1,
    title: "Project 1",
    subtitle: "E-Commerce WebApp",
    description: "Using React, Tailwind CSS, add to cart, responsive UI gallery",
    source: "https://github.com/abhinashkumar620/Day-59-React-E-Commerce-Store-App.git",
    live: "https://day-59-react-e-commerce-store-app.vercel.app/",
    image: project1,
  },
  {
    id: 2,
    title: "Project 2",
    subtitle: "Tech-Solutions",
    description: "A Cloud services Provider AWS,Azour,CI/CD DevOps web app built with React and Tailwind CSS,",
    source: "https://github.com/abhinashkumar620/Day-56-React-Tech-Solutions-App.git",
    live: "https://day-56-react-tech-solutions-app.vercel.app/",
    image: project2,
  },
];

const Project = () => {
  return (
    <div className="min-h-screen bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center text-sky-400 mb-12">
          <span className="text-white"> My</span> Projects
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col md:flex-row bg-gray-900 border border-sky-500 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-transform duration-300 hover:scale-105"
            >
              {/* Project Image */}
              <div className="flex justify-center items-center w-full md:w-64 h-48 md:h-auto bg-slate-800 rounded-lg p-4">
                <img
                  src={project.image}
                  alt={project.title}
                  className="max-w-full max-h-full object-contain border-2 rounded"
                />
              </div>

              {/* Project Content */}
              <div className="flex flex-col justify-between p-4 sm:p-5 md:p-6 flex-1">
                <div>
                  <h3 className="text-sky-400 font-bold text-lg sm:text-xl md:text-2xl mb-1">
                    {project.title}
                  </h3>
                  <h4 className="text-gray-300 font-medium text-sm sm:text-base mb-2">
                    {project.subtitle}
                  </h4>
                  <p className="text-gray-400 text-sm sm:text-base">
                    {project.description}
                  </p>
                </div>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-2 mt-4">
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-sky-500 hover:bg-transparent hover:text-sky-500 border border-sky-500 text-white px-4 py-2 rounded-md text-sm sm:text-base transition-colors"
                  >
                    Source
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center bg-green-500 hover:bg-transparent hover:text-green-500 border border-green-500 text-white px-4 py-2 rounded-md text-sm sm:text-base transition-colors"
                  >
                    Live
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Project;
