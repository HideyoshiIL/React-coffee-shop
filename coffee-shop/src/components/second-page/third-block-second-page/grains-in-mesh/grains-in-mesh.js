import { useState } from "react";
import ModalGrains from "./modal-grains/modal-grains"

import "../../../first-page/third-block/best-grains/best-grains.css"
import "./grains-in-mesh.css"

function GrainsInMesh({ grainArray }) {
  const [selectedCard, setSelectedCard] = useState(null)
  const [modalIsOpen, setModalIsOpen] = useState(false)

  function selecCard(item) {
    setSelectedCard(item)
    setModalIsOpen(true)
  }

  function closeModal(e) {
    if (e === undefined || e.target === e.currentTarget) {
      setModalIsOpen(false)
    }
  }


  const newArr = grainArray.map(item => {
    return (
      <div className="cadrOfBest" key={item.id} onClick={(e) => selecCard(item)}>
        <img src={item.imgUrl} alt={item.name} className="imgOfBest" />
        <div className="nameOfBest">{item.name}</div>
        <div className="priceOfBest">{item.price} $</div>
      </div>
    )
  })
  return modalIsOpen ?
    <>
      <ModalGrains cardInfo={selectedCard} closeModal={closeModal}/>  {newArr}
    </> : newArr
}

export default GrainsInMesh;