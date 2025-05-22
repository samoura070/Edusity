import "./programs.css";
import program1 from "../../assets/program-1.png";
import program2 from "../../assets/program-2.png";
import program3 from "../../assets/program-3.png";
import program1_icon from "../../assets/program-icon-1.png";
import program2_icon from "../../assets/program-icon-2.png";
import program3_icon from "../../assets/program-icon-3.png";
function Programs() {
  const program = [
    { id: 0, image: program1 },
    { id: 1, image: program2 },
    { id: 2, image: program3 },
  ];
  const caption = [
    { image: program1_icon, title: "Graduation Degree" },
    { image: program2_icon, title: "Masters Degree" },
    { image: program3_icon, title: "Post Graduation" },
  ];
  return (
    <div className="programs">
      {program.map((p) => (
        <div className="program" key={p.id}>
          <img src={p.image} alt="programs" />
          <div className="caption">
            <img src={caption[p.id].image} alt="caption" />
            <p>{caption[p.id].title}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Programs;
