import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>

      <ul>

        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/teams">Teams</Link>
        </li>

        <li>
          <Link to="/players">Players</Link>
        </li>

        <li>
          <Link to="/contact">Contact</Link>
        </li>

      </ul>

    </nav>
  );
}

export default Navbar;