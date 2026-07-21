import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ user, setUser }) => {

  const navigate = useNavigate()

  const handleLogout = async () => {
    await axios.post("http://localhost:5000/api/v1/auth/logout")
    setUser(null)
    navigate('/')
  }

  return (
    <nav className="navbar bg-body-tertiary">
      <div className="container-fluid">
        <Link to="/" className="navbar-brand">
          Navbar
        </Link>
        {user ? (
          <button className="btn btn-secondary" onClick={handleLogout}>Logout</button>
        ) : (
          <div className="d-flex">
            <Link to="/login" className="btn btn-primary me-2">
              Login
            </Link>
            <Link to="/register" className="btn btn-primary">
              register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
