import { CLINIC_DETAILS } from '../data/clinicData';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-[76px] py-14 md:py-[76px] bg-white">
      <div className="max-w-[1100px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-serif-clinic text-[#0b2545] text-[clamp(1.7rem,4.5vw,2.4rem)] font-bold mb-4">
            About the clinic
          </h2>
          <p className="text-[#1c2b3a] mb-4">
            Dr. Madan’s Dental Clinic is in Khawaspura, near Gudri Bazar
            Chauraha, in Ayodhya. We aim to explain your treatment clearly,
            keep you comfortable, and help you look after your teeth for the
            long term.
          </p>
          <p className="text-[#1c2b3a]">
            Walk in during clinic hours, call us, or send an enquiry on
            WhatsApp. The clinic team will reply to arrange a suitable time.
          </p>
        </div>

        <ul className="list-none m-0 p-0 border border-[#d6e3ec] rounded-[20px] bg-white overflow-hidden">
          <li className="flex flex-col sm:flex-row sm:gap-4 px-[18px] py-[14px] border-b border-[#d6e3ec]">
            <strong className="min-w-[90px] text-[#0b2545]">Clinic</strong>
            <span>{CLINIC_DETAILS.name}</span>
          </li>
          <li className="flex flex-col sm:flex-row sm:gap-4 px-[18px] py-[14px] border-b border-[#d6e3ec] tabular-nums">
            <strong className="min-w-[90px] text-[#0b2545]">Hours</strong>
            <span>{CLINIC_DETAILS.hoursSummary}</span>
          </li>
          <li className="flex flex-col sm:flex-row sm:gap-4 px-[18px] py-[14px] tabular-nums">
            <strong className="min-w-[90px] text-[#0b2545]">Phone</strong>
            <a
              href={CLINIC_DETAILS.phoneHref}
              className="text-[#0e8f8e] font-medium hover:underline"
            >
              {CLINIC_DETAILS.phoneDisplay}
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
