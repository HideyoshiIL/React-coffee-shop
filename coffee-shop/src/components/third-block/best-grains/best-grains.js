

import "./best-grains.css"

function BestGrains({arrOfGrains}) {
  const newArr = arrOfGrains.map(item => {
    return(
      <div className="cadrOfBest">
        <img src={item.imgUrl} alt={item.name} className="imgOfBest"/>
        <div className="nameOfBest">{item.name}</div>
        <div className="priceOfBest">{item.price} $</div>
      </div>
    )
  })

  return newArr
}

export default BestGrains;