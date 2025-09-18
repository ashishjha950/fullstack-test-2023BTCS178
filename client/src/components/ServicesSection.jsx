import { FaUserMd, FaStethoscope, FaAmbulance, FaHeartbeat } from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Expert Doctors",
    description: "Our team of experienced doctors provide top-notch medical consultation and care.",
    icon: <FaUserMd size={40} className="text-[#28a745]" />,
  },
  {
    id: 2,
    title: "24/7 Consultation",
    description: "We provide round-the-clock consultation services for your health concerns.",
    icon: <FaStethoscope size={40} className="text-[#28a745]" />,
  },
  {
    id: 3,
    title: "Emergency Services",
    description: "Our emergency response team ensures quick and effective care anytime.",
    icon: <FaAmbulance size={40} className="text-[#28a745]" />,
  },
  {
    id: 4,
    title: "Heart Care",
    description: "Dedicated cardiology services with advanced technology and expert guidance.",
    icon: <FaHeartbeat size={40} className="text-[#28a745]" />,
  },
];

const ServicesSection = () => {
  return (
    <section className="py-12 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800">Our Services</h2>
        <p className="text-gray-600 mt-2">
          We provide a wide range of healthcare services for you and your family
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg p-6 flex flex-col items-center text-center transition"
          >
            <div className="mb-4">{service.icon}</div>
            <h3 className="text-lg font-semibold text-gray-800">
              {service.title}
            </h3>
            <p className="text-gray-600 text-sm mt-2">
              {service.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
