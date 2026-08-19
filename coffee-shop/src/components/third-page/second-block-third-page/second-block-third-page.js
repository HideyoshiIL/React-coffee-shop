import GrainsImg from "../../grains-Img/grains-Img"
import imgAboutGood from "../../img/03f1bb41f9b5514798960ce4bf7c82c0a1879db0.jpg"
import GrainsInMesh from "../../second-page/third-block-second-page/grains-in-mesh/grains-in-mesh"

import "./second-block-third-page.css"


function AboutOurGoods({grainArray}) {
  return (
    <div className="aboutOurGoods">
      <div className="content">
        <img src={imgAboutGood} alt="a mug of hot coffee" id="imgAboutGood" />
        <div className="rightBlock">
          <h1 className="mainName">About our beans</h1>
          <GrainsImg color={"dark"} />
          <h3 className="infoGood">
            <p>Extremity sweetness difficult behaviour he of. On disposal of as landlord horrible.</p>
            <p>Afraid at highly months do things on at. Situation recommend objection do intention
              so questions.</p>
            <p>As greatly removed calling pleased improve an. Last ask him cold feel
              met spot shy want.
              Children me laughing we prospect answered followed. At it went
              is song that held help face.</p>
          </h3>
        </div>
      </div>
      <hr id="aboutHr" />
      <div className="grainsInMesh">
        <GrainsInMesh grainArray={grainArray} />
      </div>
    </div>
  )
}

export default AboutOurGoods