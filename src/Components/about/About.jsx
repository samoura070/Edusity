import "./about.css";
import aboutImg from "../../assets/about.png";
import playIcon from "../../assets/play-icon.png";
function About({ setPlay }) {
  return (
    <div className="about">
      <div className="about-left">
        <img className="about-img " src={aboutImg} alt=" about image" />

        <img
          className="play-icon"
          src={playIcon}
          alt=" play icon"
          onClick={() => {
            setPlay(true);
          }}
        />
      </div>
      <div className="about-right">
        <h3>About university</h3>
        <h2>Nuturing Tomorrow's Leaders Today</h2>
        <p>
          Embark on a transformative educational journey with our university's
          comprehensive education programs. Our cutting-edge curriculum is
          designed to empower students with the knowledge, skills, and
          experiences needed to excel in the dynamic field of education. Whether
          you're beginning your academic path or advancing your expertise, our
          programs provide a strong foundation and a pathway to success.
        </p>
        <p>
          Our faculty consists of experienced educators, researchers, and
          industry professionals who are dedicated to student growth. Through a
          blend of theory and hands-on learning, students engage in real-world
          experiences such as classroom placements, research projects, and
          community initiatives. This practical approach ensures graduates are
          well-prepared to meet the demands of modern educational environments.
        </p>
      </div>
    </div>
  );
}

export default About;
