import React from "react";
import Image from "../../assets/images.png";
import { IoMdSearch } from "react-icons/io";
import { FaCaretDown, FaCartShopping } from "react-icons/fa6";
import Darkmode from "./Darkmode";
const Menu = [
  {
    id: 1,
    name: "Home",
    link: "/#",
  },
  {
    id: 2,
    name: "Top ated",
    link: "/#services",
  },
  {
    id: 3,
    name: "Kids Wear",
    link: "/#",
  },
  {
    id: 4,
    name: "Mens Wear ",
    link: "/#",
  },
  {
    id: 5,
    name: "Electrics ",
    link: "/#",
  },
];
const DropdownLinks = [
  {
    id: 1,
    name: "Trending Product ",
    link: "/#",
  },
  {
    id: 1,
    name: "Best Product",
    link: "/#",
  },
  {
    id: 1,
    name: "Top Rated",
    link: "/#",
  },
];
const header = () => {
  return (
    <div className="shadow-sm bg-white dark:bg-slate-900 relative z-40 dark:text-white duration-200">
      {/* opper navbar  */}

      <div className="bg-primary/40 py-2 ">
        <div className="container flex justify-between items-center">
          <div>
            <a href="#" className=" font-bold text-2xl sm:text-3xl flex gap-2 ">
              <img className=" w-10" src={Image} alt="images" />
              Shopsy
            </a>
          </div>

          {/* Search button */}
          <div className="flex justify-between items-center sm:block">
            <div className="group relative hidden sm:block">
              <input
                type="text"
                name="search"
                placeholder="Search.."
                className="w-[200px] sm:w[200px] px-2 py-1 focus:outline-none focus:border-1 focus:border-primary group-hover:w-[300px]  transition-all duration-300 rounded-full border border-gray-300  dark:border-gray-500 dark:bg-gray-800"
              />
              <IoMdSearch className="text-gray-500 group-hover:text-primary absolute top-1/2 -translate-y-1/2 right-3" />
            </div>
          </div>
          {/* oder button */}
          <button
            className="bg-gradient-to-r from-primary to-secondary transition-all duration-200 text-white py-1 px-4 rounded-full flex items-center gap-3 group "
            onClick={() => "Ordering not avavlible yet"}
          >
            <span className="group-hover:block hidden transition-all duration-200">
              {" "}
              Order{" "}
            </span>
            <FaCartShopping className="text-xl text-white drop-shadow-sm cursor-pointer" />
          </button>
          {/* darkmode switch  */}
          <Darkmode />
        </div>
      </div>
      {/* loweer navbar */}
      <div className="flex justify-center">
        <ul className="sm:flex  hidden items-center gap-4">
          {Menu.map((data) => (
            <li key={data.id} className="">
              <a
                href={data.link}
                className="inline-block px-4 hover:text-primary duration-200"
              >
                {data.name}
              </a>
            </li>
          ))}
          <li className="relative group cursor-pointer ">
            <a href="#" className="flex items-center gap-[2px] py-2">
              Trending Products
              <span className="transition-all duration-200 group-hover:rotate-180">
                <FaCaretDown />
              </span>
            </a>
            <div className="absolute hidden group-hover:block w-[150px] rounded-md bg-white p-2 text-black z-[9999] shadow-md"> 
              <ul>
                {DropdownLinks.map(
                  (data =>(
                    <li key={data.id}>
                      <a href={data.link}
                      className="inline-block w-full rounded-md p-2 hover:bg-primary/20">{data.name}</a>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default header;
