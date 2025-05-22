import "./NavBar.css";
import logo from "../../assets/logo.png";
import menuIcon from "../../assets/menu-icon.png";
import { useState } from "react";
import { useEffect } from "react";
import { Link } from "react-scroll";
function NavBar() {
  const [nav, setNav] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 500 ? setNav(true) : setNav(false);
    });
  }, [nav]);
  const [menuu, setMenu] = useState(false);
  function handleMenu() {
    setMenu(!menuu);
  }

  return (
    <nav className={nav && "dark-nav "}>
      <img src={logo} alt="logo" className="logo" />
      <ul className={menuu ? "" : "hide-mobile-menu"}>
        <li>
          <Link to="hero" smooth={true} offset={0} duration={500}>
            Home
          </Link>
        </li>
        <li>
          <Link to="program" smooth={true} offset={-260} duration={500}>
            Program
          </Link>
        </li>
        <li>
          <Link to="about" smooth={true} offset={-160} duration={500}>
            About us
          </Link>
        </li>
        <li>
          <Link to="campus" smooth={true} offset={-270} duration={500}>
            Campus
          </Link>
        </li>
        <li>
          <Link to="testimonials" smooth={true} offset={-280} duration={500}>
            Testmonials
          </Link>
        </li>
        <li>
          <Link to="contact" smooth={true} offset={-280} duration={500}>
            <button className="btn">Contact us</button>
          </Link>
        </li>
      </ul>
      <img
        src={menuIcon}
        alt="menu icon"
        className="menuIcon"
        onClick={handleMenu}
      />
    </nav>
  );
}

export default NavBar;
