import { site } from './site';

type WhatsAppLead = {
  name?: string;
  problem?: string;
  phone?: string;
  department?: string;
};

export function createWhatsAppLink(lead: WhatsAppLead = {}) {
  const name = lead.name?.trim() || 'Patient Name';
  const problem = lead.problem?.trim() || 'Please describe the problem';
  const phone = lead.phone?.trim();
  const department = lead.department?.trim();

  const lines = [
    'Hello Vasara Hospital,',
    '',
    `Patient name: ${name}`,
    department ? `Preferred department: ${department}` : null,
    phone ? `Phone: ${phone}` : null,
    `Problem: ${problem}`,
  ].filter(Boolean);

  return `https://wa.me/${site.whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function createTelLink() {
  return site.phoneTel;
}

export function createMapEmbedUrl() {
  return `https://www.google.com/maps?q=${encodeURIComponent(site.address)}&output=embed`;
}
