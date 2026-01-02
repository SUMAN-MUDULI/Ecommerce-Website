import React from "react";
import Image1 from "../../assets/products/Image1.jpeg";
import Image2 from "../../assets/products/Image2.jpg";
import Image3 from "../../assets/products/Image3.webp";
import Image4 from "../../assets/products/Image4.png";
import Image5 from "../../assets/products/Image5.jpeg";
import Image6 from "../../assets/products/Image6.png";
import { FaStar } from "react-icons/fa";

const ProductsData = [
  {
    id: 1,
    img: Image1,
    title: "Elegant Evening Gown",
    rating: 4.8,
    color: "white",
    aosDelay: "0",
  },
  {
    id: 2,
    img: Image2,
    title: "Casual Summer Dress",
    rating: 4.5,
    color: "red",
    aosDelay: "200",
  },
  {
    id: 6,
    img: Image6,
    title: "Bohemian Style Dress",
    rating: 4.4,
    color: "default",
    aosDelay: "600",
  },
  {
    id: 4,
    img: Image4,
    title: "Classic Black Dress",
    rating: 4.9,
    color: "default",
    aosDelay: "400",
  },
  {
    id: 5,
    img: Image5,
    title: "Chiffon Party Dress",
    rating: 4.6,
    color: "default",
    aosDelay: "500",
  },
];

const Product = () => {
  return (
    <div className="mb-12 mt-14 ">
      <div className="container ">
        {/* Header Section */}
        <div
          data-aos="fade-up"
          className="text-center max-w-[600px] mb-10 mx-auto"
        >
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Selling Products for Your Choice
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Products
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
            repellat enim, harum sunt dolor obcaecati?
          </p>
        </div>
        {/* Product Section */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
            {ProductsData.map((data) => (
              <div
                key={data.id}
                className="p-4 border rounded-lg text-center shadow-md"
                data-aos="fade-up"
                data-aos-delay={data.aosDelay}
              >
                <img
                  src={data.img}
                  alt={data.title}
                  className="w-full h-40 object-cover mb-4 rounded"
                />
                <h2 className="text-lg font-semibold">{data.title}</h2>
                <div className="text-yellow-500 flex justify-center items-center mt-2">
                  {/* Display rating with stars */}
                  {Array.from(
                    { length: Math.floor(data.rating) },
                    (_, index) => (
                      <FaStar key={index} />
                    )
                  )}
                  {data.rating % 1 !== 0 && <FaStar className="opacity-50" />}
                </div>
                <p className="text-gray-500">
                  Color:{" "}
                  {data.color === "default" ? "Not Specified" : data.color}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
