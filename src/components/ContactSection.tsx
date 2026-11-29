import { ExternalLink, MapPin } from 'lucide-react';
import { CLINIC_DETAILS } from '../data/clinicData';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-[76px] py-14 md:py-[76px] bg-white"
    >
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="font-serif-clinic text-[#0b2545] text-[clamp(1.7rem,4.5vw,2.4rem)] font-bold mb-6">
          Contact and location
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <ul className="list-none m-0 p-0 border border-[#d6e3ec] rounded-[20px] bg-white overflow-hidden">
            <li className="flex flex-col sm:flex-row sm:gap-4 px-[18px] py-[14px] border-b border-[#d6e3ec] tabular-nums">
              <strong className="min-w-[95px] text-[#0b2545]">Phone</strong>
              <a
                href={CLINIC_DETAILS.phoneHref}
                className="text-[#0e8f8e] font-medium hover:underline"
              >
                {CLINIC_DETAILS.phoneDisplay}
              </a>
            </li>
            <li className="flex flex-col sm:flex-row sm:gap-4 px-[18px] py-[14px] border-b border-[#d6e3ec]">
              <strong className="min-w-[95px] text-[#0b2545]">WhatsApp</strong>
              <a
                href={CLINIC_DETAILS.whatsappChatHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0e8f8e] font-medium hover:underline"
              >
                Chat on WhatsApp
              </a>
            </li>
            <li className="flex flex-col sm:flex-row sm:gap-4 px-[18px] py-[14px] border-b border-[#d6e3ec]">
              <strong className="min-w-[95px] text-[#0b2545]">Address</strong>
              <span>{CLINIC_DETAILS.addressFull}</span>
            </li>
            <li className="flex flex-col sm:flex-row sm:gap-4 px-[18px] py-[14px] border-b border-[#d6e3ec] tabular-nums">
              <strong className="min-w-[95px] text-[#0b2545]">Hours</strong>
              <span>
                Mon to Sat: 11 AM to 9 PM
                <br />
                Sunday: Closed
              </span>
            </li>
            <li className="px-[18px] py-[14px] bg-[#e8f5fa]">
              <a
                href={CLINIC_DETAILS.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-semibold text-[15px] bg-[#0e8f8e] hover:bg-[#0b2545] text-white transition-all duration-150"
              >
                <span>Get directions</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </li>
          </ul>

          <div className="rounded-[20px] overflow-hidden border border-[#d6e3ec] bg-[#e8f5fa] min-h-[340px] flex flex-col justify-between">
            <div className="relative flex-1 min-h-[250px] bg-[#dff0f7]">
              <svg
                viewBox="0 0 640 300"
                className="w-full h-full block"
                role="img"
                aria-label="Map showing Dr. Madan’s Dental Clinic near Gudri Bazar Chauraha, Khawaspura, Ayodhya"
              >
                <rect width="640" height="300" fill="#dff0f7" />
                <rect x="40" y="30" width="170" height="95" rx="8" fill="#f5fafc" />
                <rect x="245" y="30" width="165" height="95" rx="8" fill="#f5fafc" />
                <rect x="445" y="30" width="155" height="95" rx="8" fill="#f5fafc" />
                <rect x="40" y="165" width="170" height="105" rx="8" fill="#f5fafc" />
                <rect
                  x="245"
                  y="165"
                  width="165"
                  height="105"
                  rx="8"
                  fill="#cbe7f2"
                  stroke="#0e8f8e"
                  strokeWidth="2"
                />
                <rect x="445" y="165" width="155" height="105" rx="8" fill="#f5fafc" />

                <line x1="0" y1="145" x2="640" y2="145" stroke="#ffffff" strokeWidth="18" />
                <line x1="228" y1="0" x2="228" y2="300" stroke="#ffffff" strokeWidth="16" />
                <line x1="428" y1="0" x2="428" y2="300" stroke="#ffffff" strokeWidth="14" />

                <circle cx="228" cy="145" r="14" fill="#ffffff" stroke="#0b2545" strokeWidth="2.5" />
                <text
                  x="228"
                  y="174"
                  textAnchor="middle"
                  fill="#0b2545"
                  fontSize="11"
                  fontWeight="700"
                >
                  Gudri Bazar Chauraha
                </text>

                <text
                  x="505"
                  y="149"
                  textAnchor="middle"
                  fill="#52637a"
                  fontSize="11"
                  fontWeight="600"
                >
                  KHAWASPURA ROAD
                </text>

                <g transform="translate(328, 218)">
                  <circle cx="0" cy="0" r="22" fill="#0e8f8e" fillOpacity="0.2" />
                  <circle cx="0" cy="0" r="11" fill="#0b2545" />
                  <circle cx="0" cy="0" r="4.5" fill="#2dd4bf" />
                  <rect x="-86" y="-42" width="172" height="24" rx="5" fill="#0b2545" />
                  <text
                    x="0"
                    y="-26"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="11"
                    fontWeight="700"
                  >
                    Dr. Madan’s Dental Clinic
                  </text>
                </g>
              </svg>
            </div>

            <div className="bg-white px-5 py-4 border-t border-[#d6e3ec] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[14px] text-[#52637a] tabular-nums">
                <MapPin className="w-4 h-4 text-[#0e8f8e] shrink-0" aria-hidden="true" />
                <span>
                  Khawaspura, Gudri Bazar · 26.7826° N, 82.1515° E
                </span>
              </div>
              <a
                href={CLINIC_DETAILS.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] font-semibold text-[#0e8f8e] hover:underline whitespace-nowrap"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
