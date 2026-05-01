import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Tạo tài khoản</h2>
        <p>Bắt đầu tối ưu hóa doanh thu nhà xe cùng VEXEDAT</p>
        <form className="auth-form">
          <div className="form-group">
            <label>Họ và tên</label>
            <input type="text" placeholder="Nguyễn Văn A" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="name@company.com" />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input type="password" placeholder="Tối thiểu 8 ký tự" />
          </div>
          <div className="form-group">
            <label>Xác nhận mật khẩu</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-auth">Đăng ký tài khoản</button>
        </form>
        <p className="auth-footer">
          Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;