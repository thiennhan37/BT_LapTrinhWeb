import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <div className="logo-icon">V</div>
          <span>VEXEDAT</span>
        </Link>
        
        <ul className="nav-links">
          <li><Link to="/">Trang chủ</Link></li>
          <li><Link to="/about">Giới thiệu</Link></li>
        </ul>

        <div className="nav-auth">
          <Link to="/login" className="btn-login-text">Login</Link>
          <Link to="/register" className="btn-register">Register</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;