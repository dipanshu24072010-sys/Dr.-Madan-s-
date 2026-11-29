import { GALLERY_PHOTOS, type ClinicPhotoSlot } from '../data/clinicData';
import { ClinicPhotoFrame } from './ClinicPhotoFrame';

interface GallerySectionProps {
  onInspectPhoto: (slot: ClinicPhotoSlot) => void;
}

export function GallerySection({ onInspectPhoto }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="scroll-mt-[76px] py-14 md:py-[76px] bg-[#e8f5fa]"
    >
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="font-serif-clinic text-[#0b2545] text-[clamp(1.7rem,4.5vw,2.4rem)] font-bold mb-3">
          Inside our clinic
        </h2>
        <p className="text-[#52637a] max-w-[40em] mb-7">
          Tap a photo to view it larger.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GALLERY_PHOTOS.map((slot) => (
            <div key={slot.id} className="flex flex-col gap-2.5">
              <ClinicPhotoFrame
                slot={slot}
                onInspect={onInspectPhoto}
                className="aspect-[16/9] w-full"
              />
              <p className="text-[#0b2545] font-semibold text-[15px] m-0 px-1">
                {slot.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
