import logo from '../assets/VeXeDat_Logo.png'
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-hero">
      <div className="hero-left">
        <h1 className="hero-title">HỆ THỐNG WEBSITE NHÀ XE <br /><span>VEXEDAT</span></h1>
        <p className="hero-stats">
          Giúp nhà xe tăng <strong>30% doanh thu</strong> và <strong>giảm 20% chi phí</strong>...
        </p>
        <Link to="/register" className="btn-register">Register now</Link>
      </div>
      
      <div className="hero-right">
        {/* Phần khung Logo tròn bạn yêu cầu */}
        <div className="logo-circle-container">
          <img 
            src={logo} 
            alt="Vexedat Logo" 
            className="logo-img-cover"
          />
        </div>
        
        {/* Họa tiết chấm bi trang trí */}
        <div className="dot-pattern"></div>
      </div>
    </div>
  );
};

export default Home;