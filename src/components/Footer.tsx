import { CLINIC_DETAILS } from '../data/clinicData';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b2545] text-[#cfdbe8] py-10 text-[15px]">
      <div className="max-w-[1100px] mx-auto px-5">
        <div className="flex flex-wrap gap-x-14 gap-y-5 justify-between mb-4">
          <div>
            <strong className="text-white block mb-1">
              {CLINIC_DETAILS.name}
            </strong>
            <p className="m-0">{CLINIC_DETAILS.addressShort}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 items-center">
            <a href="#about" className="text-white hover:text-[#2dd4bf] transition-colors">
              About
            </a>
            <a href="#services" className="text-white hover:text-[#2dd4bf] transition-colors">
              Services
            </a>
            <a href="#gallery" className="text-white hover:text-[#2dd4bf] transition-colors">
              Gallery
            </a>
            <a href="#book" className="text-white hover:text-[#2dd4bf] transition-colors">
              Enquiry
            </a>
            <a href="#contact" className="text-white hover:text-[#2dd4bf] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <p className="mb-3">
          <strong className="text-white">Privacy notice:</strong> This site does
          not store your details. When you send an enquiry, the details you
          typed go to the clinic through WhatsApp, which is run by WhatsApp and
          not by this website. Please do not send medical records.
        </p>

        <p className="m-0 tabular-nums">
          © {year} {CLINIC_DETAILS.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
