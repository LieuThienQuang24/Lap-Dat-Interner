import React, { useState } from 'react';

/* ===== DATA ===== */
const PACKAGES = {
  'ca-nhan': [
    {
      id: 'p1', name: 'Super Light', speed: '100 Mbps',
      price: '165.000', oldPrice: '220.000',
      features: ['Hỗ trợ 3–5 thiết bị', 'Phù hợp cá nhân', 'Miễn phí modem WiFi', 'Hỗ trợ 24/7'],
      color: '#2196F3', featured: false,
    },
    {
      id: 'p2', name: 'Super Basic', speed: '200 Mbps',
      price: '210.000', oldPrice: '275.000',
      features: ['Hỗ trợ 5–7 thiết bị', 'Phù hợp gia đình nhỏ', 'Miễn phí modem WiFi', 'Hỗ trợ 24/7'],
      color: '#f06e28', featured: true,
    },
    {
      id: 'p3', name: 'Super NetPlus', speed: '300 Mbps',
      price: '250.000', oldPrice: '330.000',
      features: ['Hỗ trợ 8–10 thiết bị', 'Gia đình đông người', 'Miễn phí modem WiFi', 'Hỗ trợ 24/7'],
      color: '#9c27b0', featured: false,
    },
    {
      id: 'p4', name: 'Super Net', speed: '500 Mbps',
      price: '280.000', oldPrice: '380.000',
      features: ['Hỗ trợ 10+ thiết bị', 'Chơi game, stream 4K', 'Miễn phí modem WiFi', 'Hỗ trợ 24/7'],
      color: '#e91e63', featured: false,
    },
  ],
  'truyen-hinh': [
    {
      id: 't1', name: 'Combo TV 100Mbps', speed: '100 Mbps',
      price: '250.000', oldPrice: '350.000',
      features: ['100+ kênh truyền hình', 'Giải trí HD', 'Miễn phí đầu thu FPT Play Box', 'Cổng HDMI 4K'],
      color: '#009688', featured: false,
    },
    {
      id: 't2', name: 'Combo TV 200Mbps', speed: '200 Mbps',
      price: '310.000', oldPrice: '410.000',
      features: ['200+ kênh truyền hình', 'Phim HBO, K+', 'Miễn phí đầu thu FPT Play Box', 'Hỗ trợ 4K Ultra HD'],
      color: '#f06e28', featured: true,
    },
    {
      id: 't3', name: 'Combo TV VIP', speed: '500 Mbps',
      price: '420.000', oldPrice: '560.000',
      features: ['300+ kênh HD quốc tế', 'Gói phim cao cấp', 'FPT Play Box 4K', 'Ưu tiên hỗ trợ VIP'],
      color: '#ff5722', featured: false,
    },
  ],
  'wifi6': [
    {
      id: 'w1', name: 'LUX S WiFi 6', speed: '200 Mbps',
      price: '299.000', oldPrice: '399.000',
      features: ['WiFi 6 – tốc độ vượt trội', 'Router AX1500', 'Bao phủ 80m²', 'Latency cực thấp'],
      color: '#3f51b5', featured: false,
    },
    {
      id: 'w2', name: 'LUX M WiFi 6', speed: '500 Mbps',
      price: '389.000', oldPrice: '499.000',
      features: ['WiFi 6 AX3000', 'Bao phủ 150m²', 'Lên đến 50 thiết bị', 'MU-MIMO & OFDMA'],
      color: '#f06e28', featured: true,
    },
    {
      id: 'w3', name: 'LUX X WiFi 6E', speed: '1 Gbps',
      price: '499.000', oldPrice: '650.000',
      features: ['WiFi 6E – băng tần 6GHz', 'Router AX6000', 'Bao phủ 250m²', 'Chuẩn tương lai'],
      color: '#673ab7', featured: false,
    },
  ],
};

