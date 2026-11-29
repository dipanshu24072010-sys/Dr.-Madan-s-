export interface EnquiryFormInput {
  name: string;
  phone: string;
  date: string;
  service: string;
  message: string;
}

export type EnquiryErrors = Partial<Record<keyof EnquiryFormInput, string>>;

export function getLocalTodayIso(now: Date = new Date()): string {
  const adjusted = new Date(now.getTime() - now.getTimezoneOffset() * 60_000);
  return adjusted.toISOString().slice(0, 10);
}

export function cleanIndianMobile(raw: string): string {
  return raw
    .replace(/[\s-]/g, '')
    .replace(/^(\+91|91|0)(?=\d{10}$)/, '');
}

export function validateEnquiryForm(
  input: EnquiryFormInput,
  todayIso: string = getLocalTodayIso()
): { valid: boolean; errors: EnquiryErrors } {
  const errors: EnquiryErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter the patient name.';
  }

  const cleanedPhone = cleanIndianMobile(input.phone);
  if (!/^[6-9]\d{9}$/.test(cleanedPhone)) {
    errors.phone = 'Enter a valid 10-digit mobile number.';
  }

  if (!input.date || input.date < todayIso) {
    errors.date = 'Choose today or a later date.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a service.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatEnquiryDate(dateIso: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateIso)) {
    return dateIso;
  }
  const [y, m, d] = dateIso.split('-').map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d));
  return utc.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function buildWhatsAppEnquiry(
  input: EnquiryFormInput,
  whatsappNumber: string
): { messageText: string; whatsappUrl: string } {
  const cleanedPhone = cleanIndianMobile(input.phone);
  const formattedDate = formatEnquiryDate(input.date);

  const lines = [
    'Hello, I would like to enquire about an appointment.',
    `Name: ${input.name.trim()}`,
    `Mobile: ${cleanedPhone}`,
    `Preferred date: ${formattedDate}`,
    `Service: ${input.service}`,
  ];

  if (input.message.trim()) {
    lines.push(`Message: ${input.message.trim()}`);
  }

  const messageText = lines.join('\n');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageText)}`;
  return { messageText, whatsappUrl };
}
