import grains from "../img/grains.png"

import "./grains-img.css"

function GrainsImg() {
  return( 
            <div className="grainsImg">
          <hr />
          <img src={grains} alt="grains" />
          <hr />
        </div>
  )
}

export default GrainsImg;