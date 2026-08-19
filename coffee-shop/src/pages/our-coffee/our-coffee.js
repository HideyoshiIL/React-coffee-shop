import HeaderOurCoffee from "../../components/second-page/first-block-second-page/header-our-coffee.js";
import AboutOurBeans from "../../components/second-page/second-blok-second-page/about-our-beans/about-our-beans.js";
import SearchOrFilter from "../../components/second-page/third-block-second-page/third-block-second-page.js";


function OurCoffee({grainArray}) {
  return (
    <>
      <HeaderOurCoffee />
      <AboutOurBeans />
      <SearchOrFilter grainArray={grainArray}/>
    </>
  )
}

export default OurCoffee;