import React from 'react';
import { Globe, ArrowRight, X } from 'lucide-react';
import { useState } from 'react';
import { BRANCH_REGIONS } from '../hooks/useGeoRedirect';

const GeoRedirectBanner = ({ country, redirected }) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || !country || country === 'GLOBAL') return null;

  const region = BRANCH_REGIONS.find(r => {
    if (country === 'PK') return r.code === 'PK';
    if (['AE','SA','QA','KW','BH','OM'].includes(country)) return r.code === 'AE';
    return false;
  });

  if (!region) return null;

  return (
    <div style={{
      background: 'linear-gradient(90deg, #1a1a2e, #16213e)',
      borderBottom: '2px solid #E8312A',
      padding: '10px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      flexWrap: 'wrap',
      position: 'relative',
    }}>
      <Globe size={16} color="#E8312A" />
      <span style={{ color: '#d1d5db', fontSize: '13.5px', fontWeight: '500' }}>
        We detected you're in <strong style={{ color: '#ffffff' }}>{region.name}</strong>. Visit your local site for the best experience.
      </span>
      <a href={region.href} style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: '#E8312A',
        color: '#ffffff',
        padding: '5px 14px',
        borderRadius: '6px',
        fontSize: '13px',
        fontWeight: '700',
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}>
        {region.flag} Go to {region.domain} <ArrowRight size={12} />
      </a>
      <button onClick={() => setDismissed(true)} style={{
        position: 'absolute',
        right: '16px',
        background: 'none',
        border: 'none',
        color: '#6b7280',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        padding: '4px',
      }}>
        <X size={16} />
      </button>
    </div>
  );
};

export default GeoRedirectBanner;
