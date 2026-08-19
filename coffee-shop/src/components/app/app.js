import { Routes, Route } from "react-router-dom";

import HomePage from "../../pages/home-page/HomePage";
import OurCoffee from "../../pages/our-coffee/our-coffee";
import ForYourPleasure from "../../pages/for-your-pleasure/for-your-pleasure";
import Footer from "../footer/footer";

import Solimo from "../img/Solimo.jpg"
import Presto from "../img/Pesto.jpg"
import Aromistico from "../img/AROMISTICO.jpg"


import "./app.css"


function App() {
  const grainArray = [
    { name: "Solimo Coffee Beans 2 kg", price: "10.73", imgUrl: Solimo, id: 1, country: "Brazil" },
    { name: "Presto Coffee Beans 1 kg", price: "15.99", imgUrl: Presto, id: 2, country: "Kenya" },
    { name: "Aromistico Coffee 1 kg", price: "6.99", imgUrl: Aromistico, id: 3, country: "Columbia" },
    { name: "Sol Coffee Beans 3 kg", price: "12.73", imgUrl: Solimo, id: 4, country: "Brazil" },
    { name: "Pres Coffee Beans 2 kg", price: "16.99", imgUrl: Presto, id: 5, country: "Kenya" },
    { name: "Aromi Coffee 2 kg", price: "8.99", imgUrl: Aromistico, id: 6, country: "Columbia" },
    { name: "Solimo Coffee Beans 2 kg", price: "10.73", imgUrl: Solimo, id: 7, country: "Brazil" },
    { name: "Presto Coffee Beans 1 kg", price: "15.99", imgUrl: Presto, id: 8, country: "Kenya" },
    { name: "Aromistico Coffee 1 kg", price: "6.99", imgUrl: Aromistico, id: 9, country: "Columbia" },
    { name: "Sol Coffee Beans 3 kg", price: "12.73", imgUrl: Solimo, id: 10, country: "Brazil" },
    { name: "Pres Coffee Beans 2 kg", price: "16.99", imgUrl: Presto, id: 11, country: "Kenya" },
    { name: "Aromi Coffee 2 kg", price: "8.99", imgUrl: Aromistico, id: 12, country: "Columbia" }
  ];
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/our-coffee" element={<OurCoffee grainArray={grainArray} />} />
        <Route path="/for-your-pleasure" element={<ForYourPleasure grainArray={grainArray}/>} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App;