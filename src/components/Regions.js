import React from 'react';
import { ArrowRight, Globe } from 'lucide-react';
import { BRANCH_REGIONS } from '../hooks/useGeoRedirect';

const REGION_DETAILS = {
  PK: {
    description: 'Pakistan\'s leading fleet management platform. Serving logistics, oil & gas, government, and enterprise fleets across all provinces.',
    features: ['Urdu Support', 'NTRC Compliance', 'Local Support Team', 'PKR Billing'],
    stats: '8,000+ fleets tracked',
  },
  AE: {
    description: 'Purpose-built for Gulf region operations. Full compliance with UAE RTA and KSA MOT regulations for all fleet types.',
    features: ['Arabic Interface', 'RTA Compliant', 'Gulf-wide Coverage', 'AED / SAR Billing'],
    stats: '12,000+ fleets tracked',
  },
  EU: {
    description: 'GDPR-compliant fleet intelligence for European operations. Full tachograph integration and cross-border monitoring across 27+ countries.',
    features: ['GDPR Compliant', 'Tachograph Integration', 'Multi-language', 'EUR Billing'],
    stats: '5,000+ fleets tracked',
  },
};

const Regions = () => (
  <section id="regions" style={{
    background: '#1a1a2e',
    padding: '100px 24px',
    position: 'relative',
    overflow: 'hidden',
  }}>
    {/* Background dots */}
    <div style={{
      position: 'absolute',
      inset: 0,
      backgroundImage: 'radial-gradient(circle, rgba(232,49,42,0.15) 1px, transparent 1px)',
      backgroundSize: '32px 32px',
      zIndex: 0,
    }} />

    <div style={{ maxWidth: '1280px', margin: '0 auto', position: 'relative', zIndex: 1 }}>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '64px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(232,49,42,0.15)',
          color: '#fca5a5',
          fontSize: '12px',
          fontWeight: '700',
          padding: '4px 14px',
          borderRadius: '999px',
          letterSpacing: '1.5px',
          textTransform: 'uppercase',
          marginBottom: '16px',
        }}>
          <Globe size={12} /> Global Presence
        </div>
        <h2 style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: '800',
          color: '#ffffff',
          marginBottom: '16px',
        }}>
          One Platform,<br />
          <span style={{ color: '#E8312A' }}>Three Regions</span>
        </h2>
        <p style={{
          color: '#9ca3af',
          fontSize: '17px',
          maxWidth: '500px',
          margin: '0 auto',
          lineHeight: '1.7',
        }}>
          Localized platforms built for each region — same powerful technology, tailored for your market.
        </p>
      </div>

      {/* Region Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '28px',
      }}>
        {BRANCH_REGIONS.map(region => {
          const details = REGION_DETAILS[region.code];
          return (
            <div key={region.code} style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '20px',
              padding: '36px',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
                e.currentTarget.style.borderColor = 'rgba(232,49,42,0.4)';
                e.currentTarget.style.transform = 'translateY(-6px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Flag & Name */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
                <span style={{ fontSize: '40px' }}>{region.flag}</span>
                <div>
                  <div style={{
                    fontFamily: 'Poppins, sans-serif',
                    fontWeight: '800',
                    fontSize: '22px',
                    color: '#ffffff',
                  }}>{region.name}</div>
                  <div style={{ color: '#E8312A', fontSize: '13px', fontWeight: '600' }}>{region.domain}</div>
                </div>
              </div>

              <p style={{
                color: '#9ca3af',
                fontSize: '14.5px',
                lineHeight: '1.65',
                marginBottom: '24px',
              }}>{details.description}</p>

              {/* Features */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                {details.features.map(f => (
                  <span key={f} style={{
                    background: 'rgba(232,49,42,0.1)',
                    border: '1px solid rgba(232,49,42,0.2)',
                    color: '#fca5a5',
                    fontSize: '11px',
                    fontWeight: '600',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    letterSpacing: '0.3px',
                  }}>{f}</span>
                ))}
              </div>

              {/* Stats */}
              <div style={{
                background: 'rgba(232,49,42,0.08)',
                borderRadius: '8px',
                padding: '12px 16px',
                marginBottom: '24px',
              }}>
                <span style={{ color: '#E8312A', fontWeight: '800', fontSize: '16px', fontFamily: 'Poppins, sans-serif' }}>
                  {details.stats}
                </span>
              </div>

              {/* CTA */}
              <a href={region.href} style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '14px',
                textDecoration: 'none',
                transition: 'gap 0.2s',
              }}
                onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                onMouseLeave={e => e.currentTarget.style.gap = '6px'}
              >
                Visit {region.name} Site <ArrowRight size={15} />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  </section>
);

export default Regions;
