export default function FarmingServices() {
  const services = [
    {
      title: "Organic Farming",
      description:
        "Chemical-free farming methods for healthy and sustainable crops.",
      icon: "🌱",
      color: "from-green-400 to-green-600",
    },
    {
      title: "Modern Equipment",
      description:
        "Advanced machinery to improve productivity and reduce effort.",
      icon: "🚜",
      color: "from-blue-400 to-blue-600",
    },
    {
      title: "Irrigation Systems",
      description:
        "Smart water management solutions for better crop growth.",
      icon: "💧",
      color: "from-cyan-400 to-blue-600",
    },
    {
      title: "Crop Management",
      description:
        "Complete crop planning, monitoring, and yield optimization.",
      icon: "🌾",
      color: "from-yellow-400 to-orange-600",
    },
    {
      title: "Dairy Farming",
      description:
        "Modern dairy solutions with proper animal care and nutrition.",
      icon: "🐄",
      color: "from-pink-400 to-rose-600",
    },
    {
      title: "Soil Testing",
      description:
        "Scientific soil analysis for better farming decisions.",
      icon: "📊",
      color: "from-amber-400 to-orange-600",
    },
  ];

  return (
    <div className="w-full bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-green-600 to-green-800 text-white py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Empower Your Farm with Modern Solutions
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto">
              Transform your agricultural operations with cutting-edge technology and expert guidance. Increase productivity, reduce costs, and ensure sustainable farming.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-green-700 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 transform hover:scale-105">
                Get Started
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-green-700 transition duration-300 transform hover:scale-105">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <h3 className="text-4xl font-bold text-green-600 mb-2">5000+</h3>
              <p className="text-gray-600">Active Farmers</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-green-600 mb-2">98%</h3>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <h3 className="text-4xl font-bold text-green-600 mb-2">50+</h3>
              <p className="text-gray-600">Districts Covered</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          
          {/* Heading */}
          <div className="text-center mb-16">
            <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-semibold mb-4">
              OUR SERVICES
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Comprehensive Farming Solutions
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We offer a wide range of services designed to enhance your farming productivity and sustainability.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
              >
                {/* Background gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition duration-300`}></div>
                
                <div className="relative p-8">
                  {/* Icon */}
                  <div className="text-6xl mb-4 inline-flex items-center justify-center w-16 h-16 bg-gray-100 group-hover:bg-green-100 rounded-xl transition duration-300">
                    {service.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-700 transition duration-300">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Link */}
                  <a href="#" className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 group-hover:translate-x-1 transition duration-300">
                    Learn More
                    <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Farm?</h2>
          <p className="text-xl text-green-100 mb-8">
            Join thousands of successful farmers who are already using our solutions.
          </p>
          <button className="bg-white text-green-700 px-10 py-4 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 transform hover:scale-105 text-lg">
            Start Your Journey Today
          </button>
        </div>
      </section>
    </div>
  );
}
