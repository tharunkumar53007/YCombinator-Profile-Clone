import OrangeBtn from "./OrangeBtn";
import "./ChangeSection.css"
function ChangeSection() {
  return (
    <div className="change-section-container">
      <h2 className="change-title">Change Password</h2>
      <p className="change-desc">Click the button below to receive a password reset email.</p>
      <OrangeBtn name={"Change"} bg={"orange"} />
    </div>
  );
}
export default ChangeSection;
