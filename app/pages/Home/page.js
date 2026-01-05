export default function FarmingServices() {
  const services = [
    {
      title: "Organic Farming",
      description:
        "Chemical-free farming methods for healthy and sustainable crops.",
      icon: "🌱",
    },
    {
      title: "Modern Equipment",
      description:
        "Advanced machinery to improve productivity and reduce effort.",
      icon: "🚜",
    },
    {
      title: "Irrigation Systems",
      description:
        "Smart water management solutions for better crop growth.",
      icon: "💧",
    },
    {
      title: "Crop Management",
      description:
        "Complete crop planning, monitoring, and yield optimization.",
      icon: "🌾",
    },
    {
      title: "Dairy Farming",
      description:
        "Modern dairy solutions with proper animal care and nutrition.",
      icon: "🐄",
    },
    {
      title: "Soil Testing",
      description:
        "Scientific soil analysis for better farming decisions.",
      icon: "📊",
    },
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-700 mb-4">
            Our Farming Services
          </h1>
          <p className="text-gray-600">
            Modern solutions to empower farmers and grow better crops
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-semibold text-green-700 mb-2">
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
