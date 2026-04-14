import React, { useState } from 'react';
import { ArrowRight, MapPin, TrendingUp } from 'lucide-react';
import { CASE_STUDIES } from '../data/content';

const FILTERS = ['All', 'Pakistan', 'UAE', 'Europe'];

const CaseStudies = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? CASE_STUDIES
    : CASE_STUDIES.filter(c => c.region === activeFilter);

  return (
    <section id="case-studies" style={{
      background: '#ffffff',
      padding: '100px 24px',
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '48px',
          flexWrap: 'wrap',
          gap: '24px',
        }}>
          <div>
            <div style={{
              display: 'inline-block',
              background: '#fef2f2',
              color: '#E8312A',
              fontSize: '12px',
              fontWeight: '700',
              padding: '4px 14px',
              borderRadius: '999px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}>
              Case Studies
            </div>
            <h2 style={{
              fontFamily: 'Poppins, sans-serif',
              fontSize: 'clamp(30px, 4vw, 50px)',
              fontWeight: '800',
              color: '#111827',
              lineHeight: '1.1',
            }}>
              Real Results,<br />
              <span style={{ color: '#E8312A' }}>Real Customers</span>
            </h2>
          </div>
          <p style={{
            color: '#6b7280',
            fontSize: '16px',
            maxWidth: '360px',
            lineHeight: '1.6',
          }}>
            See how fleet operators across the globe are transforming their operations with Timeline Telematics.
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '40px',
          flexWrap: 'wrap',
        }}>
          {FILTERS.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: '8px 20px',
              borderRadius: '999px',
              fontSize: '13.5px',
              fontWeight: '700',
              cursor: 'pointer',
              transition: 'all 0.2s',
              border: activeFilter === f ? 'none' : '1.5px solid #e5e7eb',
              background: activeFilter === f ? '#E8312A' : '#ffffff',
              color: activeFilter === f ? '#ffffff' : '#374151',
              boxShadow: activeFilter === f ? '0 4px 15px rgba(232,49,42,0.3)' : 'none',
            }}>
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '28px',
        }}>
          {filtered.map((cs) => (
            <div key={cs.id} style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid #e5e7eb',
              background: '#ffffff',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
              onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 45px rgba(0,0,0,0.1)';
                e.currentTarget.style.borderColor = '#fca5a5';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}
            >
              {/* Top accent bar */}
              <div style={{ height: '4px', background: cs.color }} />

              {/* Content */}
              <div style={{ padding: '28px' }}>
                {/* Tag row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                  <span style={{
                    background: '#f3f4f6',
                    color: '#374151',
                    fontSize: '11px',
                    fontWeight: '700',
                    padding: '3px 10px',
                    borderRadius: '999px',
                    letterSpacing: '0.5px',
                  }}>{cs.tag}</span>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    color: '#9ca3af',
                    fontSize: '12px',
                    fontWeight: '500',
                  }}>
                    <MapPin size={11} />
                    {cs.flag} {cs.region}
                  </div>
                </div>

                {/* Company name */}
                <h3 style={{
                  fontFamily: 'Poppins, sans-serif',
                  fontWeight: '800',
                  fontSize: '19px',
                  color: '#111827',
                  marginBottom: '6px',
                }}>{cs.company}</h3>
                <p style={{
                  color: '#9ca3af',
                  fontSize: '13px',
                  fontWeight: '500',
                  marginBottom: '16px',
                }}>{cs.industry}</p>

                {/* Description */}
                <p style={{
                  color: '#6b7280',
                  fontSize: '14px',
                  lineHeight: '1.65',
                  marginBottom: '24px',
                }}>{cs.desc}</p>

                {/* Results */}
                <div style={{
                  background: '#f9fafb',
                  borderRadius: '10px',
                  padding: '16px',
                  display: 'flex',
                  gap: '16px',
                  marginBottom: '20px',
                }}>
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '4px',
                      color: '#E8312A',
                      fontWeight: '900',
                      fontSize: '20px',
                      fontFamily: 'Poppins, sans-serif',
                    }}>
                      <TrendingUp size={16} />
                      {cs.result}
                    </div>
                    <div style={{ color: '#9ca3af', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px', marginTop: '3px' }}>
                      KEY RESULT
                    </div>
                  </div>
                  <div style={{ width: '1px', background: '#e5e7eb' }} />
                  <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{
                      color: '#374151',
                      fontWeight: '800',
                      fontSize: '14px',
                    }}>{cs.metric}</div>
                    <div style={{ color: '#9ca3af', fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px', marginTop: '3px' }}>
                      SCALE
                    </div>
                  </div>
                </div>

                {/* Read more link */}
                <a href="#" style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: cs.color,
                  fontWeight: '700',
                  fontSize: '13.5px',
                  textDecoration: 'none',
                  transition: 'gap 0.2s',
                }}
                  onMouseEnter={e => e.currentTarget.style.gap = '10px'}
                  onMouseLeave={e => e.currentTarget.style.gap = '6px'}
                >
                  Read Full Case Study <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* View all CTA */}
        <div style={{ textAlign: 'center', marginTop: '56px' }}>
          <a href="#" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            border: '2px solid #E8312A',
            color: '#E8312A',
            padding: '13px 32px',
            borderRadius: '8px',
            fontSize: '15px',
            fontWeight: '700',
            textDecoration: 'none',
            transition: 'all 0.25s',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#E8312A';
              e.currentTarget.style.color = '#ffffff';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#E8312A';
            }}
          >
            View All Case Studies <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
