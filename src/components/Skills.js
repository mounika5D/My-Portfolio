import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaPython, FaDatabase, FaJava, FaPhp 
} from "react-icons/fa";
import { SiTensorflow } from "react-icons/si";

export default function Skills() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-black text-white py-20 px-8 md:px-24">
      
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          My <span className="text-blue-400">Skills</span>
        </h2>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Programming Languages */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold text-blue-400 mb-6 text-center">
          Programming Languages
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          {/* Java */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaJava className="text-red-500 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">Java</p>
          </div>

          {/* Python */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaPython className="text-yellow-300 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">Python</p>
          </div>

          {/* JavaScript */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaJs className="text-yellow-400 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">JavaScript</p>
          </div>

          {/* PHP */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaPhp className="text-indigo-400 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">PHP</p>
          </div>
        </div>
      </div>

      {/* Web Technologies */}
      <div>
        <h3 className="text-2xl font-semibold text-blue-400 mb-6 text-center">
          Web Technologies & Frameworks
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8 max-w-5xl mx-auto text-center">
          {/* HTML */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaHtml5 className="text-orange-500 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">HTML5</p>
          </div>

          {/* CSS */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaCss3Alt className="text-blue-500 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">CSS3</p>
          </div>

          {/* React */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaReact className="text-cyan-400 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">React</p>
          </div>

          {/* Node.js */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaNodeJs className="text-green-500 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">Node.js</p>
          </div>

          {/* Database */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <FaDatabase className="text-purple-400 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">DBMS</p>
          </div>

          {/* Machine Learning */}
          <div className="p-5 bg-black/30 border border-blue-500 rounded-lg hover:scale-105 transition-transform duration-300 shadow-lg">
            <SiTensorflow className="text-orange-400 text-5xl mx-auto mb-3" />
            <p className="font-semibold text-gray-200">Basic ML</p>
          </div>
        </div>
      </div>
    </section>
  );
}
