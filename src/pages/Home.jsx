import React from "react";

const Home = () => {
  const categories = [
    {
      name: "Development",
      courses: "120 Courses",
      icon: "💻",
      color: "bg-blue-50",
    },
    {
      name: "Business",
      courses: "85 Courses",
      icon: "💼",
      color: "bg-orange-50",
    },
    { name: "Design", courses: "95 Courses", icon: "🎨", color: "bg-pink-50" },
    {
      name: "Marketing",
      courses: "70 Courses",
      icon: "📈",
      color: "bg-purple-50",
    },
    {
      name: "Photography",
      courses: "45 Courses",
      icon: "📷",
      color: "bg-gray-50",
    },
    { name: "Music", courses: "30 Courses", icon: "🎵", color: "bg-indigo-50" },
  ];
  return (
    <div className="w-full md:w-4/5  shadow mx-auto my-4 p-5 cursor-pointer">
      <div className="bg-blue-600 flex md:px-6 md:py-7 rounded-2xl px-3 py-3">
        {/* Left Column: Content */}
        <div className="w-full md:w-full lg:w-3/5 ">
          <h1 className="text-7xl font-bold text-gray-50">
            <p className="text-4xl"></p>
            Learn Without Limits
          </h1>

          <p className="text-2xl text-gray-100 mt-3.5">
            Start, switch, or advance your career with thousands of courses,
            Professional Certificates, and degrees from world-class universities
            and companies.
          </p>

          <div className="flex gap-3 mt-9 ">
            <button className="bg-gray-200 border border-gray-200 py-2 px-5  mb-5 rounded-xl text-blue-600 font-medium hover:bg-white hover:text-blue-700  hover:shadow-lg hover:shadow-blue-800   transition duration-300 ease-in-out">
              Get Start
            </button>

            <button className="bg-transparent border border-gray-200 py-4 px-5  mb-5 rounded-xl text-gray-50 font-medium hover:bg-gray-300 hover:text-blue-700  hover:shadow-lg hover:shadow-blue-800   transition duration-300 ease-in-out">
              Watch Demo
            </button>
          </div>
        </div>

        {/* Right Column: Placeholder for Image/Content */}
        <div className="w-full md:h-full lg:w-2/5 ">
          <div className="bg-white rounded-3xl p-8 m-8 shadow-2xl space-y-8 ">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white">
                📚
              </div>
              <div>
                <div className="font-bold text-gray-800">500+ Courses</div>
                <div className="text-sm text-blue-400">Available now</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-400 rounded-full flex items-center justify-center text-white">
                👥
              </div>
              <div>
                <div className="font-bold text-gray-800">50K+ Students</div>
                <div className="text-sm text-blue-400">Join our community</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-400 rounded-full flex items-center justify-center text-white">
                ⭐️
              </div>
              <div>
                <div className="font-bold text-gray-800">4.8 Rating</div>
                <div className="text-sm text-blue-400">From 10K+ reviews</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-16 text-center bg-gray-50 ">
        <div>
          <div className="text-4xl font-bold text-blue-600">50K+</div>
          <div className="text-gray-500 mt-2">Active Students</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-blue-600">500+</div>
          <div className="text-gray-500 mt-2">Online Courses</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-blue-600">100+</div>
          <div className="text-gray-500 mt-2">Expert Instryctors</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-blue-600">98%</div>
          <div className="text-gray-500 mt-2">Success Rate</div>
        </div>
      </div>
      <div className="py-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Explore Top Categories
          </h2>
          <p className="text-gray-500 text-lg">
            Choose from hundreds of courses across different categories
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-white border border-gray-100 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition duration-300 text-center group cursor-pointer"
            >
              <div
                className={`w-16 h-16 ${cat.color} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 group-hover:scale-110 transition`}
              >
                {cat.icon}
              </div>
              <h3 className="font-bold text-gray-800 text-lg">{cat.name}</h3>
              <p className="text-gray-400 text-sm mt-1">{cat.courses}</p>
              <p className="text-center text-x1 mt-2.5">
                most popular courses chosen by our Students
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
