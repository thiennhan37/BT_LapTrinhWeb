import { Link } from 'react-router-dom';

const Login = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Chào mừng trở lại</h2>
        <p>Đăng nhập để quản lý hệ thống VEXEDAT của bạn</p>
        <form>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="name@company.com" />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-auth">Đăng nhập</button>
        </form>
        <p className="auth-footer">Chưa có tài khoản? <Link to="/register">Đăng ký ngay</Link></p>
      </div>
    </div>
  );
};

export default Login;