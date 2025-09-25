import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function Education() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-black text-white py-20 px-8 md:px-24">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          My <span className="text-blue-400">Education</span>
        </h2>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Content with Image */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Image Section */}
        <div className="flex justify-center items-center">
          <img
            src="/edu.jpg"
            alt="Education"
            className="rounded-2xl shadow-lg w-full max-w-2xl border-2 border-blue-800 hover:scale-105 transition-transform duration-300"
          />

        </div>
        {/* Timeline */}
        <div className="relative">
          {/* Main vertical line */}
          <div className="absolute left-4 top-0 w-1 h-full bg-blue-500"></div>

          {/* B.Tech */}
          <div className="relative pl-12 mb-12">
            <div className="absolute left-2 top-2 w-5 h-5 bg-blue-500 rounded-full border-2 border-white"></div>
            <h3 className="text-xl font-semibold text-blue-300 flex items-center gap-2">
              <FaGraduationCap className="text-white" />
              Bachelor of Technology (B.Tech)
            </h3>
            <p className="text-gray-200 mt-1 font-medium">GMR Institute of Technology</p>
            <p className="text-blue-400">Computer Science and Engineering</p>
            <div className="flex items-center gap-6 text-sm mt-2">
              <span className="flex items-center gap-1 text-gray-300">
                <FaCalendarAlt className="text-white" /> 2022 - 2026
              </span>
              <span className="flex items-center gap-1 text-gray-200">
                <FaMapMarkerAlt className="text-white" /> Rajam, AP
              </span>
            </div>
          </div>

          {/* Intermediate */}
          <div className="relative pl-12 mb-12">
            <div className="absolute left-2 top-2 w-5 h-5 bg-blue-500 rounded-full border-2 border-white"></div>
            <h3 className="text-xl font-semibold text-blue-300 flex items-center gap-2">
              <FaGraduationCap className="text-white" />
              Intermediate (Class 12)
            </h3>
            <p className="text-gray-200 mt-1 font-medium">Chakradhar Junior College</p>
            <p className="text-blue-400">MPC</p>
            <div className="flex items-center gap-6 text-sm mt-2">
              <span className="flex items-center gap-1 text-gray-300">
                <FaCalendarAlt className="text-white" /> 2020 - 2022
              </span>
              <span className="flex items-center gap-1 text-gray-200">
                <FaMapMarkerAlt className="text-white" /> Srikakulam, AP
              </span>
            </div>
          </div>

          {/* SSC */}
          <div className="relative pl-12 mb-12">
            <div className="absolute left-2 top-2 w-5 h-5 bg-blue-500 rounded-full border-2 border-white"></div>
            <h3 className="text-xl font-semibold text-blue-300 flex items-center gap-2">
              <FaGraduationCap className="text-white" />
              SSC (Class 10)
            </h3>
            <p className="text-gray-200 mt-1 font-medium">AP Model School</p>
            <div className="flex items-center gap-6 text-sm mt-2">
              <span className="flex items-center gap-1 text-gray-300">
                <FaCalendarAlt className="text-white" /> 2020
              </span>
              <span className="flex items-center gap-1 text-gray-200">
                <FaMapMarkerAlt className="text-white" /> Ranasthalam, AP
              </span>
            </div>
          </div>
        </div>

        
      </div>
    </section>
  );
}
