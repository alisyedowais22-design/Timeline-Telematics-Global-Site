import React from 'react';
import { INDUSTRIES } from '../data/content';

const Industries = () => (
  <section id="industries" style={{
    background: '#f9fafb',
    padding: '80px 24px',
    borderTop: '1px solid #e5e7eb',
  }}>
    <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <h2 style={{
          fontFamily: 'Poppins, sans-serif',
          fontSize: 'clamp(28px, 3.5vw, 44px)',
          fontWeight: '800',
          color: '#111827',
          marginBottom: '12px',
        }}>
          Industries We Serve
        </h2>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          From oil tankers to school buses — if it moves, we track it.
        </p>
      </div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: '16px',
      }}>
        {INDUSTRIES.map((ind, i) => (
          <div key={i} style={{
            background: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '12px',
            padding: '24px 16px',
            textAlign: 'center',
            transition: 'all 0.2s ease',
            cursor: 'pointer',
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = '#fca5a5';
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 8px 20px rgba(232,49,42,0.08)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#e5e7eb';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>{ind.icon}</div>
            <div style={{
              fontSize: '13px',
              fontWeight: '700',
              color: '#374151',
              lineHeight: '1.3',
            }}>{ind.name}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Industries;
