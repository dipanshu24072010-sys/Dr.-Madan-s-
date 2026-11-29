import { CLINIC_DETAILS, HERO_PHOTO, type ClinicPhotoSlot } from '../data/clinicData';
import { ClinicPhotoFrame } from './ClinicPhotoFrame';

interface HeroSectionProps {
  onInspectPhoto: (slot: ClinicPhotoSlot) => void;
}

export function HeroSection({ onInspectPhoto }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="scroll-mt-[76px] py-12 md:py-14 bg-[linear-gradient(160deg,#e8f5fa,#ffffff_70%)]"
    >
      <div className="max-w-[1100px] mx-auto px-5 grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-9 items-center">
        <div>
          <p className="text-[#0e8f8e] font-semibold text-[15px] mb-2.5">
            {CLINIC_DETAILS.locality}
          </p>

          <h1 className="font-serif-clinic text-[#0b2545] text-[clamp(2.1rem,6.5vw,3.6rem)] leading-[1.15] font-bold mb-4">
            Gentle dental care,{' '}
            <em className="not-italic text-[#0e8f8e]">
              right here in Ayodhya
            </em>
          </h1>

          <p className="text-[#52637a] text-[18px] leading-[1.65] max-w-[34em] mb-5">
            Dr. Madan’s Dental Clinic offers consultation, fillings, root canal,
            cleaning, extraction, crowns and implants in a clean, comfortable
            clinic.
          </p>

          <div className="flex flex-wrap gap-3 my-5">
            <a
              href="#book"
              className="inline-block px-6 py-3 rounded-full font-semibold text-[16px] bg-[#0e8f8e] hover:bg-[#0b2545] text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(11,37,69,0.15)] whitespace-nowrap"
            >
              Book an Enquiry
            </a>
            <a
              href={CLINIC_DETAILS.phoneHref}
              className="inline-block px-6 py-3 rounded-full font-semibold text-[16px] bg-white text-[#0b2545] border-2 border-[#0b2545] hover:bg-[#e8f5fa] transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap tabular-nums"
            >
              Call {CLINIC_DETAILS.phoneDisplay}
            </a>
          </div>

          <ul className="list-none flex flex-wrap gap-x-8 gap-y-3 p-0 m-0 mt-4 tabular-nums">
            <li>
              <strong className="block text-[#0b2545] text-[20px]">
                {CLINIC_DETAILS.ratingValue} ★
              </strong>
              <span className="text-[#52637a] text-[14.5px]">
                rating from {CLINIC_DETAILS.reviewCount} reviews
              </span>
            </li>
            <li>
              <strong className="block text-[#0b2545] text-[20px]">
                {CLINIC_DETAILS.hoursShort}
              </strong>
              <span className="text-[#52637a] text-[14.5px]">
                {CLINIC_DETAILS.hoursTime}
              </span>
            </li>
          </ul>
        </div>

        <ClinicPhotoFrame
          slot={HERO_PHOTO}
          priority
          onInspect={onInspectPhoto}
          className="aspect-[16/9] w-full"
        />
      </div>
    </section>
  );
}
