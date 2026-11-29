import { useEffect, useRef, useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { CLINIC_DETAILS, SERVICES } from '../data/clinicData';
import {
  buildWhatsAppEnquiry,
  getLocalTodayIso,
  validateEnquiryForm,
  type EnquiryErrors,
  type EnquiryFormInput,
} from '../utils/enquiry';

interface AppointmentSectionProps {
  selectedService: string;
  selectionVersion: number;
  onServiceChange: (serviceName: string) => void;
}

export function AppointmentSection({
  selectedService,
  selectionVersion,
  onServiceChange,
}: AppointmentSectionProps) {
  const todayIso = getLocalTodayIso();
  const nameInputRef = useRef<HTMLInputElement>(null);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const dateInputRef = useRef<HTMLInputElement>(null);
  const serviceSelectRef = useRef<HTMLSelectElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [formState, setFormState] = useState<EnquiryFormInput>({
    name: '',
    phone: '',
    date: '',
    service: selectedService,
    message: '',
  });
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'ok' | 'fail';
    text: string;
  } | null>(null);
  const [readyEnquiry, setReadyEnquiry] = useState<{
    messageText: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectionVersion > 0) {
      setFormState((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      nameInputRef.current?.focus({ preventScroll: true });
    }
  }, [selectedService, selectionVersion]);

  const updateField = <K extends keyof EnquiryFormInput>(
    field: K,
    value: EnquiryFormInput[K]
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatusMessage(null);

    const validation = validateEnquiryForm(formState, todayIso);
    if (!validation.valid) {
      setErrors(validation.errors);
      setReadyEnquiry(null);
      setStatusMessage({
        type: 'fail',
        text: 'Please fix the highlighted fields.',
      });

      if (validation.errors.name) {
        nameInputRef.current?.focus();
      } else if (validation.errors.phone) {
        phoneInputRef.current?.focus();
      } else if (validation.errors.date) {
        dateInputRef.current?.focus();
      } else if (validation.errors.service) {
        serviceSelectRef.current?.focus();
      }
      return;
    }

    const prepared = buildWhatsAppEnquiry(
      formState,
      CLINIC_DETAILS.whatsappNumber
    );
    setErrors({});
    setReadyEnquiry(prepared);
    setStatusMessage({
      type: 'ok',
      text: 'WhatsApp message is ready. Tap Open WhatsApp below to send your enquiry. This is an enquiry only, and the clinic will reply to confirm your appointment.',
    });
    requestAnimationFrame(() => {
      statusRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  };

  const handleCopyMessage = async () => {
    if (!readyEnquiry) return;
    try {
      await navigator.clipboard.writeText(readyEnquiry.messageText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="book"
      className="scroll-mt-[76px] py-14 md:py-[76px] bg-[#e8f5fa]"
    >
      <div className="max-w-[1100px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        <div className="md:sticky md:top-[96px]">
          <h2 className="font-serif-clinic text-[#0b2545] text-[clamp(1.7rem,4.5vw,2.4rem)] font-bold mb-4">
            Appointment enquiry
          </h2>
          <p className="text-[#1c2b3a] mb-4">
            Fill in your details and tap the button. WhatsApp opens with your
            message ready to send to the clinic.
          </p>
          <p className="text-[#52637a] text-[15.5px]">
            <strong className="text-[#0b2545]">
              This is an enquiry, not a confirmed appointment.
            </strong>{' '}
            The clinic will reply on WhatsApp to confirm a time. Please do not
            share medical history here.
          </p>
        </div>

        <form
          id="form"
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-[#d6e3ec] rounded-[20px] p-6 shadow-[0_6px_20px_rgba(11,37,69,0.06)]"
        >
          <label className="block font-semibold text-[#0b2545] mb-3.5">
            Patient name
            <input
              ref={nameInputRef}
              name="name"
              type="text"
              autoComplete="name"
              maxLength={80}
              required
              value={formState.name}
              onChange={(e) => updateField('name', e.target.value)}
              aria-invalid={Boolean(errors.name)}
              className={`block w-full mt-1.5 px-3 py-2.5 rounded-[12px] border-[1.5px] bg-white font-normal text-[#1c2b3a] ${
                errors.name ? 'border-[#b3261e]' : 'border-[#9fb4c4]'
              }`}
            />
            <small
              aria-live="polite"
              className="block text-[#b3261e] font-medium text-[13.5px] mt-1 min-h-[18px]"
            >
              {errors.name || ''}
            </small>
          </label>

          <label className="block font-semibold text-[#0b2545] mb-3.5">
            Mobile number
            <input
              ref={phoneInputRef}
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit number"
              required
              value={formState.phone}
              onChange={(e) => updateField('phone', e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              className={`block w-full mt-1.5 px-3 py-2.5 rounded-[12px] border-[1.5px] bg-white font-normal text-[#1c2b3a] tabular-nums ${
                errors.phone ? 'border-[#b3261e]' : 'border-[#9fb4c4]'
              }`}
            />
            <small
              aria-live="polite"
              className="block text-[#b3261e] font-medium text-[13.5px] mt-1 min-h-[18px]"
            >
              {errors.phone || ''}
            </small>
          </label>

          <label className="block font-semibold text-[#0b2545] mb-3.5">
            Preferred date
            <input
              ref={dateInputRef}
              name="date"
              type="date"
              min={todayIso}
              required
              value={formState.date}
              onChange={(e) => updateField('date', e.target.value)}
              aria-invalid={Boolean(errors.date)}
              className={`block w-full mt-1.5 px-3 py-2.5 rounded-[12px] border-[1.5px] bg-white font-normal text-[#1c2b3a] tabular-nums ${
                errors.date ? 'border-[#b3261e]' : 'border-[#9fb4c4]'
              }`}
            />
            <small
              aria-live="polite"
              className="block text-[#b3261e] font-medium text-[13.5px] mt-1 min-h-[18px]"
            >
              {errors.date || ''}
            </small>
          </label>

          <label className="block font-semibold text-[#0b2545] mb-3.5">
            Dental service
            <select
              ref={serviceSelectRef}
              name="service"
              required
              value={formState.service}
              onChange={(e) => {
                updateField('service', e.target.value);
                onServiceChange(e.target.value);
              }}
              aria-invalid={Boolean(errors.service)}
              className={`block w-full mt-1.5 px-3 py-2.5 rounded-[12px] border-[1.5px] bg-white font-normal text-[#1c2b3a] ${
                errors.service ? 'border-[#b3261e]' : 'border-[#9fb4c4]'
              }`}
            >
              <option value="">Select a service</option>
              {SERVICES.map((svc) => (
                <option key={svc.id} value={svc.name}>
                  {svc.name}
                </option>
              ))}
            </select>
            <small
              aria-live="polite"
              className="block text-[#b3261e] font-medium text-[13.5px] mt-1 min-h-[18px]"
            >
              {errors.service || ''}
            </small>
          </label>

          <label className="block font-semibold text-[#0b2545] mb-4">
            Message (optional)
            <textarea
              name="message"
              rows={3}
              maxLength={300}
              value={formState.message}
              onChange={(e) => updateField('message', e.target.value)}
              className="block w-full mt-1.5 px-3 py-2.5 rounded-[12px] border-[1.5px] border-[#9fb4c4] bg-white font-normal text-[#1c2b3a]"
            />
          </label>

          <button
            type="submit"
            className="w-full py-3 px-5 rounded-full font-semibold text-[16px] bg-[#128c4a] hover:bg-[#0e703b] text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(11,37,69,0.15)] cursor-pointer"
          >
            Send enquiry on WhatsApp
          </button>

          {statusMessage && (
            <div
              ref={statusRef}
              id="status"
              role="status"
              aria-live="polite"
              data-status={statusMessage.type}
              className={`mt-3.5 p-3.5 rounded-[12px] font-semibold text-[15px] ${
                statusMessage.type === 'ok'
                  ? 'bg-[#e3f6ef] text-[#0b5c3f]'
                  : 'bg-[#fdeceb] text-[#8c1d18]'
              }`}
            >
              <p className="m-0">{statusMessage.text}</p>

              {readyEnquiry && statusMessage.type === 'ok' && (
                <div className="mt-3 pt-3 border-t border-[#0b5c3f]/15 space-y-3">
                  <pre className="whitespace-pre-wrap font-sans text-[13.5px] font-normal text-[#1c2b3a] bg-white/80 p-3 rounded-[10px] border border-[#d6e3ec] m-0">
                    {readyEnquiry.messageText}
                  </pre>

                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={readyEnquiry.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#128c4a] hover:bg-[#0e703b] text-white text-[14px] font-semibold"
                    >
                      <span>Open WhatsApp</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0b2545] border border-[#0b2545]/25 hover:bg-[#e8f5fa] text-[14px] font-semibold cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
