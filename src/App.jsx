export default function PortfolioWebsite() {
  const projects = [
    {
      title: "Customer Churn Prediction",
      description:
        "Built a machine learning model to predict customer churn using classification algorithms and feature engineering.",
      tech: ["Python", "Pandas", "Scikit-learn", "Streamlit"],
    },
    {
      title: "Exploratory Data Analysis Project",
      description:
        "Performed data cleaning, visualization, and pattern analysis on real-world datasets.",
      tech: ["Python", "Matplotlib", "Seaborn", "NumPy"],
    },
    {
      title: "PUBG Zone Prediction Idea",
      description:
        "Conceptualized a predictive system for PUBG safe zone analysis using historical game data.",
      tech: ["Machine Learning", "Game Analytics"],
    },
  ];

  const skills = [
    "Python",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Scikit-learn",
    "Streamlit",
    "Data Cleaning",
    "EDA",
    "Machine Learning",
    "SQL",
  ];

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center min-h-[80vh]">
        <div>
          <p className="text-blue-400 text-lg mb-3">Hello, I'm</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Krishna K
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            Aspiring Data Scientist
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            I am currently building my Data Science journey by learning Python,
            Machine Learning, Data Analysis, and Visualization. My goal is to
            become interview-ready and build impactful real-world projects.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button className="bg-blue-500 hover:bg-blue-600 transition px-6 py-3 rounded-2xl font-semibold shadow-lg">
              View Projects
            </button>

            <button className="border border-gray-600 hover:border-white transition px-6 py-3 rounded-2xl font-semibold">
              Contact Me
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 blur-0 flex items-center justify-center shadow-2xl">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-black flex items-center justify-center text-7xl font-bold">
              DS
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-6xl mx-auto py-20">
        <h2 className="text-4xl font-bold mb-10">About My Journey</h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-gray-900 p-8 rounded-3xl shadow-xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4 text-blue-400">
              My Learning Path
            </h3>

            <p className="text-gray-400 leading-relaxed">
              I started my journey from Python basics and gradually moved into
              data analysis, visualization, and machine learning. Currently, I
              am focusing on strengthening my practical project-building skills
              and understanding core concepts deeply.
            </p>
          </div>

          <div className="bg-gray-900 p-8 rounded-3xl shadow-xl border border-gray-800">
            <h3 className="text-2xl font-semibold mb-4 text-purple-400">
              Current Goals
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>• Become interview-ready for data roles</li>
              <li>• Build real-world machine learning projects</li>
              <li>• Improve problem-solving skills</li>
              <li>• Learn deployment and model serving</li>
              <li>• Create impactful data-driven applications</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="max-w-6xl mx-auto py-20">
        <h2 className="text-4xl font-bold mb-10">Skills</h2>

        <div className="flex flex-wrap gap-4">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="px-5 py-3 rounded-2xl bg-gray-900 border border-gray-700 hover:border-blue-500 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="max-w-6xl mx-auto py-20">
        <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
          <h2 className="text-4xl font-bold">Projects</h2>

          <input
            type="text"
            placeholder="Search projects..."
            className="bg-gray-900 border border-gray-700 px-4 py-3 rounded-2xl outline-none w-full md:w-80"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gray-900 p-6 rounded-3xl border border-gray-800 hover:border-blue-500 transition hover:-translate-y-2 duration-300 shadow-xl"
            >
              <div className="h-40 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 mb-6 flex items-center justify-center text-4xl font-bold">
                {project.title.charAt(0)}
              </div>

              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 mb-5 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-sm bg-black border border-gray-700 px-3 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <button className="w-full bg-blue-500 hover:bg-blue-600 transition py-3 rounded-2xl font-semibold">
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section className="max-w-5xl mx-auto py-20">
        <h2 className="text-4xl font-bold mb-12">Journey Timeline</h2>

        <div className="space-y-8 border-l border-gray-700 pl-8">
          <div>
            <p className="text-blue-400 mb-2">2025</p>
            <h3 className="text-2xl font-semibold mb-2">
              Started Learning Python
            </h3>
            <p className="text-gray-400">
              Learned variables, conditions, loops, functions, and core
              programming concepts.
            </p>
          </div>

          <div>
            <p className="text-purple-400 mb-2">2026</p>
            <h3 className="text-2xl font-semibold mb-2">
              Entered Data Science
            </h3>
            <p className="text-gray-400">
              Started working on EDA, machine learning models, Streamlit apps,
              and deployment concepts.
            </p>
          </div>

          <div>
            <p className="text-green-400 mb-2">Future Goal</p>
            <h3 className="text-2xl font-semibold mb-2">
              Become a Data Scientist
            </h3>
            <p className="text-gray-400">
              Build production-ready projects and contribute to impactful
              AI-driven solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="max-w-4xl mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold mb-6">Let's Connect</h2>

        <p className="text-gray-400 text-lg mb-10">
          Open to collaboration, learning opportunities, and exciting projects.
        </p>

        <div className="flex justify-center gap-4 flex-wrap">
          <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
            LinkedIn
          </button>

          <button className="bg-gray-900 border border-gray-700 px-6 py-3 rounded-2xl font-semibold hover:border-white transition">
            GitHub
          </button>

          <button className="bg-blue-500 px-6 py-3 rounded-2xl font-semibold hover:bg-blue-600 transition">
            Email Me
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 pt-8 text-center text-gray-500">
        <p>Built with passion for Data Science 🚀</p>
        <p className="mt-2">Stay consistent. Keep growing.</p>
      </footer>
    </div>
  );
}