const BENEFITS = [
  { icon: '⚡', title: 'Tốc độ cao, ổn định', desc: 'Đường truyền cáp quang thực, không chia sẻ băng thông.' },
  { icon: '🔧', title: 'Miễn phí lắp đặt', desc: 'Kỹ thuật viên lành nghề lắp đặt tận nơi, hoàn toàn miễn phí.' },
  { icon: '🛡️', title: 'Cam kết chất lượng', desc: 'Đảm bảo 99.9% thời gian hoạt động, bồi thường nếu mất kết nối.' },
  { icon: '📞', title: 'Hỗ trợ 24/7', desc: 'Tổng đài kỹ thuật hỗ trợ 24 giờ mỗi ngày, 7 ngày mỗi tuần.' },
  { icon: '🎁', title: 'Nhiều ưu đãi hấp dẫn', desc: 'Tặng tháng dùng thử, quà tặng khi đăng ký mới hàng tháng.' },
  { icon: '🌐', title: 'Vùng phủ sóng rộng', desc: 'Phủ sóng toàn bộ TP.HCM và các quận huyện lân cận.' },
];

const STEPS = [
  { num: 1, title: 'Liên hệ tư vấn', desc: 'Gọi hotline hoặc điền form để được tư vấn gói phù hợp.' },
  { num: 2, title: 'Xác nhận đơn hàng', desc: 'Kỹ thuật viên liên hệ xác nhận thông tin và hẹn lịch.' },
  { num: 3, title: 'Lắp đặt tận nơi', desc: 'Đội ngũ kỹ thuật đến lắp đặt trong 1–2 ngày làm việc.' },
  { num: 4, title: 'Kích hoạt & sử dụng', desc: 'Kết nối WiFi ngay sau khi lắp đặt hoàn tất.' },
];

