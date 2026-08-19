import { config } from "../config";
import "./styles/CallToAction.css";

const CallToAction = () => {
  return (
    <div className="cta-section">
      <div className="cta-buttons">
        <a 
          href={`mailto:${config.contact.email}?subject=Portfolio%20Contact`}
          className="cta-btn cta-btn-hire"
          data-cursor="disable"
        >
          Email Me →
        </a>
      </div>
    </div>
  );
};

export default CallToAction;
