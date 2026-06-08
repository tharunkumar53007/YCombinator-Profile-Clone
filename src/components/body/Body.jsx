import Inputs from "./Inputs";
import "./Body.css";
import ChangeSection from "./ChangeSection";
import ProfileImg from "./ProfileImg";
function Body() {
  return (
    <div className="body-container">
      <div className="body-items-container">
        <div className="body-items-left-section">
          <ProfileImg />
        </div>
        <div className="body-items-right-section">
          <Inputs />
          <ChangeSection />
        </div>
      </div>
    </div>
  );
}
export default Body;
