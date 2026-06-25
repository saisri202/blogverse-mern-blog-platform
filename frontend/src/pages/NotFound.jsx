import { Link } from "react-router-dom";
import { FaExclamationTriangle, FaHome } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="container">
      <div className="card empty-state">
        <FaExclamationTriangle className="notfound-icon" />

        <h1>404</h1>

        <h2>Oops! Page Not Found</h2>

        <p>
          The page you're looking for doesn't exist or may have been moved.
        </p>

        <Link to="/">
          <button className="home-btn">
  Back to Home
</button>
        </Link>
      </div>
    </div>
  );
}