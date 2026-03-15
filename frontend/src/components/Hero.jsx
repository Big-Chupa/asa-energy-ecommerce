function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-white">

      <video
        autoPlay
        loop
        muted
        className="absolute w-full h-full object-cover"
      >
        <source src="/src/assets/videos/energy.mp4" type="video/mp4" />
      </video>

      <div className="relative z-10 text-center">

        <h1 className="text-5xl font-bold">
          ASA Energy Integrated Services
        </h1>

        <p className="mt-4 text-xl">
          Electrical & Solar Engineering Experts
        </p>

        <button className="mt-6 bg-yellow-500 text-black px-6 py-3 rounded">
          Explore Services
        </button>

      </div>

    </section>
  )
}

export default Hero