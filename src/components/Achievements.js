import { FaMedal, FaTrophy } from "react-icons/fa";

export default function Badges() {
  const codechefBadges = [
    {
      title: "Contest Contender - Silver Badge",
      description: "Received for participating in 25 Contests",
      icon: <FaMedal className="text-gray-300 text-3xl" />,
    },
    {
      title: "Problem Solver - Gold Badge",
      description: "Received for solving 500 Problems",
      icon: <FaTrophy className="text-yellow-400 text-3xl" />,
    },
    {
      title: "Daily Streak - Gold Badge",
      description: "Received for maintaining a streak of 50 days",
      icon: <FaTrophy className="text-yellow-400 text-3xl" />,
    },
  ];

  const leetcodeBadges = [
    {
      title: "50 Days Badge 2024",
      description: "Awarded for maintaining a 50-day streak",
      icon: <FaMedal className="text-orange-400 text-3xl" />,
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-blue-950 to-black text-white py-20 px-8 md:px-24">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold">
          My <span className="text-blue-400">Badges</span>
        </h2>
        <div className="w-24 h-1 bg-blue-400 mx-auto mt-2 rounded-full"></div>
        <p className="mt-4 text-gray-300">
          A showcase of my coding achievements on CodeChef and LeetCode.
        </p>
      </div>

      {/* CodeChef Badges */}
      <div className="mb-16">
        <h3 className="text-2xl font-semibold text-blue-300 mb-6 text-center">
          CodeChef Badges
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {codechefBadges.map((badge, index) => (
            <div
              key={index}
              className="p-6 bg-black/30 border border-blue-500 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                {badge.icon}
                <h4 className="text-xl font-semibold text-blue-300">
                  {badge.title}
                </h4>
              </div>
              <p className="text-gray-300 text-sm">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* LeetCode Badges */}
      <div>
        <h3 className="text-2xl font-semibold text-blue-300 mb-6 text-center">
          LeetCode Badges
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {leetcodeBadges.map((badge, index) => (
            <div
              key={index}
              className="p-6 bg-black/30 border border-yellow-500 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                {badge.icon}
                <h4 className="text-xl font-semibold text-yellow-300">
                  {badge.title}
                </h4>
              </div>
              <p className="text-gray-300 text-sm">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
