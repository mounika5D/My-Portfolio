import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-black text-white py-20 px-8 md:px-24"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          Contact <span className="text-blue-400">Me</span>
        </h2>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-2 rounded-full"></div>
        <p className="mt-4 text-gray-300">
          Feel free to reach out for collaborations, questions, or project discussions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-blue-400 text-2xl" />
            <p className="text-gray-300 text-lg">mounika05d5@example.com</p>
          </div>
          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-blue-400 text-2xl" />
            <p className="text-gray-300 text-lg">+91 9515804903</p>
          </div>
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-blue-400 text-2xl" />
            <p className="text-gray-300 text-lg">Ranasthalam, Andhra Pradesh</p>
          </div>
          <div className="flex items-center gap-4">
            <FaLinkedin className="text-blue-400 text-2xl" />
            <a
              href="https://www.linkedin.com/in/mounika-pilla-815699289"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 text-lg hover:underline"
            >
              LinkedIn
            </a>
          </div>
          <div className="flex items-center gap-4">
            <FaGithub className="text-blue-400 text-2xl" />
            <a
              href="https://github.com/mounika5D"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 text-lg hover:underline"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Contact Form */}
        <form
          className="bg-black/30 border border-blue-500 p-6 rounded-lg shadow-lg space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Your message has been sent!");
          }}
        >
          <div>
            <label className="block text-sm text-gray-300 mb-2">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 rounded-lg bg-black/50 border border-gray-600 text-white focus:outline-none focus:border-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 rounded-lg bg-black/50 border border-gray-600 text-white focus:outline-none focus:border-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-sm text-gray-300 mb-2">Message</label>
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full px-4 py-2 rounded-lg bg-black/50 border border-gray-600 text-white focus:outline-none focus:border-blue-400"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
