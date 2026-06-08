import InputBox from "./InputBox";
import "./Inputs.css";
import OrangeBtn from "./OrangeBtn";
function Inputs() {
  return (
    <div className="main-input-container">
      <div className="username-container">
        <InputBox labelName={"First Name"} placeHolder={""} />
        <InputBox labelName={"Last Name"} placeHolder={""} />
      </div>
      <InputBox labelName={"Preferred Name"} placeHolder={""} />
      <InputBox labelName={"Email"} placeHolder={""} />
      <InputBox
        labelName={"Your LinkedIn Profile URL"}
        placeHolder={"https://www.linkedin.com/in/pg/"}
      />
      <div className="action-btns">
        <OrangeBtn name={"Save"} bg={"orange"} />
        <OrangeBtn name={"Cancel"} bg={"white"} />
      </div>
    </div>
  );
}
export default Inputs;
