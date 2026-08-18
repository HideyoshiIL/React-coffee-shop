import GrainsImg from "../../../../grains-Img/grains-Img";

import "./modal-grains.css"


function ModalGrains({ cardInfo, closeModal }) {

  return (
    <div className="modalCard" onClick={(e) => closeModal(e)}>
      <div className="modalCardInfo">
        <div className="modalHeader">
          <h2 className="about">About {cardInfo.name} </h2>
          <GrainsImg color="dark" />
        </div>
        <button className="closeModal" onClick={closeModal}>x</button>
        <div className="modalContent">
          <img src={cardInfo.imgUrl} alt={cardInfo.name} className="modalImgOfBest" />
          <div className="rightInfo">

            <div className="country"><h2>Country: </h2>{cardInfo.country}</div>
            <div className="description"><h2>Description:</h2> <span>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</span></div>
            <div className="modalPriceOfBest">Price: <h2>{cardInfo.price} $</h2></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ModalGrains;