export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-5 bg-gradient-to-br from-black via-blue-950 to-black text-white">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 max-w-6xl mx-auto">

        {/* Left: Profile Image */}
        <div className="flex-shrink-0">
          <img
            src="/mounika.jpg"
            alt="Profile"
            className="w-56 h-56 lg:w-64 lg:h-64 rounded-full border-4 border-blue-500 object-cover shadow-lg"
          />
        </div>
        

        {/* Right: Text Content */}
        <div className="text-center lg:text-left max-w-xl">
          <h1 className="text-5xl sm:text-5xl font-bold">
            <span className="bg-gradient-to-r from-white to-blue-300 text-transparent bg-clip-text">
              MOUNIKA PILLA
            </span>
          </h1>
          <h2 className="text-lg sm:text-xl mt-4 font-semibold text-gray-300">
            Full Stack Developer
          </h2>
          <p className="mt-4 text-gray-200 text-sm sm:text-base">
            Passionate Front-End Developer with a solid technical foundation and versatile skill set.
            Fast learner, always exploring emerging technologies and trends. Focused on building
            effective, responsive, and user-friendly web solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center lg:justify-start">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full shadow-md transition">
              Download Resume 📄
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
