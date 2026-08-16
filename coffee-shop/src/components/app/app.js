import { Routes, Route } from "react-router-dom";

import HomePage from "../../pages/home-page/HomePage";
import OurCoffee from "../../pages/our-coffee/our-coffee";
import Footer from "../footer/footer";

import "./app.css"


function App() {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/our-coffee" element={<OurCoffee />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App;