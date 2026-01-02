import React from "react";
import Image1 from "../../assets/hero/woman.png";
import Image2 from "../../assets/hero/Shopping.jpeg";
import Image3 from "../../assets/hero/shell.webp";
import Slider from "react-slick";

const ImageList = [
  {
    id: 1,
    img: Image1,
    title: "Upto 50% off on all Men's Wear",
    discrption:
      " images, including logos and graphics, from multiple sources. There are over 25,000 Shell graphic r.",
  },
  {
    id: 2,
    img: Image2,
    title: "Upto 70% off on all WoMen's Wear",
    discrption:
      ", including logos and graphics, from multiple sources. There are over 25,000 Shell graphic r.",
  },
  {
    id: 3,
    img: Image3,
    title: "Upto 80% off on all Child's Wear",
    discrption:
      "s, including logos and graphics, from multiple sources. There are over 25,000 Shell graphic r.",
  },
];
const Hero = () => {
  var settings = {
    dots: false,
    arrow: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pouseOnFocus: true,
  };
  return (
    <div className=" relative overflow-hidden min-h-[550px] sm:min-h-[650px] bg-gray-100 flex justify-center items-center dark:bg-gray-950 dark:text-white duration-200">
      {/* backgroung patter  */}
      <div className="bg-primary/40 h-[700px] w-[700px] absolute -top-1/2 right-0 rounded-3xl rotate-45 -z-9"></div>
      {/* Hero section  */}
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          {ImageList.map((data)=>(
        // text context section
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2">
          
            <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10 ">
              <h1 data-aos="zoom-out"
               data-aos-duration="500"
               data-aos-once="true" className="text-5xl sm:text-6xl lg:text-7xl font-bold">
               {data.title}
              </h1>
              <p data-aos="fade-up"
               data-aos-duration="500"
               data-aos-delay="100" className="text-sm">
              {data.discrption}
              </p>
              <div data-aos="fade-up"
               data-aos-duration="500"
               data-aos-delay="300">
                <button className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-4 rounded-full">
                  Order
                </button>
              </div>
            </div>
           {/* inage section  */}
            <div className="order-1  sm:order-2">
              <div data-aos="zoom-in"
              data-aos-once="true"className="relative z-10">
                <img src={data.img} alt="" className="w-[300px] h-[300px] sm:w-[450px] sm:[450px] sm:scale-125 lg:scale-120 object-contain mx-auto " />
              </div>
            </div>
          </div>
        </div>
        ))}
      </Slider>
      </div>
    </div>
  );
};

export default Hero;
