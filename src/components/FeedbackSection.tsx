import { CLINIC_DETAILS } from '../data/clinicData';

export function FeedbackSection() {
  return (
    <section
      id="feedback"
      className="scroll-mt-[76px] py-14 md:py-[76px] bg-white"
    >
      <div className="max-w-[1100px] mx-auto px-5 text-center">
        <h2 className="font-serif-clinic text-[#0b2545] text-[clamp(1.7rem,4.5vw,2.4rem)] font-bold mb-3">
          Patient feedback
        </h2>
        <p className="font-serif-clinic text-[4rem] leading-none font-bold text-[#0b2545] m-0 tabular-nums">
          {CLINIC_DETAILS.ratingValue} ★
        </p>
        <p className="text-[#52637a] max-w-[40em] mx-auto mt-2 mb-5 tabular-nums">
          Rated {CLINIC_DETAILS.ratingValue} stars from {CLINIC_DETAILS.reviewCount} reviews.
        </p>
        <a
          href={CLINIC_DETAILS.googleMapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-3 rounded-full font-semibold text-[16px] bg-white text-[#0b2545] border-2 border-[#0b2545] hover:bg-[#e8f5fa] transition-all duration-150 hover:-translate-y-0.5"
        >
          Read reviews on Google Maps
        </a>
      </div>
    </section>
  );
}
