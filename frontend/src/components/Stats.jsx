import CountUp from "react-countup"
import { FaUsers, FaTools, FaProjectDiagram, FaUserCog } from "react-icons/fa"

function Stats() {

  const stats = [
    {
      icon: <FaProjectDiagram />,
      number: 500,
      title: "Projects Completed"
    },
    {
      icon: <FaUsers />,
      number: 300,
      title: "Happy Clients"
    },
    {
      icon: <FaTools />,
      number: 10,
      title: "Years Experience"
    },
    {
      icon: <FaUserCog />,
      number: 50,
      title: "Certified Technicians"
    }
  ]

  return (
    <section className="py-20 bg-black text-white">

      <div className="grid md:grid-cols-4 gap-10 text-center px-10">

        {stats.map((stat, index) => (

          <div
            key={index}
            data-aos="fade-up"
          >

            <div className="text-yellow-500 text-4xl mb-3 flex justify-center">
              {stat.icon}
            </div>

            <h2 className="text-5xl font-bold text-yellow-500">

              <CountUp
                end={stat.number}
                duration={10}
              />

              +

            </h2>

            <p className="mt-3 text-lg">
              {stat.title}
            </p>

          </div>

        ))}

      </div>

    </section>
  )
}

export default Stats