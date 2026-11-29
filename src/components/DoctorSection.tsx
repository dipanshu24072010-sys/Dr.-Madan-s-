import { DOCTOR_PHOTO, type ClinicPhotoSlot } from '../data/clinicData';
import { ClinicPhotoFrame } from './ClinicPhotoFrame';

interface DoctorSectionProps {
  onInspectPhoto: (slot: ClinicPhotoSlot) => void;
}

export function DoctorSection({ onInspectPhoto }: DoctorSectionProps) {
  return (
    <section id="doctor" className="scroll-mt-[76px] py-14 md:py-[76px] bg-white">
      <div className="max-w-[1100px] mx-auto px-5 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <ClinicPhotoFrame
          slot={DOCTOR_PHOTO}
          onInspect={onInspectPhoto}
          className="aspect-[16/9] w-full"
        />

        <div>
          <h2 className="font-serif-clinic text-[#0b2545] text-[clamp(1.7rem,4.5vw,2.4rem)] font-bold mb-4">
            Dr. Kirt Madan
          </h2>
          <p className="text-[#1c2b3a] mb-4">
            Dr. Kirt Madan leads Dr. Madan’s Dental Clinic in Ayodhya and sees
            patients Monday to Saturday.
          </p>
          <p className="text-[#1c2b3a] mb-6">
            To learn about the doctor’s qualifications and registration, please
            ask at the clinic or call us.
          </p>
          <a
            href="#book"
            className="inline-block px-6 py-3 rounded-full font-semibold text-[16px] bg-[#0e8f8e] hover:bg-[#0b2545] text-white transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(11,37,69,0.15)]"
          >
            Request an Appointment
          </a>
        </div>
      </div>
    </section>
  );
}
