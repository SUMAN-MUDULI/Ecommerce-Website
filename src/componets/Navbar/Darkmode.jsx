import React, { useEffect } from "react";
import Lightbutton from "../../assets/dark-image.png";
import Darkbutton from "../../assets/light-image.png";


const Darkmode = () => {
  const [theme, setTheme] = React.useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );
  const element = document.documentElement;
  React.useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  });
  return (
    <div className="reltive ">
      <img
        src={Darkbutton}
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        alt=""
        className={`w-16 rounded-full cursor-pointer text-black drop-shadow-[1px_1px_1pxrgba(0,0,0,0,1)] transition-all duration-300 absolute right-12 z-10 ${
          theme === "dark" ? "opacity-0" : "opacity-100"
        }`}
      />
      <img
        src={ Lightbutton}
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        alt=""
        className="w-16 cursor-pointer rounded-full  text-black drop-shadow-[1px_1px_1pxrgba(0,0,0,0,1)] transition-all  duration-300  "
      />
    </div>
  );
};

export default Darkmode;
