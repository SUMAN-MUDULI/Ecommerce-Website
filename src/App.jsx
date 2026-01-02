import Header from "./componets/Navbar/header"
import Hero from "./componets/Hero/Hero"
import Product from "./componets/product/Product"
import TopProduct from "./componets/TopProduct/TopProduct";
import BAnner from "./componets/Banner/BAnner.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import React from "react";
const App = ()=>{
  React.useEffect(()=>{
    AOS.init({
      offset:100,
      duration:800,
      easing:"ease-in-sine",
      delay:100
    });
    AOS.refresh();
  })
 return(
    <>
  <Header/>
  <Hero/>
  <Product/>
  <TopProduct/>
  <BAnner />
  </>
 )
}
export default App