import React from 'react';

const Footer = () => {
  const scrollTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#111827', color: '#d1d5db' }}>
      {/* Top section */}
      <div className="max-w-screen-xl mx-auto px-4 pt-16 pb-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'linear-gradient(135deg, #f06e28, #d45a18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <svg width="24" height="24" viewBox="0 0 26 26" fill="none">
                  <path d="M3 13 C3 7, 8 2, 15 2 C22 2, 24 7, 23 12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M6 13 C6 9, 10 5, 15 5 C20 5, 22 9, 21 13" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
                  <circle cx="13" cy="18" r="4" fill="white"/>
                  <circle cx="13" cy="18" r="2" fill="#f06e28"/>
                </svg>
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 18, color: '#fff' }}>FPT Internet</div>
                <div style={{ fontSize: 11, color: '#9ca3af' }}>Lắp mạng WiFi TP.HCM</div>
              </div>
            </div>
            <p style={{ fontSize: 13.5, lineHeight: 1.8, color: '#9ca3af', marginBottom: 16 }}>
              Đại lý ủy quyền chính thức của FPT Telecom tại TP. Hồ Chí Minh. 
              Chuyên cung cấp dịch vụ lắp đặt Internet cáp quang tốc độ cao.
            </p>
            {/* Social */}
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { color: '#1877f2', letter: 'f', title: 'Facebook' },
                { color: '#0068ff', letter: 'Z', title: 'Zalo' },
                { color: '#ff0000', letter: '▶', title: 'YouTube' },
              ].map(s => (
                <a key={s.title} href="#" aria-label={s.title} style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: s.color, color: '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: 14, textDecoration: 'none',
                  transition: 'transform 0.2s, opacity 0.2s'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.opacity = '0.9'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.opacity = '1'; }}
                >
                  {s.letter}
                </a>
              ))}
            </div>
          </div>

          {/* Dịch vụ */}
          <div>
            <h4 style={{ fontWeight: 700, color: '#fff', fontSize: 15, marginBottom: 16 }}>Dịch Vụ</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['Internet Cá Nhân', '#packages'],
                ['Internet + Truyền Hình', '#packages'],
                ['Gói WiFi 6 LUX', '#packages'],
                ['Internet Doanh Nghiệp', '#packages'],
                ['Camera An Ninh FPT', '#packages'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} onClick={e => scrollTo(e, href)} style={{
                    color: '#9ca3af', fontSize: 13.5, textDecoration: 'none',
                    display: 'flex', alignItems: 'center', gap: 6,
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#f06e28'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#9ca3af'; }}
                  >
                    <span style={{ color: '#f06e28' }}>›</span> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ fontWeight: 700, color: '#fff', fontSize: 15, marginBottom: 16 }}>Hỗ Trợ</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                ['Về chúng tôi', '#'],
                ['Khuyến mãi', '#promo'],
                ['Quy trình lắp đặt', '#steps'],
                ['Câu hỏi thường gặp', '#'],
                ['Điều khoản dịch vụ', '#'],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} onClick={href.startsWith('#') ? e => scrollTo(e, href) : undefined} style={{
                    color: '#9ca3af', fontSize: 13.5, textDecoration: 'none',
                    display: 'flex', alignItems: 'center', gap: 6,
                    transition: 'color 0.2s'
                  }}
                  onMouseEnter={e => e.currentTarget.style.color = '#f06e28'}
                  onMouseLeave={e => e.currentTarget.style.color = '#9ca3af'}
                  >
                    <span style={{ color: '#f06e28' }}>›</span> {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontWeight: 700, color: '#fff', fontSize: 15, marginBottom: 16 }}>Liên Hệ</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 16, marginTop: 1 }}>📍</span>
                <span style={{ fontSize: 13, color: '#9ca3af', lineHeight: 1.6 }}>
                  123 Đường Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh
                </span>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 16 }}>📞</span>
                <a href="tel:19006600" style={{ fontSize: 13.5, color: '#f06e28', fontWeight: 700, textDecoration: 'none' }}>
                  1900 6600
                </a>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 16 }}>📱</span>
                <a href="tel:0901234567" style={{ fontSize: 13.5, color: '#9ca3af', textDecoration: 'none' }}>
                  0901 234 567
                </a>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 16 }}>✉️</span>
                <a href="mailto:info@fpthcm.vn" style={{ fontSize: 13.5, color: '#9ca3af', textDecoration: 'none' }}>
                  info@fpthcm.vn
                </a>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 16 }}>🕐</span>
                <span style={{ fontSize: 13, color: '#9ca3af' }}>7:00 – 22:00 (Tất cả các ngày)</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: '16px 16px' }}>
        <div className="max-w-screen-xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <p style={{ fontSize: 13, color: '#6b7280' }}>
            © 2026 FPT Internet HCM. Đại lý ủy quyền FPT Telecom. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 20 }}>
            <a href="#" style={{ fontSize: 12, color: '#6b7280', textDecoration: 'none' }}>
              Chính sách bảo mật
            </a>
            <a href="#" style={{ fontSize: 12, color: '#6b7280', textDecoration: 'none' }}>
              Điều khoản sử dụng
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
