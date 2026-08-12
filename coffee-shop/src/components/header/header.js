
import "./header.css"
import logo from "../img/Logo.png"
import darkLogo from "../img/darkLogo.png"

function Header({ color }) {

  const colorOfHeader = color === "white" ? 'white': 'dark';
  const imgColor = color === "white" ? logo : darkLogo;

  return (
    <header className={`header ${colorOfHeader}`}>
      <img src={imgColor} alt="Logo coffee shop" className="logo" />
      <ul>
        <li>Our coffee</li>
        <li>For your pleasure</li>
      </ul>
    </header>
  )
}

export default Header;