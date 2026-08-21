import { config } from "../config";
import { getGmailComposeUrl } from "../utils/email";
import "./styles/CallToAction.css";

const CallToAction = () => {
  return (
    <div className="cta-section">
      <div className="cta-buttons">
        <a 
          href={getGmailComposeUrl(config.contact.email)}
          target="_blank"
          rel="noopener noreferrer"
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
