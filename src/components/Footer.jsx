
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="mh-footer">
      <div className="container">
        <div className="footer-content">
          <Link className="mh-brand" to="/">
            MIGIB<span>HUB.</span>
          </Link>
          <p>Discover food. Explore flavors. Enjoy life.</p>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Migib Hub. All rights reserved.</span>
          <span>Made with a passion for food.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
