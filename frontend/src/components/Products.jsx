import solar from "../assets/images/solar-panel.jpg";
import battery from "../assets/images/battery.jpg";
import generator from "../assets/images/generator.jpg";
import cctv from "../assets/images/cctv.jpg";

function Products() {
  const products = [
    {
      id: 1,
      name: "Solar Panel",
      price: 150000,
      image: solar,
    },
    {
      id: 2,
      name: "Inverter Battery",
      price: 120000,
      image: battery,
    },
    {
      id: 3,
      name: "Generator",
      price: 250000,
      image: generator,
    },
    {
      id: 4,
      name: "CCTV Camera",
      price: 80000,
      image: cctv,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12">
        Featured Products
      </h2>

      <div className="grid md:grid-cols-4 gap-8 px-10">
        {products.map((product) => (
          <div
            key={product.id}
            data-aos="fade-up"
            className="bg-white border rounded-lg shadow-sm hover:shadow-lg transition p-4"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-60 object-cover p-4"
            />

            <div className="p-4 text-center">
              <h3 className="text-md font-semibold text-gray-800">
                {product.name}
              </h3>

              <p className="text-lg text-yellow-600 font-bold mt-1">
                ₦{product.price.toLocaleString()}
              </p>

              <button className="mt-3 w-full bg-black text-white py-2 rounded hover:bg-yellow-500 hover:text-black transition">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
