import "./Hero.css";
import darkArrow from "../../assets/dark-arrow.png";
function Hero() {
  return (
    <div className="hero">
      <div className="hero-text">
        <h1>We ensure better education for a better world</h1>
        <p>
          Our cutting-edge curriculum is designed to empower students with the
          knowledge, skills, and experiences needed to excel in the dunamic
          field of education
        </p>
        <button className="btn">
          Explore more
          <img src={darkArrow} alt="dark arrow" />
        </button>
      </div>
    </div>
  );
}

export default Hero;