/* ===== PACKAGE CARD ===== */
function PackageCard({ pkg }) {
  return (
    <div className={`pkg-card p-6 flex flex-col gap-4 ${pkg.featured ? 'featured' : ''}`}>
      <div>
        <span className="speed-badge">{pkg.speed}</span>
        <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: 12, color: '#222' }}>{pkg.name}</h3>
      </div>

      <div>
        <div style={{ fontSize: 13, color: '#999', textDecoration: 'line-through', marginBottom: 2 }}>
          {pkg.oldPrice}đ/tháng
        </div>
        <div className="price-tag">
          {pkg.price}<sub>đ/tháng</sub>
        </div>
      </div>

      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, flexGrow: 1 }}>
        {pkg.features.map((f, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#444' }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <circle cx="8" cy="8" r="8" fill={pkg.color} opacity="0.12"/>
              <path d="M4.5 8l2.5 2.5 4.5-5" stroke={pkg.color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {f}
          </li>
        ))}
      </ul>

      <button
        className="btn-cta w-full"
        style={{
          background: `linear-gradient(135deg, ${pkg.color}, ${pkg.color}cc)`,
          color: '#fff', textAlign: 'center', marginTop: 8,
          boxShadow: `0 4px 14px ${pkg.color}44`
        }}
        onClick={() => {
          document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        Đăng Ký Gói Này
      </button>
    </div>
  );
}

/* ===== FLOATING MENU ===== */
function FloatingMenu() {
  const [open, setOpen] = useState(false);

  const navItems = [
    { icon: '🏠', label: 'Trang Chủ', href: '#hero' },
    { icon: '📦', label: 'Gói Internet', href: '#packages' },
    { icon: '🎁', label: 'Khuyến Mãi', href: '#promo' },
    { icon: '⭐', label: 'Vì Sao Chọn Chúng Tôi', href: '#why' },
    { icon: '📋', label: 'Quy Trình Lắp Đặt', href: '#steps' },
    { icon: '📞', label: 'Liên Hệ', href: '#contact' },
  ];

  const go = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      {/* Menu panel */}
      <div className={`floating-menu-panel ${open ? 'open' : 'close'}`}>
        <div className="floating-menu-header">
          <span>📡 MENU NHANH</span>
        </div>
        {navItems.map(item => (
          <a
            key={item.label}
            href={item.href}
            className="floating-menu-item"
            onClick={e => go(e, item.href)}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            {item.label}
            <svg className="ml-auto" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4l4 4-4 4" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        ))}
        <div style={{ padding: '12px 18px', background: '#fff8f4' }}>
          <a href="tel:19006600" style={{
            display: 'flex', alignItems: 'center', gap: 8,
            color: '#f06e28', fontWeight: 700, fontSize: 15, textDecoration: 'none'
          }}>
            <svg width="18" height="18" fill="#f06e28" viewBox="0 0 24 24">
              <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
            </svg>
            Hotline: 1900 6600
          </a>
        </div>
      </div>

      {/* Toggle button */}
      <button
        className="floating-menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle floating menu"
        title="Menu nhanh"
      >
        {open ? (
          <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M6 18L18 6M6 6l12 12" strokeLinecap="round"/>
          </svg>
        ) : (
          <svg width="22" height="22" fill="none" stroke="white" strokeWidth="2.5" viewBox="0 0 24 24">
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round"/>
          </svg>
        )}
      </button>

      {/* Right side float contacts */}
      <div className="float-contact">
        <a href="tel:19006600" className="float-btn float-btn-call" title="Gọi ngay" aria-label="Gọi hotline">
          <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
          </svg>
        </a>
        <a href="https://zalo.me/19006600" target="_blank" rel="noreferrer" className="float-btn float-btn-zalo" title="Chat Zalo" aria-label="Zalo">
          <svg width="24" height="24" viewBox="0 0 50 50" fill="white">
            <text y="38" fontSize="38" fontWeight="bold" fontFamily="Arial">Z</text>
          </svg>
        </a>
      </div>
    </>
  );
}

/* ===== CONTACT FORM ===== */
function ContactForm() {
  const [form, setForm] = useState({ name: '', phone: '', address: '', pkg: '', note: '' });
  const [sent, setSent] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.phone) return;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="consult-form p-8 text-center">
        <div style={{ fontSize: 60, marginBottom: 16 }}>✅</div>
        <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#333', marginBottom: 8 }}>Đăng ký thành công!</h3>
        <p style={{ color: '#666', lineHeight: 1.7 }}>
          Cảm ơn <strong>{form.name}</strong>! Nhân viên sẽ liên hệ số <strong>{form.phone}</strong> trong vòng 30 phút.
        </p>
        <button
          className="btn-cta btn-orange mt-6"
          onClick={() => setSent(false)}
        >Đăng ký thêm</button>
      </div>
    );
  }

  return (
    <form className="consult-form p-8" onSubmit={submit}>
      <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#222', marginBottom: 4 }}>
        🎯 Đăng Ký Tư Vấn Miễn Phí
      </h3>
      <p style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>
        Điền thông tin bên dưới – nhân viên liên hệ trong 30 phút
      </p>

      <div className="flex flex-col gap-4">
        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>
            Họ và tên <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            className="form-input"
            type="text" name="name"
            placeholder="Nguyễn Văn A"
            value={form.name} onChange={handle}
            required
          />
        </div>

        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>
            Số điện thoại <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            className="form-input"
            type="tel" name="phone"
            placeholder="0901 234 567"
            value={form.phone} onChange={handle}
            required
          />
        </div>

        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>
            Địa chỉ lắp đặt
          </label>
          <input
            className="form-input"
            type="text" name="address"
            placeholder="Số nhà, đường, quận/huyện..."
            value={form.address} onChange={handle}
          />
        </div>

        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>
            Gói dịch vụ quan tâm
          </label>
          <select className="form-input" name="pkg" value={form.pkg} onChange={handle}
            style={{ appearance: 'auto', background: '#fff' }}>
            <option value="">-- Chọn gói --</option>
            <option value="super-light">Super Light – 100Mbps – 165.000đ</option>
            <option value="super-basic">Super Basic – 200Mbps – 210.000đ</option>
            <option value="super-netplus">Super NetPlus – 300Mbps – 250.000đ</option>
            <option value="super-net">Super Net – 500Mbps – 280.000đ</option>
            <option value="combo-tv">Combo Internet + TV</option>
            <option value="wifi6">Gói WiFi 6 LUX</option>
          </select>
        </div>

        <div>
          <label style={{ fontSize: 13, fontWeight: 600, color: '#444', display: 'block', marginBottom: 6 }}>
            Ghi chú
          </label>
          <textarea
            className="form-input"
            name="note" rows={3}
            placeholder="Yêu cầu thêm, thời gian rảnh liên hệ..."
            value={form.note} onChange={handle}
            style={{ resize: 'vertical' }}
          />
        </div>

        <button type="submit" className="btn-cta btn-orange w-full" id="btn-submit-form">
          🚀 Gửi Đăng Ký Ngay
        </button>
        <p style={{ fontSize: 12, color: '#aaa', textAlign: 'center' }}>
          Thông tin của bạn được bảo mật tuyệt đối
        </p>
      </div>
    </form>
  );
}

