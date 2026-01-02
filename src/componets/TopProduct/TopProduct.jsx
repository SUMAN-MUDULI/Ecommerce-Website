import React from "react";
import Image4 from "../../assets/products/Image4.png";
import Image5 from "../../assets/products/Image5.jpeg";
import Image6 from "../../assets/products/Image6.png";
import { FaStar } from "react-icons/fa";

const ProductList = [
  {
    id: 1,
    img: Image4,
    title: "Smartphone X",
    description:
      "A sleek and powerful smartphone with a 6.5-inch display, 128GB storage, and a 48MP camera.",
  },
  {
    id: 2,
    img: Image5,
    title: "Wireless Headphones Y",
    description:
      "Noise-cancelling wireless headphones with 30 hours of battery life and crystal-clear sound quality.",
  },
  {
    id: 3,
    img: Image6,
    title: "Gaming Laptop Z",
    description:
      "High-performance gaming laptop with an Intel i9 processor, 16GB RAM, and RTX 3080 GPU.",
  },
];

const TopProduct = () => {
  return (
    <div>
      <div className="container">
        {/* Text section  */}
        <div data-aos="fade-up" className="text-left max-w-[600px] mb-10">
          <p data-aos="fade-up" className="text-sm text-primary">
            Top Rated Products for Your you
          </p>
          <h1 data-aos="fade-up" className="text-3xl font-bold">
            Top Products
          </h1>
          <p data-aos="fade-up" className="text-xs text-gray-400">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
            repellat enim, harum sunt dolor obcaecati?
          </p>
        </div>
        {/* Image section  */}
        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-3 gap-20 md:gap-5 place-items-center ">
          {ProductList.map((data) => (
            <div
            data-aos="zoom-in"
              className="rounded-2xl bg-whit dark:bg-gray-800 hover:bg-black/80 dark:hover:bg-primary hover:text-white relative shadow-xl duration-300 group max-w-0[
          300px]"
            >
              <div className="h-[100px]">
                <img
                  src={data.img}
                  alt=""
                  className="max-w-[120px] block mx-auto transform -translate-y-20 group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>

              {/* details section */}
              <div className="p-4 text-center ">
                <div className="w-full flex items-center justify-center gap-1">
                    <FaStar className=" text-yellow-800"/>
                    <FaStar className=" text-yellow-800"/>
                    <FaStar className=" text-yellow-800"/>
                    <FaStar className=" text-yellow-800"/>
                  
                </div>
                <h1 className="text-xl font-bold">{data.title}</h1>
                <p className="text-gray-500 group-hover:text-white duration-300 text-sm line-clamp-2 ">{data.description}</p>
              <button className="bg-primary hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-primary">Order Now</button>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProduct;
