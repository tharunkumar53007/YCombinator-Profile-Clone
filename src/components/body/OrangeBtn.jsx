import "./OrangeBtn.css";
function OrangeBtn({ name, bg}) {
  return (
    <>
      <button className={`btn-name ${bg === "orange" ? "orange-bg" : "white-bg"}`}>{name}</button>
    </>
  );
}
export default OrangeBtn;
