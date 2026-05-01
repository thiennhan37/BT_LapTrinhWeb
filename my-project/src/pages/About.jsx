const About = () => {
  return (
    <div className="about-page">
      <header className="about-header">
        <h1>Về Chúng Tôi</h1>
        <p>VEXEDAT - Người bạn đồng hành số hóa ngành vận tải</p>
      </header>

      <div className="about-grid">
        <div className="about-item">
          <div className="icon">🚀</div>
          <h3>Tầm nhìn</h3>
          <p>Trở thành nền tảng công nghệ quản lý vận tải hàng đầu, giúp mọi nhà xe tiếp cận công nghệ dễ dàng nhất.</p>
        </div>
        <div className="about-item">
          <div className="icon">💡</div>
          <h3>Sứ mệnh</h3>
          <p>Tối ưu hóa quy trình bán vé, quản lý nhân sự và giảm thiểu lãng phí chi phí vận hành cho doanh nghiệp.</p>
        </div>
        <div className="about-item">
          <div className="icon">🛡️</div>
          <h3>Giá trị cốt lõi</h3>
          <p>Minh bạch thông tin, bảo mật dữ liệu khách hàng và luôn đặt lợi ích của đối tác lên hàng đầu.</p>
        </div>
      </div>
    </div>
  );
};

export default About;