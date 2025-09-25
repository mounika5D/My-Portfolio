export default function About() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-black text-white py-20 px-10 lg:px-32">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          About <span className="text-blue-400">Me</span>
        </h2>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-2 rounded-full" />
      </div>

      {/* Content with Right-Side Image */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Text Section */}
        <div className="text-lg leading-relaxed space-y-6 text-center md:text-left">
          <p>
            To use my skills in software development and problem-solving to work on creative projects
            while improving my knowledge and growing in my career. I quickly learn new technologies,
            and focus on creating effective, responsive, and user-friendly web solutions.
          </p>
          <p>
            I am a passionate software developer with a strong foundation in web development and
            programming. I have experience in building responsive and user-friendly applications
            using modern technologies. My goal is to leverage my skills to create impactful solutions
            that enhance user experiences.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex justify-center">
          <img
            src="about.jpeg" // Replace with your image path
            alt="About Me"
className="rounded-2xl shadow-lg w-full m-w-2xl border-2 border-blue-800 hover:scale-105 transition-transform duration-300"
                   />
        </div>
      </div>
    </section>
  );
}
