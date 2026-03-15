import {
  FaSolarPanel,
  FaTools,
  FaVideo,
  FaBolt,
  FaCogs,
  FaChalkboardTeacher,
} from "react-icons/fa";

function Services() {
  const services = [
    {
      icon: <FaBolt />,
      title: "Electrical Installation",
      description:
        "Residential and industrial electrical installations including house wiring and maintenance.",
    },
    {
      icon: <FaSolarPanel />,
      title: "Solar Installation",
      description:
        "Solar system design, installation and sales of solar panels and inverter batteries.",
    },
    {
      icon: <FaVideo />,
      title: "CCTV Installation",
      description:
        "Sales, installation and maintenance of CCTV surveillance systems.",
    },
    {
      icon: <FaTools />,
      title: "Generator Services",
      description: "Generator sales, installation, servicing and repairs.",
    },
    {
      icon: <FaCogs />,
      title: "Appliance Repairs",
      description:
        "Repairs of AC units, refrigerators and other electrical appliances.",
    },
    {
      icon: <FaChalkboardTeacher />,
      title: "Technical Training",
      description:
        "Free empowerment training and skill acquisition on solar and electrical installations.",
    },
  ];

  return (
    <section className="py-24 bg-gray-100">
      <h2 className="text-4xl font-bold text-center mb-16">Our Services</h2>

      <div className="grid md:grid-cols-3 gap-10 px-10">
        {services.map((service, index) => (
          <div
            key={index}
            data-aos="zoom-in"
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-2xl transform hover:-translate-y-3 transition duration-300 text-center"
          >
            {/* Icon Circle */}

            <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-yellow-500 text-white text-2xl mb-6">
              {service.icon}
            </div>

            <h3 className="text-xl font-bold mb-3">{service.title}</h3>

            <p className="text-gray-600">{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;
