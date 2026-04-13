import React, { useState, useEffect } from 'react';

const menuItems = [
  { label: 'Trang Chủ', href: '#hero' },
  { label: 'Gói Internet', href: '#packages' },
  { label: 'Khuyến Mãi', href: '#promo' },
  { label: 'Vì Sao Chọn FPT', href: '#why' },
  { label: 'Quy Trình', href: '#steps' },
  { label: 'Liên Hệ', href: '#contact' },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top bar */}
      <div style={{ background: '#003d80', padding: '6px 0' }}>
        <div className="max-w-screen-xl mx-auto px-4 flex items-center justify-between text-white text-sm">
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline opacity-80">📍 TP.HCM – Phục vụ 24/7</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="tel:19006600" className="flex items-center gap-1 hover:text-orange-300 transition font-semibold">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              1900 6600
            </a>
            <a href="https://zalo.me/0901234567" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:text-orange-300 transition">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11"/><text x="4" y="17" fill="#0068ff" fontSize="12" fontWeight="bold">Z</text></svg>
              Zalo
            </a>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        style={{
          position: 'sticky', top: 0, zIndex: 900,
          background: scrolled ? 'rgba(255,255,255,0.97)' : '#fff',
          boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.12)' : '0 1px 0 #eee',
          backdropFilter: 'blur(10px)',
          transition: 'box-shadow 0.3s'
        }}
      >
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" onClick={e => scrollTo(e, '#hero')} className="flex items-center gap-3 text-decoration-none">
            <div style={{
              width: 46, height: 46, borderRadius: 12,
              background: 'linear-gradient(135deg, #f06e28, #d45a18)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(240,110,40,0.4)'
            }}>
              <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                <path d="M3 13 C3 7, 8 2, 15 2 C22 2, 24 7, 23 12" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                <path d="M6 13 C6 9, 10 5, 15 5 C20 5, 22 9, 21 13" stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0.7"/>
                <circle cx="13" cy="18" r="4" fill="white"/>
                <circle cx="13" cy="18" r="2" fill="#f06e28"/>
              </svg>
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 20, color: '#f06e28', lineHeight: 1.1 }}>FPT Internet</div>
              <div style={{ fontSize: 11, color: '#666', fontWeight: 500 }}>Lắp mạng WiFi tại TP.HCM</div>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {menuItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                onClick={e => scrollTo(e, item.href)}
                style={{
                  fontSize: 14, fontWeight: 600, color: '#333',
                  textDecoration: 'none', padding: '6px 0',
                  borderBottom: '2px solid transparent',
                  transition: 'color 0.2s, border-color 0.2s'
                }}
                onMouseEnter={e => { e.target.style.color = '#f06e28'; e.target.style.borderBottomColor = '#f06e28'; }}
                onMouseLeave={e => { e.target.style.color = '#333'; e.target.style.borderBottomColor = 'transparent'; }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={e => scrollTo(e, '#contact')}
              className="hidden sm:block btn-cta btn-orange text-sm"
              style={{ padding: '10px 22px' }}
            >
              Đăng Ký Ngay
            </a>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg"
              style={{ background: '#f5f5f5', border: 'none', cursor: 'pointer' }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="#333" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M6 18L18 6M6 6l12 12"/>
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="#333" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div style={{ borderTop: '1px solid #eee', background: '#fff', padding: '8px 0' }}>
            {menuItems.map(item => (
              <a
                key={item.label}
                href={item.href}
                onClick={e => scrollTo(e, item.href)}
                className="block px-4 py-3 text-sm font-semibold"
                style={{ color: '#333', textDecoration: 'none', borderBottom: '1px solid #f5f5f5' }}
              >
                {item.label}
              </a>
            ))}
            <div className="px-4 py-3">
              <a href="#contact" onClick={e => scrollTo(e, '#contact')} className="btn-cta btn-orange w-full text-center block">
                Đăng Ký Ngay
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

export default Header;
