import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";

export default function Certifications() {
  const certifications = [
    {
      title: "Python Web Development",
      organization: "HMI Engineering Services",
      link: "Certificates/internship_Certificate.pdf", // Add certificate link (PDF/Image)
    },
    {
      title: "Object Oriented Programming in Java",
      organization: "Coursera",
      link: "Certificates/coursera certificate.pdf",
    },
    {
      title: "Cisco Networking Academy (Python)",
      organization: "Certified by Python",
      link: "Certificates/pythonessentional1(1).pdf",
    },
  ];

  return (
    <section
      id="certifications"
      className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-black text-white py-20 px-8 md:px-24"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          My <span className="text-blue-400">Certifications</span>
        </h2>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-2 rounded-full"></div>
        <p className="mt-4 text-gray-300">
          Here are some of the certifications I have earned to validate my skills and expertise.
        </p>
      </div>

      {/* Certifications Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="p-6 bg-black/30 border border-blue-500 rounded-lg shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <div className="flex items-center gap-3 mb-4">
              <FaCertificate className="text-blue-400 text-3xl" />
              <h3 className="text-xl font-semibold text-blue-300">
                {cert.title}
              </h3>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Issued by <span className="text-blue-400">{cert.organization}</span>
            </p>
            {cert.link && cert.link !== "#" && (
              <a
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm transition"
              >
                <FaExternalLinkAlt /> View Certificate
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
