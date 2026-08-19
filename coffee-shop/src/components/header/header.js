
import { Link } from "react-router-dom";

import logo from "../img/Logo.png"
import darkLogo from "../img/darkLogo.png"

import "./header.css"

function Header({ color }) {

  const colorOfHeader = color === "white" ? 'white' : 'dark';
  const imgColor = color === "white" ? logo : darkLogo;


  return (
    <header className={`header ${colorOfHeader}`}>
      <Link to="/">
        <img src={imgColor} alt="Logo coffee shop" className="logo" />
      </Link>

      <ul>
        <li>
          <Link to="/our-coffee" className={colorOfHeader}>Our coffee</Link>
        </li>
        <li>
          <Link to="/for-your-pleasure" className={colorOfHeader}>For your pleasure</Link>
        </li>
      </ul>
    </header>
  )
}

export default Header;