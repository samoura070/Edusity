import "./title.css";
function Title({ subT, title }) {
  return (
    <div className="title">
      <p>{subT}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default Title;
