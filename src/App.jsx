import { useState } from "react";

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen flex flex-col items-center justify-center transition-all duration-300 p-6 ${
        darkMode ? "bg-gray-800 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="mb-6 px-4 py-2 rounded-lg bg-yellow-400 text-black font-semibold"
      >
        Toggle Mode
      </button>

      {/* Card */}
      <div className="flex flex-col md:flex-row rounded-2xl overflow-hidden shadow-xl w-full max-w-5xl">

        {/* Left Section */}
        <div
          className={`p-8 flex-1 ${
            darkMode ? "bg-black text-white" : "bg-white text-black"
          }`}
        >
          <span className="text-sm bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
            Start A Project
          </span>

          <h1 className="text-3xl md:text-4xl font-bold mt-4">
            Let's Build Your Digital Future
          </h1>

          <p className="mt-4">
            Ready to launch your next project? Fill out the form below or reach
            out directly to start a conversation about your business needs.
          </p>

          <div className="mt-6 space-y-3 text-sm">
            <p>📞 +1(555) 123-4567</p>
            <p>📍 San Francisco, CA</p>
            <p>✉️ hello@digitalagency.com</p>
          </div>
        </div>

        {/* Right Form */}
        <div className="bg-yellow-400 p-8 flex-1">
          <form className="space-y-4">

            <input
              type="text"
              placeholder="Name"
              className="w-full p-2 rounded-lg bg-yellow-200 outline-none"
            />

            <input
              type="text"
              placeholder="Phone"
              className="w-full p-2 rounded-lg bg-yellow-200 outline-none"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full p-2 rounded-lg bg-yellow-200 outline-none"
            />

            <select className="w-full p-2 rounded-lg bg-yellow-200 outline-none">
              <option>Select a service</option>
              <option>Web Development</option>
              <option>UI/UX Design</option>
            </select>

            <button className="bg-black text-white px-4 py-2 rounded-full">
              🚀 Submit
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}