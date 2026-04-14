import { useEffect, useState } from 'react';

// Country to branch domain mapping
const COUNTRY_DOMAINS = {
  // Pakistan
  PK: 'https://timelinetelematics.pk',
  // UAE & Gulf
  AE: 'https://timelinetelematics.ae',
  SA: 'https://timelinetelematics.ae',
  QA: 'https://timelinetelematics.ae',
  KW: 'https://timelinetelematics.ae',
  BH: 'https://timelinetelematics.ae',
  OM: 'https://timelinetelematics.ae',
  // Europe
  GB: 'https://timelinetelematics.eu',
  DE: 'https://timelinetelematics.eu',
  FR: 'https://timelinetelematics.eu',
  NL: 'https://timelinetelematics.eu',
  IT: 'https://timelinetelematics.eu',
  ES: 'https://timelinetelematics.eu',
  PL: 'https://timelinetelematics.eu',
  SE: 'https://timelinetelematics.eu',
  NO: 'https://timelinetelematics.eu',
  DK: 'https://timelinetelematics.eu',
  BE: 'https://timelinetelematics.eu',
  CH: 'https://timelinetelematics.eu',
  AT: 'https://timelinetelematics.eu',
  PT: 'https://timelinetelematics.eu',
};

export const useGeoRedirect = () => {
  const [geoInfo, setGeoInfo] = useState({ country: null, loading: true, redirected: false });

  useEffect(() => {
    // Skip redirect if already on a branch domain
    const hostname = window.location.hostname;
    if (
      hostname.endsWith('.pk') ||
      hostname.endsWith('.ae') ||
      hostname.endsWith('.eu')
    ) {
      setGeoInfo({ country: null, loading: false, redirected: false });
      return;
    }

    // Skip if user manually came to global (via ?global=1 param)
    const params = new URLSearchParams(window.location.search);
    if (params.get('global') === '1') {
      setGeoInfo({ country: null, loading: false, redirected: false });
      return;
    }

    const detectCountry = async () => {
      try {
        // Use ipapi.co free tier for geo detection
        const res = await fetch('https://ipapi.co/json/', { signal: AbortSignal.timeout(3000) });
        const data = await res.json();
        const countryCode = data.country_code;

        if (countryCode && COUNTRY_DOMAINS[countryCode]) {
          const targetDomain = COUNTRY_DOMAINS[countryCode];
          setGeoInfo({ country: countryCode, loading: false, redirected: true });
          // Small delay so user sees a brief message
          setTimeout(() => {
            window.location.href = targetDomain;
          }, 800);
        } else {
          setGeoInfo({ country: countryCode || 'GLOBAL', loading: false, redirected: false });
        }
      } catch {
        // If geo detection fails, just show global site
        setGeoInfo({ country: 'GLOBAL', loading: false, redirected: false });
      }
    };

    detectCountry();
  }, []);

  return geoInfo;
};

export const BRANCH_REGIONS = [
  {
    code: 'PK',
    name: 'Pakistan',
    flag: '🇵🇰',
    domain: 'timelinetelematics.pk',
    href: 'https://timelinetelematics.pk',
    color: '#01411C',
  },
  {
    code: 'AE',
    name: 'UAE & Gulf',
    flag: '🇦🇪',
    domain: 'timelinetelematics.ae',
    href: 'https://timelinetelematics.ae',
    color: '#009A44',
  },
  {
    code: 'EU',
    name: 'Europe',
    flag: '🇪🇺',
    domain: 'timelinetelematics.eu',
    href: 'https://timelinetelematics.eu',
    color: '#003399',
  },
];
