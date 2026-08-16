import BestGrains from "./best-grains/best-grains";
import Solimo from "../../img/Solimo.jpg"
import Presto from "../../img/Pesto.jpg"
import Aromistico from "../../img/AROMISTICO.jpg"

import "./third-block.css"

function ThirdBlock() {
  const arrOfGrains = [
    { name: "Solimo Coffee Beans 2 kg", price: "10.73", imgUrl: Solimo },
    { name: "Presto Coffee Beans 1 kg", price: "15.99", imgUrl: Presto },
    { name: "Aromistico Coffee 1 kg", price: "6.99", imgUrl: Aromistico }
  ];

  return (
    <div className="thirdBlock">
      <h1 className="ourBest">Our best</h1>
      <div className="cards">
        <BestGrains arrOfGrains={arrOfGrains} />
      </div>
    </div>
  )
}

export default ThirdBlock;