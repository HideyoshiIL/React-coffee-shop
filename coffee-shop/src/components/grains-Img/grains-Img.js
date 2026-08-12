import grains from "../img/grains.png"
import darkGrains from "../img/darkGroup.png"

import "./grains-img.css"

function GrainsImg({ color }) {

  const light = ' white'
  const dark = " black"
  const hrColor = color === "white" ? light : dark;

  return (
    <div className="grainsImg">
      <hr className={hrColor} />
      <img src={color === "white" ? grains : darkGrains} alt="grains" />
      <hr className={hrColor} />
    </div>
  )
}

export default GrainsImg;