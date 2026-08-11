
import "./header.css"
import logo from "../img/Logo.png"

function Header() {
  return (
    <header className="header">

      <img src={logo} alt="Logo coffee shop"className="logo" />
      <ul>
        <li>Our coffee</li>
        <li>For your pleasure</li>
      </ul>
    </header>
  )
}

export default Header;