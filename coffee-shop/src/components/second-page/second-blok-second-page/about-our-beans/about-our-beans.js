
import GrainsImg from "../../../grains-Img/grains-Img"

import imgAbout from "../../../img/girl-865304_1920.jpg"
import "./about-our-beans.css"

function AboutOurBeans() {
  return (
    <div className="aboutOurBeans">
      <div className="content">
        <img src={imgAbout} alt="a girl drinks coffee" id="imgAbout" />
        <div className="rightBlock">
          <h1 className="mainName">About our beans</h1>
          <GrainsImg color={"dark"} />
          <h3 className="infoBeans">
            <p>Extremity sweetness difficult behaviour he of. On disposal of as landlord horrible.</p>

            <p>Afraid at highly months do things on at. Situation recommend objection do intention
              so questions.</p>
            <p>As greatly removed calling pleased improve an. Last ask him cold feel
              met spot shy want. Children me laughing we prospect answered followed. At it went
              is song that held help face.</p>
          </h3>
        </div>
      </div>
      <hr id="aboutHr"/>
    </div>
  )
}

export default AboutOurBeans;