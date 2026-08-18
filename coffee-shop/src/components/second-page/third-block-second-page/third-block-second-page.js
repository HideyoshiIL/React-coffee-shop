import GrainsInMesh from "./grains-in-mesh/grains-in-mesh";
import { useState } from "react";

import Solimo from "../../img/Solimo.jpg"
import Presto from "../../img/Pesto.jpg"
import Aromistico from "../../img/AROMISTICO.jpg"

import "./third-block-second-page.css"


function SearchOrFilter() {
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

  const [showArr, setShowArr] = useState(grainArray);
  const [searchCoffee, setSearchCoffee] = useState("")

  function disableReboot(e) {
    e.preventDefault();
  }

  function searchValue(searchCoffeeValue) {
    const newArr = grainArray.filter(item => {
      return item.name.toLowerCase().includes(searchCoffeeValue.toLowerCase())
    })
    if (newArr.length !== 0) {
      return setShowArr(newArr)
    }
  }

  function filterGrains(e) {
    const newArr = grainArray.filter(item => {
      return item.country === e.target.name
    })
    return setShowArr(newArr);
  }

  return (
    <div className="thirdBlockSecondPage">
      <div className="searchFilter">
        <div className="searchInArr">
          Lookiing for
          <form action="" onSubmit={disableReboot}>
            <input
              placeholder="start typing here..."
              id="searchIn"
              onChange={(e) => {
                setSearchCoffee(e.target.value)
                searchValue(e.target.value)
              }}
              value={searchCoffee} />
          </form>
        </div>
        <div className="filterInArr">
          Of filter
          <button className="brazil" onClick={filterGrains} name="Brazil">Brazil</button>
          <button className="kenya" onClick={filterGrains} name="Kenya">Kenya</button>
          <button className="columbia" onClick={filterGrains} name="Columbia">Columbia</button>

        </div>
      </div>
      <div className="grainsInMesh">
        <GrainsInMesh grainArray={showArr} />
      </div>
    </div>
  )

}

export default SearchOrFilter;