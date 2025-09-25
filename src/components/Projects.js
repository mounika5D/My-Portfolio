import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function Projects() {
  const projectList = [
    {
      title: "Automatic Question Paper Generator",
      technologies: ["HTML", "Bootstrap", "JavaScript", "PHP", "MySQL"],
      shortDescription:
        "A web-based tool that generates balanced and unique question papers from a structured database, saving time for educators.",
      github: "https://github.com/mounika5D/Automatic-Question-Paper-Generator",
      live: "#",
    },
    {
      title: "Medical Diagnosis Prediction System",
      technologies: ["Django", "Machine Learning", "Python", "Scikit-learn"],
      shortDescription:
      "Developed a web-based health diagnosis platform using Django and machine learning models to predict diseases like heart, liver, kidney disease, and Parkinson’s.",
      github: "https://github.com/mounika5D/Disease-Prediction",
      live: "#",
    },
    {
      title: "Portfolio Website",
      technologies: ["React", "Tailwind CSS", "JavaScript"],
      shortDescription:
        "A modern and responsive portfolio website showcasing projects, skills, and contact details with smooth navigation.",
      github: "https://github.com/mounika5D/My-Portfolio",
      live: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-black text-white py-20 px-8 md:px-24"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold uppercase">
          My <span className="text-blue-400">Projects</span>
        </h2>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-2 rounded-full"></div>
        
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projectList.map((project, index) => (
          <div
            key={index}
            className="p-6 bg-black/30 border border-blue-500 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300 flex flex-col justify-between"
          >
            {/* Title */}
            <h3 className="text-2xl font-semibold text-blue-300">
              {project.title}
            </h3>

            {/* Technologies */}
            <div className="mt-3 mb-2">
              <h4 className="text-sm font-semibold text-blue-400 mb-1">
                Tech Stack:
              </h4>
              <ul className="text-xs text-gray-300 flex flex-wrap gap-2">
                {project.technologies.map((tech, i) => (
                  <li
                    key={i}
                    className="px-2 py-1 bg-blue-900 rounded-md text-blue-200"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            {/* Short Description */}
            <p className="text-gray-300 text-sm mt-2">
              {project.shortDescription}
            </p>

            {/* Links */}
            <div className="flex gap-4 mt-5">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gray-800 hover:bg-blue-600 text-white px-4 py-2 rounded-full transition"
                >
                  <FaGithub /> GitHub
                </a>
              )}
              {project.live && project.live !== "#" && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full transition"
                >
                  <FaExternalLinkAlt /> Live
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
