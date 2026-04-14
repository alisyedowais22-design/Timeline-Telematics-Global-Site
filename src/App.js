import React from 'react';
import TopBar from './components/TopBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import Regions from './components/Regions';
import Industries from './components/Industries';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import GeoRedirectBanner from './components/GeoRedirectBanner';
import { useGeoRedirect } from './hooks/useGeoRedirect';

function App() {
  const { country, loading, redirected } = useGeoRedirect();

  // If redirecting, show a brief loading state
  if (redirected) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#ffffff',
        flexDirection: 'column',
        gap: '20px',
        fontFamily: 'Barlow, sans-serif',
      }}>
        <div style={{
          width: '50px',
          height: '50px',
          background: 'linear-gradient(135deg, #E8312A, #c72a23)',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: '900',
          fontSize: '20px',
          fontFamily: 'Barlow Condensed, sans-serif',
        }}>TT</div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontWeight: '700', fontSize: '18px', color: '#111827' }}>Redirecting to your regional site...</div>
          <div style={{ color: '#9ca3af', fontSize: '14px', marginTop: '6px' }}>Timeline Telematics Global</div>
        </div>
        <div style={{
          width: '200px',
          height: '3px',
          background: '#f3f4f6',
          borderRadius: '999px',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            background: '#E8312A',
            borderRadius: '999px',
            animation: 'loading 0.8s ease-in-out forwards',
          }} />
        </div>
        <style>{`
          @keyframes loading {
            from { width: 0%; }
            to { width: 100%; }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div>
      {/* Geo-detect banner */}
      {!loading && <GeoRedirectBanner country={country} redirected={redirected} />}

      {/* Top contact bar */}
      <TopBar />

      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content */}
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Case Studies */}
        <CaseStudies />

        {/* 4. Industries */}
        <Industries />

        {/* 5. Regional Sites */}
        <Regions />

        {/* 6. CTA */}
        <CTABanner />
      </main>

      {/* Footer */}
      <Footer />

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/923111122883"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          position: 'fixed',
          bottom: '28px',
          right: '28px',
          width: '56px',
          height: '56px',
          background: '#25D366',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37,211,102,0.4)',
          zIndex: 9999,
          transition: 'all 0.25s',
          textDecoration: 'none',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform = 'scale(1.1)';
          e.currentTarget.style.boxShadow = '0 8px 30px rgba(37,211,102,0.5)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform = 'scale(1)';
          e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.4)';
        }}
      >
        {/* WhatsApp icon SVG */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}

export default App;