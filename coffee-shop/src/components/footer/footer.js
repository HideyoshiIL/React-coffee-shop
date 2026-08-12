import Header from "../header/header";
import GrainsImg from "../grains-Img/grains-Img";
import "./footer.css";

function Footer() {
  return (
    <div className="footer">
      <Header />
      <div className="grainsFooter">
        <GrainsImg color={"black"} />
      </div>
    </div>
  )
}

export default Footer;