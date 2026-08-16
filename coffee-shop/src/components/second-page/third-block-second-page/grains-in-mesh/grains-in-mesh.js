import "../../../first-page/third-block/best-grains/best-grains.css"
import "./grains-in-mesh.css"

function GrainsInMesh({ grainArray }) {
  const newArr = grainArray.map(item => {
    return (
      <div className="cadrOfBest" key={item.id}>
        <img src={item.imgUrl} alt={item.name} className="imgOfBest" />
        <div className="nameOfBest">{item.name}</div>
        <div className="priceOfBest">{item.price} $</div>
      </div>
    )
  })
  return newArr
}

export default GrainsInMesh;