/* ===== MAIN HOME ===== */
function Home() {
  const [activeTab, setActiveTab] = useState('ca-nhan');

  const tabs = [
    { key: 'ca-nhan', label: '🏠 Internet Cá Nhân' },
    { key: 'truyen-hinh', label: '📺 Internet + Truyền Hình' },
    { key: 'wifi6', label: '⚡ WiFi 6 LUX' },
  ];

  return (
    <>
      {/* FLOATING MENU */}
      <FloatingMenu />

      {/* ===== HERO ===== */}
      <section id="hero" className="hero-banner py-20 px-4">
        <div className="max-w-screen-xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <div style={{
                display: 'inline-block', background: 'rgba(255,255,255,0.15)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 50, padding: '6px 18px', fontSize: 13,
                color: '#ffe0b2', fontWeight: 600, marginBottom: 20, backdropFilter: 'blur(4px)'
              }}>
                🔥 Ưu đãi tháng 4/2026 – Giảm đến 30%
              </div>

              <h1 style={{
                fontSize: 'clamp(2rem, 5vw, 3.2rem)',
                fontWeight: 900, color: '#fff', lineHeight: 1.2,
                marginBottom: 20, textShadow: '0 2px 8px rgba(0,0,0,0.2)'
              }}>
                Lắp Mạng WiFi <span style={{ color: '#ffb74d' }}>FPT</span><br/>
                Tốc Độ Cao Tại<br/>
                <span style={{ color: '#81d4fa' }}>TP. Hồ Chí Minh</span>
              </h1>

              <p style={{
                color: 'rgba(255,255,255,0.85)', fontSize: 16,
                lineHeight: 1.8, marginBottom: 32, maxWidth: 520
              }}>
                Cáp quang FPT tốc độ cao, ổn định 24/7. Lắp đặt nhanh trong ngày,
                miễn phí thiết bị, hỗ trợ tận nơi. Đăng ký hôm nay – nhận ngay ưu đãi!
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  className="btn-cta"
                  onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    background: 'linear-gradient(135deg, #f06e28, #d45a18)',
                    color: '#fff', boxShadow: '0 4px 20px rgba(240,110,40,0.5)'
                  }}
                  id="btn-hero-register"
                >
                  🎯 Đăng Ký Lắp Ngay
                </button>
                <a href="tel:19006600" className="btn-cta btn-outline-orange"
                  style={{
                    border: '2px solid rgba(255,255,255,0.6)', color: '#fff',
                    backdropFilter: 'blur(4px)', background: 'rgba(255,255,255,0.1)'
                  }}
                  id="btn-hero-call"
                >
                  📞 Gọi 1900 6600
                </a>
              </div>

              {/* Stats */}
              <div className="flex flex-wrap gap-8 mt-10">
                {[['500.000+', 'Khách hàng'], ['99.9%', 'Uptime'], ['24/7', 'Hỗ trợ'], ['< 24h', 'Lắp đặt']].map(([val, lbl]) => (
                  <div key={lbl}>
                    <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#fff' }}>{val}</div>
                    <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.7)', marginTop: 2 }}>{lbl}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Contact form */}
            <div id="contact" className="animate-fadeIn" style={{ animationDelay: '0.2s' }}>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROMO BANNER ===== */}
      <section id="promo" style={{ background: 'linear-gradient(90deg, #ff6b35, #f06e28, #ff8c00)', padding: '20px 16px' }}>
        <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span style={{ fontSize: 32 }}>🎉</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>
                THÁNG 4 – ƯU ĐÃI KHỦNG
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.9)' }}>
                Miễn phí 2 tháng cước + Tặng modem WiFi khi đăng ký trước 30/04/2026
              </div>
            </div>
          </div>
          <button
            onClick={() => document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' })}
            style={{
              background: '#fff', color: '#f06e28',
              fontWeight: 700, padding: '10px 24px', borderRadius: 50,
              border: 'none', cursor: 'pointer', fontSize: 14,
              boxShadow: '0 4px 16px rgba(0,0,0,0.2)', transition: 'transform 0.2s'
            }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.04)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
            id="btn-promo-view"
          >
            Xem Gói Ngay →
          </button>
        </div>
      </section>

      {/* ===== PACKAGES ===== */}
      <section id="packages" style={{ padding: '80px 16px', background: '#fafafa' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Bảng Giá <span>Gói Cước</span></h2>
            <p className="section-subtitle mt-3">
              Lựa chọn gói phù hợp với nhu cầu và ngân sách của bạn
            </p>

            {/* Tabs */}
            <div className="flex justify-center flex-wrap gap-3 mt-8">
              {tabs.map(tab => (
                <button
                  key={tab.key}
                  className={`tab-btn ${activeTab === tab.key ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.key)}
                  id={`tab-${tab.key}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cards grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {PACKAGES[activeTab].map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>

          <p style={{ textAlign: 'center', color: '#888', fontSize: 13, marginTop: 24 }}>
            * Giá chưa bao gồm VAT. Áp dụng cho hợp đồng 12 tháng.
          </p>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section id="why" style={{ padding: '80px 16px', background: '#fff' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Tại Sao Chọn <span>FPT Internet?</span></h2>
            <p className="section-subtitle mt-3">
              Hàng triệu gia đình tin tưởng – chất lượng nói lên tất cả
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {BENEFITS.map((b, i) => (
              <div key={i} className="flex gap-4 p-6 rounded-2xl"
                style={{
                  border: '1.5px solid #f0f0f0', background: '#fff',
                  transition: 'box-shadow 0.3s, border-color 0.3s, transform 0.3s',
                  cursor: 'default'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = '0 12px 30px rgba(240,110,40,0.12)';
                  e.currentTarget.style.borderColor = '#f06e28';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = '#f0f0f0';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div className="benefit-icon">
                  <span style={{ fontSize: 26 }}>{b.icon}</span>
                </div>
                <div>
                  <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#222', marginBottom: 6 }}>{b.title}</h3>
                  <p style={{ fontSize: 13.5, color: '#666', lineHeight: 1.7 }}>{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== STEPS ===== */}
      <section id="steps" style={{ padding: '80px 16px', background: 'linear-gradient(135deg, #fff8f4, #fff3e8)' }}>
        <div className="max-w-screen-xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="section-title">Quy Trình <span>Lắp Đặt</span></h2>
            <p className="section-subtitle mt-3">
              Chỉ 4 bước đơn giản – Có mạng trong ngày
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => (
              <div key={i} style={{ textAlign: 'center', position: 'relative' }}>
                {/* Connector line */}
                {i < STEPS.length - 1 && (
                  <div style={{
                    position: 'absolute', top: 24, left: '70%', width: '60%',
                    height: 2, background: 'linear-gradient(90deg, #f06e28, #ffb74d)',
                    display: 'block'
                  }} className="hidden lg:block" />
                )}
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #f06e28, #d45a18)',
                  color: '#fff', fontWeight: 900, fontSize: 22,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 16px',
                  boxShadow: '0 6px 20px rgba(240,110,40,0.4)'
                }}>
                  {step.num}
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#222', marginBottom: 8 }}>{step.title}</h3>
                <p style={{ fontSize: 13.5, color: '#666', lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              className="btn-cta btn-orange"
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
              id="btn-step-cta"
              style={{ fontSize: 15, padding: '14px 40px' }}
            >
              🚀 Đăng Ký Lắp Đặt Ngay
            </button>
          </div>
        </div>
      </section>

      {/* ===== COVERAGE ===== */}
      <section style={{ padding: '80px 16px', background: '#005ba1' }}>
        <div className="max-w-screen-xl mx-auto text-center">
          <h2 style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', marginBottom: 12 }}>
            Vùng Phủ Sóng <span style={{ color: '#ffb74d' }}>Tại TP.HCM</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, marginBottom: 40 }}>
            Hiện đang phục vụ tất cả các quận huyện tại TP. Hồ Chí Minh
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Quận 1','Quận 2','Quận 3','Quận 4','Quận 5','Quận 6','Quận 7','Quận 8',
              'Quận 9','Quận 10','Quận 11','Quận 12','Bình Thạnh','Gò Vấp','Phú Nhuận',
              'Tân Bình','Tân Phú','Bình Tân','Thủ Đức','Củ Chi','Hóc Môn','Bình Chánh',
              'Nhà Bè','Cần Giờ'
            ].map(q => (
              <span key={q} style={{
                background: 'rgba(255,255,255,0.12)', color: '#fff',
                borderRadius: 50, padding: '6px 16px', fontSize: 13,
                fontWeight: 500, border: '1px solid rgba(255,255,255,0.25)',
                transition: 'background 0.2s', cursor: 'default'
              }}
              onMouseEnter={e => e.target.style.background = 'rgba(255,255,255,0.25)'}
              onMouseLeave={e => e.target.style.background = 'rgba(255,255,255,0.12)'}
              >
                {q}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
