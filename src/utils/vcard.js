import { profile } from '../data/profile';

/** Builds a .vcf contact card from profile data and downloads it. */
export function downloadVCard() {
  const lines = [
    'BEGIN:VCARD', 'VERSION:3.0',
    `FN:${profile.name}`, `N:Garad;Prachi;;;`,
    `TITLE:${profile.role}`,
    `EMAIL;TYPE=INTERNET:${profile.email}`,
    `TEL;TYPE=CELL:${profile.phone.replace(/[^+\d]/g, '')}`,
    `URL:${profile.linkedin}`, `URL:${profile.github}`,
    'END:VCARD',
  ];
  const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'Prachi_Garad.vcf';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
