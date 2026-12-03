import { useEffect, useState } from 'react';

/** Formatted current time in a given IANA timezone, refreshed every 30s. */
export default function useClock(timeZone = 'Asia/Kolkata') {
  const fmt = () => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 30000);
    return () => clearInterval(id);
  }, [timeZone]); // eslint-disable-line react-hooks/exhaustive-deps
  return t;
}
