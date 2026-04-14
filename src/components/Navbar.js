import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X, Globe } from 'lucide-react';
import { BRANCH_REGIONS } from '../hooks/useGeoRedirect';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  //{ label: 'Solutions', href: '#solutions' },
  //{ label: 'Platform', href: '#platform' },
  { label: 'Case Studies', href: '#case-studies' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [regionsOpen, setRegionsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      background: '#fff',
      borderBottom: scrolled ? '1px solid #e5e7eb' : '1px solid #f3f4f6',
      boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.07)' : 'none',
      position: 'sticky', top: 0, zIndex: 1000,
      transition: 'all 0.3s ease',
    }}>
      <div style={{
        maxWidth: '1200px', margin: '0 auto', padding: '0 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px',
      }}>
        <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <img src='/logo.png' alt='Timeline Telematics' style={{ height: '62px', width: 'auto' }} />
          
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="desktop-nav">
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} style={{
              padding: '7px 14px', fontSize: '13.5px',
              fontFamily: 'Poppins, sans-serif', fontWeight: '500',
              color: '#4b5563', borderRadius: '7px', textDecoration: 'none', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.color = '#E8312A'; e.currentTarget.style.background = '#fef2f2'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#4b5563'; e.currentTarget.style.background = 'transparent'; }}
            >{link.label}</a>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ position: 'relative' }}
            onMouseEnter={() => setRegionsOpen(true)}
            onMouseLeave={() => setRegionsOpen(false)}
          >
            <button style={{
              display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 12px',
              background: 'transparent', border: '1.5px solid #e5e7eb', borderRadius: '8px',
              fontSize: '13px', fontWeight: '600', fontFamily: 'Poppins, sans-serif',
              color: '#4b5563', cursor: 'pointer', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = '#E8312A'; e.currentTarget.style.color = '#E8312A'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = '#4b5563'; }}
            ><Globe size={13} /> Global <ChevronDown size={11} /></button>
            {regionsOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 6px)', right: 0,
                background: '#fff', border: '1px solid #e5e7eb',
                borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)',
                minWidth: '210px', padding: '8px', zIndex: 1001,
              }}>
                <div style={{ padding: '4px 12px 8px', fontSize: '10px', fontWeight: '700', color: '#9ca3af', letterSpacing: '1px', textTransform: 'uppercase' }}>Select Region</div>
                {BRANCH_REGIONS.map(r => (
                  <a key={r.code} href={r.href} style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '9px 12px', borderRadius: '8px', fontSize: '13px',
                    fontWeight: '500', color: '#374151', textDecoration: 'none', transition: 'all 0.15s',
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ fontSize: '20px' }}>{r.flag}</span>
                    <div>
                      <div style={{ fontWeight: '600', fontSize: '13px', color: '#111' }}>{r.name}</div>
                      <div style={{ fontSize: '11px', color: '#9ca3af' }}>{r.domain}</div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a href="#contact" style={{
            background: '#E8312A', color: '#fff', padding: '9px 20px', borderRadius: '8px',
            fontSize: '13.5px', fontWeight: '700', fontFamily: 'Poppins, sans-serif',
            textDecoration: 'none', transition: 'all 0.2s', whiteSpace: 'nowrap',
          }}
            onMouseEnter={e => { e.currentTarget.style.background = '#c72a23'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = '#E8312A'; e.currentTarget.style.transform = 'translateY(0)'; }}
          >Talk to Expert</a>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="mob-btn" style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#374151' }}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div style={{ background: '#fff', borderTop: '1px solid #f3f4f6', padding: '12px 24px 20px' }}>
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} style={{
              display: 'block', padding: '11px 0', fontSize: '15px', fontWeight: '600',
              fontFamily: 'Poppins, sans-serif', color: '#374151',
              borderBottom: '1px solid #f3f4f6', textDecoration: 'none',
            }}>{link.label}</a>
          ))}
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {BRANCH_REGIONS.map(r => (
              <a key={r.code} href={r.href} style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '9px 0',
                fontSize: '14px', fontWeight: '500', fontFamily: 'Poppins, sans-serif',
                color: '#374151', textDecoration: 'none',
              }}>
                {r.flag} {r.name}
                <span style={{ marginLeft: 'auto', fontSize: '11px', color: '#9ca3af' }}>{r.domain}</span>
              </a>
            ))}
          </div>
        </div>
      )}
      <style>{`@media(max-width:900px){.desktop-nav{display:none!important}.mob-btn{display:flex!important}}`}</style>
    </nav>
  );
};
export default Navbar;