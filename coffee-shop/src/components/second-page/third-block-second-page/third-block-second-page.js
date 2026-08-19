import GrainsInMesh from "./grains-in-mesh/grains-in-mesh";
import { useState } from "react";


import "./third-block-second-page.css"


function SearchOrFilter({grainArray}) {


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