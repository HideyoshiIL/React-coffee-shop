import Header from "../header/header";
import GrainsImg from "../grains-Img/grains-Img";

import "./first-block.css";


function FirstBlock() {
  return (
    <div className="firstBlock">
      <Header />
      <div className="firstBlockInfo">
        <h1 className="mainInfo">Everything You Love About Coffee</h1>
        <GrainsImg />
        <div className="otherInf">
          <h2>We makes every day full of energy and taste</h2>
          <h2>Want to try our beans?</h2>
        </div>
        <button className="moreBtn">More</button>
      </div>
    </div>

  )
}

export default FirstBlock;