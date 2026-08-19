import HeaderForYouPleasure from "../../components/third-page/fitst-block-third-page/fitst-block-third-page"
import AboutOurGoods from "../../components/third-page/second-block-third-page/second-block-third-page"


function ForYourPleasure({grainArray}) {
  return (
    <>
      <HeaderForYouPleasure />
      <AboutOurGoods grainArray={grainArray}/>
    </>
  )
}

export default ForYourPleasure