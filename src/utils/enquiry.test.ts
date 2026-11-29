import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppEnquiry,
  cleanIndianMobile,
  formatEnquiryDate,
  validateEnquiryForm,
  type EnquiryFormInput,
} from './enquiry';

const validInput: EnquiryFormInput = {
  name: 'Rohan Verma',
  phone: '+91 98390 12345',
  date: '2026-12-10',
  service: 'Root Canal Treatment (RCT)',
  message: 'Mild sensitivity in lower molar.',
};

test('cleanIndianMobile normalizes +91, 91, 0 prefixes and whitespace', () => {
  assert.equal(cleanIndianMobile('+91 98390 12345'), '9839012345');
  assert.equal(cleanIndianMobile('91-98390-12345'), '9839012345');
  assert.equal(cleanIndianMobile('09839012345'), '9839012345');
  assert.equal(cleanIndianMobile('9839012345'), '9839012345');
});

test('validateEnquiryForm accepts valid Indian mobile enquiry', () => {
  const result = validateEnquiryForm(validInput, '2026-11-28');
  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('validateEnquiryForm rejects invalid name, mobile, past date, and empty service', () => {
  const result = validateEnquiryForm(
    {
      name: 'R',
      phone: '1234567890',
      date: '2026-11-20',
      service: '',
      message: '',
    },
    '2026-11-28'
  );
  assert.equal(result.valid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.phone);
  assert.ok(result.errors.date);
  assert.ok(result.errors.service);
});

test('formatEnquiryDate formats YYYY-MM-DD in en-IN style', () => {
  assert.equal(formatEnquiryDate('2026-12-10'), '10 Dec 2026');
});

test('buildWhatsAppEnquiry constructs expected message and wa.me URL', () => {
  const { messageText, whatsappUrl } = buildWhatsAppEnquiry(
    validInput,
    '919565332912'
  );
  assert.match(messageText, /Name: Rohan Verma/);
  assert.match(messageText, /Mobile: 9839012345/);
  assert.match(messageText, /Preferred date: 10 Dec 2026/);
  assert.match(messageText, /Service: Root Canal Treatment \(RCT\)/);
  assert.match(messageText, /Message: Mild sensitivity in lower molar\./);
  assert.ok(whatsappUrl.startsWith('https://wa.me/919565332912?text='));
});
